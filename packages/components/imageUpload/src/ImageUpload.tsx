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
import { IconMeriComponentCancel, IconMeriActionDownload, IconMeriActionAdd, IconMeriActionMinus } from 'meri-icon'
import "meri-icon/lib/style.css"
// import { BannerType } from "./ImageUploadProps"
import imageUploadProps from "./ImageUploadProps"
import AddIcon from "./icon/addIcon";
import ImgError from './icon/imgError';
import CloseIcon from './icon/closeIcon'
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
    emits: ['close', "update:isShow"],
    setup(props, { slots, emit }) {
        const imgList = reactive<imgItem[]>([]);
        const input = templateRef<HTMLElement>('input')
        let num = -1;
        const disableUpload = ref(true)
        const modalStatus = ref(true)
        const imgSrc = ref('')
        const itemSelect: any = reactive({ scale: 1, src: '' });
        const imageUploadProp: any = reactive({})
        return () => {
            // 上传图片
            const uploadImgApi = (file: any) => {
                if (file && file.length) {
                    const fileArray = [...file]
                    for (let index = 0; index < fileArray.length; index++) {
                        if (maxLimit()) {
                            return
                        }
                        let formData = new FormData()
                        formData.append("file", file[index])
                        let indexs = ++num
                        imgList.push({ status: 'process', src: ``, index: indexs, width: '0', scale: 0 })
                        uploadImgProcess(formData, indexs)
                    }

                }

            }
            //  上传图片接口处
            const uploadImgProcess = (formData: any, index: number) => {
                axios({
                    url: `${props.action}`, method: 'post', data: formData, headers: { 'Content-Type': 'multipart/form-data' },
                    onUploadProgress: (e) => {
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                console.log(index, 'nihahah')
                                imgList[key] = { status: 'process', src: ``, index, width: ((e.loaded / e.total) * 100).toFixed(2), scale: 0 }
                            }
                        })
                    },
                    timeout: 5000,
                }).then((res: any) => {
                    if (res) {
                        console.log(index, 'xuanran')
                        const url = res.data?.url
                        imgList.forEach((item, key) => {
                            if (item.index == index) {
                                imgList[key] = { status: 'sucess', src: `${props.host}${url}`, width: '', index, scale: 0 }
                                maxLimit()
                            }
                        })
                    }
                }).catch(() => {
                    imgList[num] = { status: 'error', src: '', index: num, width: '', scale: 0 }
                    maxLimit()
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
            const onClick = (e: Event, item: any) => {
                e.stopPropagation();

                let nums: number = 0
                console.log(item, 'itemock')
                imgList.forEach((op, indexs) => {
                    if (item.index == op.index) {
                        console.log(indexs, 'hehe')
                        nums = indexs
                    }
                })
                imgList.splice(nums, 1)
                console.log(imgList, 'nowlIST')
                maxLimit()
            };
            // 关闭图片框
            const closeModal = () => {
                modalStatus.value = true
            }
            // 打开图片框
            const openModal = (e: Event, item: imgItem) => {
                modalStatus.value = false
                if (item.status == 'sucess') {
                    imgSrc.value = item.src
                }
            }
            // 缩放图片
            const wheelImg = (event: any) => {
                let delta = (event.wheelDelta && (event.wheelDelta > 0 ? 1 : -1))

                if (delta > 0) {//放大
                    itemSelect.scale < 2 && (itemSelect.scale += 0.1)

                } else {
                    itemSelect.scale > 0.4 && (itemSelect.scale -= 0.1)
                }
            }
            // 按钮缩放图片
            const scaleChange = (str: string) => {
                if (str == 'reduce') {
                    itemSelect.scale > 0.4 && (itemSelect.scale -= 0.1)
                } else {
                    itemSelect.scale < 2 && (itemSelect.scale += 0.1)
                }
            }
            // 打开图片框
            // // banner 整体样式
            const classNames = ['m-imageUpload', 'm-imageUpload-hover'];
            const contentNames = ['m-imageUpload-content', disableUpload.value ? 'm-imageUpload-hover' : null]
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
                        <img src={item.src} alt="" />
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
                    <div class={contentNames}>
                        <div>{iconRenderMap.add()}</div>
                        <input type="file" ref="input"  {...imageUploadProp} class="m-imageUpload-input" onChange={uploadChange} />
                        <span class="m-label">添加图片</span> <span class="m-number">{imgList.length}/{limit}</span>
                    </div>
                    {imgList.length ? imgList.map(item => <div class='m-img-list'>
                        {stateDom(item)}
                    </div>) : null}
                    <aside class={{ 'm-image-modal': true, 'm-image-modal-status': modalStatus.value }}>
                        <div class='m-img-content' onWheel={(event) => wheelImg(event)}>
                            <img src={imgSrc.value} alt="" style={{ transform: `scale(${itemSelect.scale || 1})` }} />
                        </div>
                        <div class='m-close-img-modal' onClick={closeModal}>
                            <IconMeriComponentCancel size={36} color='#606468' />
                        </div>
                        <div class={['m-turn-left-btn', 'm-turn-btn']}>
                        </div>
                        <div class={['m-turn-right-btn', 'm-turn-btn']}>
                        </div>
                        <footer class='m-footer-oprate-box'>
                            <IconMeriActionDownload size={12} />
                            <span class='m-spline-mark'></span>
                            <IconMeriActionMinus size={12} onClick={()=>scaleChange('reduce')}/>
                           
                            <span class='m-spline-mark'></span>
                            <IconMeriActionAdd size={12} onClick={()=>scaleChange('')}/>
                        </footer>
                    </aside>
                </div>

            )
        }
    }
})
export default ImageUpload;