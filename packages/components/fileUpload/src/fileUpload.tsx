/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { templateRef, useEventListener } from '@vueuse/core';
import { defineComponent, h, ref, reactive, computed, toRef, } from 'vue';
import axios from 'axios';
import { IconMeriActionRefresh, IconMeriActionDownload, IconMeriComponentClose, IconMeriComponentCancel, IconMeriActionAdd, IconMeriActionMinus  } from 'meri-icon'
import "meri-icon/lib/style.css"
// import { BannerType } from "./ImageUploadProps"
import fileUploadProps from "./fileUploadProps"
import CadIcon from "./icon/cadIcon";
import ExcleIcon from './icon/excleIcon';
import ImgIcon from './icon/imgIcon'
import MovIcon from './icon/movIcon'
import Mp3Icon from './icon/mp3Icon'
import PdfIcon from './icon/pdfIcon'
import PptIcon from './icon/pptIcon'
import UnknowIcon from './icon/unknowIcon'
import WordIcon from './icon/wordIcon'
import ZipIcon from './icon/zipIcon'
import DropIcon from './icon/dropIcon'

import "meri-icon/lib/style.css"
// import { BannerType } from "./ImageUploadProps"

import AddIcon from "./icon/addIcon";
import ImgError from './icon/imgError';
import CloseIcon from './icon/closeIcon';
import BtnIcon from './icon/btnIcon';
import RepeatIcon from './icon/repeatIcon';
// import orginIcon  from './icon/dist/orginIco
import { cloneDeep, divide } from 'lodash'
const typeObj = {
    cad: <CadIcon />,
    xlsx: <ExcleIcon />,
    jpg: <ImgIcon />,
    png: <ImgIcon />,
    gif: <ImgIcon />,
    mov: <MovIcon />,
    mp3: <Mp3Icon />,
    pdf: <PdfIcon />,
    ppt: <PptIcon />,
    unknow: <UnknowIcon />,
    word: <WordIcon />,
    zip: <ZipIcon />

}
const iconRenderMap = (type: string) => {
    console.log(type,'type')
    if (typeObj[type]) {
        return typeObj[type]
    } else {
        return <UnknowIcon />
    }
}
type imgItem = {
    status: string,
    src: string,
    index: number,
    width: string,
    type: string,
    name: string,
    file: any
}
const FileUpload = defineComponent({
    name: "FileUpload",
    props: fileUploadProps,
    emits: ['change', 'changList'],
    setup(props, { slots, emit }) {
        const imgList = reactive<imgItem[]>([]);
        const drag = templateRef<HTMLElement>('drag')
        let dropState = true;
        let num = -1;
        const disableUpload = ref(true)
        const modalStatus = ref(true)
        const valueinput = ref(null)
        const itemSelect: any = reactive({ scale: 1, src: '', index: null });
        const imageUploadProp: any = reactive({});
        const dropHover = ref(false)
        return () => {
            // 上传文件
            const uploadImgApi = (files: any) => {
                const file = files
                console.log(file, 'nifile')
                if (file && file.length) {
                    const fileArray = [...file]
                    const max = file.length
                    for (let index = 0; index < max; index++) {
                        if (maxLimit()) {
                            return
                        }
                        const fileName = file[index].name
                        let lastIndex = fileName.lastIndexOf('.')
                        let type = fileName.substring(lastIndex + 1)
                        let formData = new FormData()
                        formData.append("file", file[index])
                        let indexs = ++num
                        imgList.push({ status: 'process', src: ``, index: indexs, width: '0', type: type, name: file[index].name, file: file[index] })
                        uploadImgProcess(formData, indexs)

                    }
                    valueinput.value = null
                }
            }
            //  上传文件接口处
            const uploadImgProcess = (formData: any, index: number) => {
                axios({
                    url: `${props.action}`, method: 'post', data: formData, headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: (e) => {
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                imgList[key] = {
                                    status: 'process', src: ``, index, width: ((e.loaded / e.total) * 100).toFixed(2),
                                    type: item.type, name: item.name, file: item.file
                                }
                            }
                        })
                    },
                    timeout: 5000,
                }).then((res: any) => {
                    if (res) {
                        const url = res.data?.url
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                imgList[key] = {
                                    status: 'sucess', src: `${props.host}${url}`, width: '',
                                    index, type: item.type, name: item.name, file: item.file
                                }
                                maxLimit()
                            }
                        })
                        urlList(imgList)
                        dropState = true
                    }
                }).catch(() => {
                    imgList.forEach((item, key) => {
                        if (item.index == index) {
                            imgList[key] = { status: 'error', src: ``, width: '', index, type: item.type, name: item.name, file: item.file }
                            maxLimit()
                        }
                    })
                    maxLimit()
                    urlList(imgList)
                    dropState = true
                })
            }
            // 达到文件限制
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
            // 上传文件
            const uploadChange = (event: any) => {
                let file = event.target.files || null
                uploadImgApi(file)

            };
            //  删除文件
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
            // 上传文件成功集合
            const urlList = (list: Array<any>) => {
                let arr: any = []
                if (list && list.length) {
                    list.forEach(item => {

                        arr.push(item.src || '')
                    })

                    emit('changList', cloneDeep(arr));
                } else {
                    emit('changList', []);
                }
            }
            
            // 赋值问题
            const itemSelectProps = (src: string, scale: number, index: number) => {
                itemSelect.src = src

                itemSelect.index = index
            }
            // 重新下载
            const rushFile = (e: Event, item: imgItem) => {

                uploadImgProcess(item.file, item.index)
            }
            // 拖拽
            useEventListener(drag, 'dragenter', (e: Event) => {
                e.preventDefault();
                console.log('xixix')
                dropHover.value = true
            })

            useEventListener(drag, 'dragover', (e: Event) => {
                e.preventDefault();

            })

            useEventListener(drag, 'dragleave', (e: Event) => {
                e.preventDefault();
                dropHover.value = false
            })
            useEventListener(drag, 'drop', (e: any) => {
                e.preventDefault();

                if (e.dataTransfer.files && dropState) {
                    console.log(e.dataTransfer.files, 'memeda')
                    // debugger
                    dropState = false
                    uploadImgApi(e.dataTransfer.files)
                }

            })
            // 下载
            const downFile = (event: any, item: any) => {
                console.log(item.src, 'nihaha')
                fetch(item.src).then(res => {

                    res.blob().then(blob => {
                        let a = document.createElement('a')
                        let url = window.URL.createObjectURL(blob)
                        a.href = url
                        a.download = item.name
                        a.click()
                        window.URL.revokeObjectURL(url)
                    })
                })

            }
            const { limit, type, disabled, keys, width, height, display, dropTitle, dropContent, dropHeight, dropWidth } = props
            // // banner 整体样式
            const classNames = ['m-fileUpload'];

            const filelist = ['m-file-content']
            if (display === 'row') {
                filelist.push('display-row')
            } else {
                filelist.push('display-column')
            }
            const contentBaseNames = ['m-fileUpload-base-content', disableUpload.value ? 'm-fileUpload-hover' : null]
            const contentDropNames = ['m-fileUpload-drop-content', disableUpload.value ? 'm-fileUpload-base-hover' : 'm-fileUpload-drop-limit', dropHover.value && 'drop-enter']
            let textWidth = 260
            if (width) {
                textWidth = width - 110
            }

            // 状态值切换
            const stateDom = (item: any) => {
                if (item.status === 'error') {
                    return <div>
                        <aside class={["m-file-error", 'm-common-file-box']} style={{ width: width + 'px', height: height + 'px' }}>
                            <div style='display:flex;flex:1;'>
                                <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                                <m-tips content={item.name} theme="darkTransparent">
                                <div class='m-file-text' style={{ maxWidth: textWidth + 'px' }}>{item.name}</div>
                                </m-tips>
                            </div>
                            <div class='right-icon'>
                                <div class='m-repeat-icon' onClick={(event) => rushFile(event, item)}><IconMeriActionRefresh size={12} color='#1B2129' /></div>
                                <div class='m-icon-split'></div>
                                <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={10} color='#1B2129' /></div>
                            </div>
                        </aside>
                        <footer class='m-desc-error' >文件上传失败</footer>
                    </div>
                }
                if (item.status === 'sucess') {
                    return <aside class={['m-common-file-box','m-file-hover']} style={{ width: width + 'px', height: height + 'px' }} onClick={(event) => openModal(event, item)}>
                        <div style='display:flex;flex:1;'>
                            <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                            <m-tips content={item.name} theme="darkTransparent">
                            <div class='m-file-text' style={{ maxWidth: textWidth + 'px' }}>{item.name}</div>
                            </m-tips>
                        </div>
                        <div class='right-icon'>
                            <div class='m-repeat-icon' onClick={(event) => downFile(event, item)}>
                                <IconMeriActionDownload size={12} color='#1B2129' /></div>
                            <div class='m-icon-split'></div>
                            <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={10} color='#1B2129' /></div>
                        </div>

                    </aside>
                }
                if (item.status === 'process') {
                    return <aside class={['m-common-file-box']} style={{ width: width + 'px', height: height + 'px' }}>
                        <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                        <div class='m-file-text' style={{ maxWidth: textWidth + 'px' }}>{item.name}</div>
                        <div class='m-process-all'>
                            <div class='m-process-load' style={{ width: `${+item.width}%` }}></div>
                        </div>
                        <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={10} color='#1B2129' /></div>
                    </aside>

                }
            }
            const types = `class_button`

            // 触发文件上传
            const unloadOnClick = () => {
                const button: any = document.querySelector(`.button_class_${keys}`);
                button && button.click()
            }
            const mouseDown=(e:any)=>{
                const  ev = e || event;
                const oBox:any= document.getElementById('mImgWraps')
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
                const oBox:any= document.getElementById('mImgWraps')
                oBox.onmousemove=null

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
            const closeModal = () => {
                document.body.style.overflow='auto'
                modalStatus.value = true
            }
            // 打开图片框
            const openModal = (e: Event, item: any) => {
                if(item.type=='png'||item.type=='jpg'){
                    modalStatus.value = false
                    document.body.style.overflow='hidden'
                    if (item.status == 'sucess') {
                        itemSelect.src = item.src
                        itemSelect.scale = item.scale||1
                       
                    }
                }
                if(item.type=='pdf'){
                    let a = document.createElement('a')
                    a.href = item.src
                    a.download = item.name
                    a.target="_blank"
                    a.click()
                }
              
            }
            if (props.multiple) {
                imageUploadProp.multiple = 'multiple'
            }
            imageUploadProp.accept = props.accepts
            return (
                <div class={classNames}>
                    {type !== 'drop' ? <div class={contentBaseNames}>
                        <input type="file" ref="input" value={valueinput.value} {...imageUploadProp} class={['m-fileUpload-input', `button_class_${keys}`]} onChange={uploadChange} />
                        {/* <span class="m-label">点击上传</span> <span class="m-number">{imgList.length}/{limit}</span> */}
                        <m-button size={type} onClick={unloadOnClick} disabled={disabled || imgList.length == limit}>点击上传{imgList.length}/{limit}</m-button>
                      
                     
                    </div> : <div class={contentDropNames} style={{ width: dropWidth + 'px', height: dropHeight + 'px' }}>
                        <div class='m-drop-desc' ref='drag' >
                            <input type="file" ref="input" value={valueinput.value} {...imageUploadProp} class="m-fileUpload-input" onChange={uploadChange} />
                            <div class='m-drop-up-icon'><DropIcon /></div>
                            <div class='m-drop-text'>{dropTitle}({imgList.length}/{limit})</div>
                        </div>
                        <div class={['m-drop-accept', 'm-drop-max']}>{dropContent}</div>
                    </div>
                    }
                    <aside class={filelist}>
                        {imgList.length ? imgList.map(item => <div class={['m-file-list']}>
                            {stateDom(item)}
                        </div>) : null}
                    </aside>
                    {/* 查看图片 */}
                    <aside class={{ 'm-image-modal': true, 'm-image-modal-status': modalStatus.value }}>
                        <div class='m-img-content' >
                            <div class='m-img-wrap' id='mImgWraps'>
                             <div class='m-img-box' onMousedown={mouseDown} id='m-img-box' onMouseup={mouseUp}>
                            <img src={itemSelect.src} alt="" style={{ zoom: `${itemSelect.scale || 1}`, }} class={imgClass}/>
                            </div>
                            </div>
                           
                        </div>
                        <div class='m-close-img-modal' onClick={closeModal}>
                            <IconMeriComponentCancel size={32} color='#606468' />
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
export default FileUpload;