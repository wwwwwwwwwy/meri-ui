/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { templateRef, useEventListener } from '@vueuse/core';
import { defineComponent, h, ref, reactive,onMounted,nextTick, computed, toRef, } from 'vue';
import axios from 'axios';
import { IconMeriComponentCancel, IconMeriActionAdd, IconMeriActionMinus } from 'meri-icon'
import "meri-icon/lib/style.css"
// import { BannerType } from "./ImageUploadProps"
import imageUploadProps from "./ImageUploadProps"
import AddIcon from "./icon/addIcon";
import ImgError from './icon/imgError';
import CloseIcon from './icon/closeIcon';
import BtnIcon from './icon/btnIcon';
import RepeatIcon from './icon/repeatIcon';
// import orginIcon  from './icon/dist/orginIcon';
import { cloneDeep } from 'lodash'
const iconRenderMap = {
    add: () => <AddIcon />,

}
type imgItem = {
    status: string,
    src: string,
    index: number,
    width: string,
    scale: number
}
const ImageUpload = defineComponent({
    name: "ImageUpload",
    props: imageUploadProps,
    emits: ['change', 'changList'],
    setup(props, { slots, emit }) {
        const imgList = reactive<imgItem[]>([]);
        const input = templateRef<HTMLElement>('input')
        let num = -1;
        const disableUpload = ref(true)
        const modalStatus = ref(true)
        const valueinput = ref(null)
        const itemSelect: any = reactive({ scale: 1, src: '', index: null });
        const imageUploadProp: any = reactive({})
        onMounted(() => {
            nextTick(() => {
             
              
                    document.addEventListener('keydown', (e)=> {
                        //此处填写你的业务逻辑即可
                        if(e.code=='Escape'){
                            document.body.style.overflow='auto'
                            modalStatus.value = true
                        }
                    });
                
               
            })

        })
        return () => {
            // 上传图片
            const uploadImgApi = (file: any) => {
                if (file && file.length) {
                    emit('change', file)
                    const fileArray = [...file]
                    for (let index = 0; index < fileArray.length; index++) {
                        if (maxLimit()) {
                            return
                        }
                        let formData = new FormData()
                        formData.append("file", file[index])
                        let indexs = ++num
                        imgList.push({ status: 'process', src: ``, index: indexs, width: '0', scale: 1 })
                        uploadImgProcess(formData, indexs)
                    }
                    valueinput.value = null
                }

            }
            //  上传图片接口处
            const uploadImgProcess = (formData: any, index: number) => {
                axios({
                    url: `${props.action}`, method: 'post', data: formData, headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: (e) => {
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                imgList[key] = { status: 'process', src: ``, index, width: ((e.loaded / e.total) * 100).toFixed(2), scale: 1 }
                            }
                        })
                    },
                    timeout: 5000,
                }).then((res: any) => {
                    if (res) {
                        const url = res.data?.url
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                imgList[key] = { status: 'sucess', src: `${props.host}${url}`, width: '', index, scale: 1 }
                                maxLimit()
                            }
                        })
                        urlList(imgList)
                    }
                }).catch(() => {
                    imgList[num] = { status: 'error', src: '', index: num, width: '', scale: 1}
                    maxLimit()
                    urlList(imgList)
                })
            }
            // 达到图片限制
            const maxLimit = () => {
                if (imgList.length >= props.limit) {
                    disableUpload.value = false
                    imageUploadProp.disabled = true
                    return true
                } else {
                    disableUpload.value = true
                    imageUploadProp.disabled = false
                    return false
                }
            }
            // 上传图片
            const uploadChange = (event: any) => {
                let file = event.target.files || null
                uploadImgApi(file)

            };
            //  删除图片
            const onClick = (e: Event, item: any) => {
                e.stopPropagation();

                let nums: number = 0

                imgList.forEach((op, indexs) => {
                    if (item.index == op.index) {

                        nums = indexs
                    }
                })
                imgList.splice(nums, 1)
                urlList(imgList)
                maxLimit()
            };
            // 上传图片成功集合
            const urlList = (list: Array<any>) => {
                let arr: any = []
                if (list && list.length) {
                    list.forEach(item => {
                        console.log(item, 'nihaha')
                        arr.push(item.src || '')
                    })

                    emit('changList', cloneDeep(arr));
                } else {
                    emit('changList', []);
                }
            }
            // 关闭图片框
            const closeModal = () => {
                document.body.style.overflow='auto'
                modalStatus.value = true
            }
            // 打开图片框
            const openModal = (e: Event, item: imgItem) => {
                modalStatus.value = false
                document.body.style.overflow='hidden'
                if (item.status == 'sucess') {
                    itemSelect.src = item.src
                    itemSelect.scale = item.scale
                    itemSelect.index = item.index
                }
            }
            const imgClass=['m-max-height']
          
            // 按钮缩放图片
            const scaleChange = (str: string) => {
                if (str == 'reduce') {
                    itemSelect.scale > 0.4 && (itemSelect.scale -= 0.2)
                }
                else if (str == 'orgin') {
                    itemSelect.scale = 1
                }
                else {
                     imgClass.pop()
                    itemSelect.scale < 2 && (itemSelect.scale += 0.2)
                }
            }
            // 切换图片
            const imgTurn = (arrow: string) => {
                for (let k = 0; k < imgList.length; k++) {
                    if (imgList[k].index == itemSelect.index) {
                        if (arrow == 'right') {
                            if (k != imgList.length - 1) {
                                itemSelectProps(imgList[k + 1].src, 1, imgList[k + 1].index)
                                return
                            } else {
                                itemSelectProps(imgList[0].src, 1, imgList[0].index)
                                return
                            }
                        } else {
                            if (k != 0) {
                                itemSelectProps(imgList[k - 1].src, 1, imgList[k - 1].index)
                                return
                            } else {
                                itemSelectProps(imgList[imgList.length - 1].src, 1, imgList[imgList.length - 1].index)
                                return
                            }
                        }

                    }
                }
            }
            // 赋值问题
            const itemSelectProps = (src: string, scale: number, index: number) => {
                itemSelect.src = src
                itemSelect.scale = scale
                itemSelect.index = index
            }
            // 打开图片框
            // // banner 整体样式
            console.log(props.disabled,'toolbool')
            const classNames = ['m-imageUpload', 'm-imageUpload-hover'];
            const contentNames = ['m-imageUpload-content', disableUpload.value&&!props.disabled ? 'm-imageUpload-hover' : null,props.disabled&&'m-img-disable']
            // 拖拽
            const mouseDown=(e:any)=>{
                const  ev = e || event;
                const oBox:any= document.getElementById('mImgWrap')
                let  Y = ev.clientY;
                let  X = ev.clientX;
                let  ToTop =oBox?.scrollTop;
                let  Toleft =oBox?.scrollLeft;
                oBox.onmousemove = function(ev:any) {
                    	ev.stopPropagation()
                    const  subY = ev.clientY - Y;
                    const  subX = ev.clientX - X;
                    Y = ev.clientY;
                    X = ev.clientX;
                    ToTop -= (subY);
                    Toleft -= (subX);
                   oBox.scrollTop = ToTop;
                   oBox.scrollLeft = Toleft;
                    console.log(Toleft);
                    return false;
                }
            }
            const mouseUp=()=>{
                console.log('jj')
                const oBox:any= document.getElementById('mImgWrap')
                oBox.onmousemove=null

            }
            // 状态值切换
            const stateDom = (item: any) => {
                if (item.status === 'error') {
                    return <aside class={["m-img-error", 'm-common-box']}>
                        <div class='m-close-icon' onClick={(event) => onClick(event, item)}><CloseIcon /></div>
                        <div class="m-error-img"><ImgError /></div>
                        <div class='m-error-text'>上传图片失败</div>
                    </aside>
                }
                if (item.status === 'sucess') {
                    return <aside class={['m-img-sucess', 'm-common-box']} onClick={(event) => openModal(event, item)}>
                        <div class='m-close-icon' onClick={(event) => onClick(event, item)}><IconMeriComponentCancel size={18} color='#69788e' hoverColor='#246FE5' /></div>
                        <img src={item.src} alt="" class='m-list-image'/>
                    </aside>
                }
                if (item.status === 'process') {
                    return <aside class={['m-img-process', 'm-common-box']}>
                        <div class='m-process-text'>上传中</div>
                        <div class='m-process-all'>
                            <div class='m-process-load' style={{ width: `${+item.width}%` }}></div>
                        </div>
                    </aside>
                }

            }
            if (props.multiple) {
                imageUploadProp.multiple = 'multiple'
            }
            imageUploadProp.accept = props.accepts
            const { limit } = props

            return (
                <div class={classNames}>
                    {imgList.length==limit?null:<div class={contentNames}>
                        <div>{iconRenderMap.add()}</div>
                        <input type="file" ref="input" value={valueinput.value} {...imageUploadProp} class={["m-imageUpload-input",props.disabled&&'m-img-disable']} onChange={uploadChange} disabled={props.disabled}/>
                        <span class="m-label">添加图片</span> <span class="m-number">{imgList.length}/{limit}</span>
                    </div>}
                    {imgList.length ? imgList.map(item => <div class='m-img-list'>
                        {stateDom(item)}
                    </div>) : null}
                    <aside class={{ 'm-image-modal': true, 'm-image-modal-status': modalStatus.value }}>
                        <div class='m-img-content' >
                            <div class='m-img-wrap' id='mImgWrap'>
                             <div class='m-img-box' onMousedown={mouseDown} id='m-img-box' onMouseup={mouseUp}>
                            <img src={itemSelect.src} alt="" style={{ zoom: `${itemSelect.scale || 1}`, }} class={imgClass}/>
                            </div>
                            </div>
                           
                        </div>
                        <div class='m-close-img-modal' onClick={closeModal}>
                            <IconMeriComponentCancel size={32} color='#606468' />
                        </div>
                        <div class={['m-turn-left-btn', 'm-turn-btn']} onClick={() => imgTurn('left')}>
                            <BtnIcon />
                        </div>
                        <div class={['m-turn-right-btn', 'm-turn-btn']} onClick={() => imgTurn('right')}>
                            <BtnIcon />
                        </div>
                        <footer class='m-footer-oprate-box'>
                            <span onClick={() => scaleChange('orgin')}>
                            <RepeatIcon  />
                            </span>
                          
                            <span class='m-spline-mark'></span>
                            <IconMeriActionMinus size={12} onClick={() => scaleChange('reduce')} />
                            <span class='m-spline-mark'></span>
                            <IconMeriActionAdd size={12} onClick={() => scaleChange('')} />
                        </footer>
                    </aside>
                </div>

            )
        }
    }
})
export default ImageUpload;