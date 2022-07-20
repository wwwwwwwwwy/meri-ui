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
import { IconMeriActionRefresh, IconMeriActionDownload, IconMeriComponentClose, IconMeriActionMinus } from 'meri-icon'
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
        let num = -1;
        const disableUpload = ref(true)
        const modalStatus = ref(true)
        const valueinput = ref(null)
        const itemSelect: any = reactive({ scale: 1, src: '', index: null });
        const imageUploadProp: any = reactive({})
        return () => {
            // 上传文件
            const uploadImgApi = (file: any) => {

                if (file && file.length) {

                    const fileArray = [...file]
                    for (let index = 0; index < fileArray.length; index++) {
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
            // 关闭文件框
            const closeModal = () => {
                modalStatus.value = true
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
            useEventListener(drag, 'dragente', (e:Event) => {
                e.preventDefault();    
            })
           
            useEventListener(drag, 'dragover', (e:Event) => {
                e.preventDefault();    
            })
          
            useEventListener(drag, 'dragleave', (e:Event) => {
                e.preventDefault();    
            })
            useEventListener(drag, 'drop', (e:any) => {
                e.preventDefault(); 
                if(e.dataTransfer.files){
                    uploadImgApi(e.dataTransfer.files)
                }   
                
            })
            
            // // banner 整体样式
            const classNames = ['m-fileUpload'];
            const contentBaseNames = ['m-fileUpload-base-content', disableUpload.value ? 'm-fileUpload-hover' : null]
            const contentDropNames = ['m-fileUpload-drop-content', disableUpload.value ? 'm-fileUpload-base-hover' : 'm-fileUpload-drop-limit']
            // 状态值切换
            const stateDom = (item: any) => {
                if (item.status === 'error') {
                    return <div>
                        <aside class={["m-file-error", 'm-common-file-box']}>
                            <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                            <div class='m-file-text'>{item.name}</div>
                            <div class='m-icon-split'></div>
                            <div class='m-repeat-icon' onClick={(event) => rushFile(event, item)}><IconMeriActionRefresh size={16} color='#1B2129' /></div>
                            <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={16} color='#1B2129' /></div>
                        </aside>
                        <footer class='m-desc-error' >文件上传失败</footer>
                    </div>
                }
                if (item.status === 'sucess') {
                    return <aside class={['m-common-file-box']}>
                        <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                        <div class='m-file-text'>{item.name}</div>
                        <div class='m-icon-split'></div>
                        <div class='m-repeat-icon'><a href={item.src} download={item.name}>
                            <IconMeriActionDownload size={16} color='#1B2129' /></a></div>
                        <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={16} color='#1B2129' /></div>
                    </aside>
                }
                if (item.status === 'process') {
                    return <aside class={['m-common-file-box']}>
                        <div class='m-file-type-icon'>{iconRenderMap(item.type)}</div>
                        <div class='m-file-text'>{item.name}</div>
                        <div class='m-process-all'>
                            <div class='m-process-load' style={{ width: `${+item.width}%` }}></div>
                        </div>
                        <div class='m-close-file' onClick={(event) => onClick(event, item)}><IconMeriComponentClose size={16} color='#1B2129' /></div>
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
                    {props.type == 'base' ? <div class={contentBaseNames}>
                        <input type="file" ref="input" value={valueinput.value} {...imageUploadProp} class="m-fileUpload-input" onChange={uploadChange} />
                        <span class="m-label">点击上传</span> <span class="m-number">{imgList.length}/{limit}</span>
                    </div> : <div class={contentDropNames}>
                        <div class='m-drop-desc' ref='drag'>
                        <input type="file" ref="input" value={valueinput.value} {...imageUploadProp} class="m-fileUpload-input" onChange={uploadChange} />
                            <div class='m-drop-up-icon'><DropIcon /></div>
                            <div class='m-drop-text'>点击或将文件拖拽到此处上传({imgList.length}/{limit})</div>
                        </div>
                        <div class={['m-drop-accept','m-drop-max']}>文件支持类型:{props.accepts}</div>
                    </div>
                    }
                    <aside class='m-file-content'>
                        {imgList.length ? imgList.map(item => <div class='m-file-list'>
                            {stateDom(item)}
                        </div>) : null}
                    </aside>
                </div>

            )
        }
    }
})
export default FileUpload;