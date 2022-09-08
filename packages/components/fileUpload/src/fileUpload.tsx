/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { templateRef, useEventListener } from '@vueuse/core';
import { defineComponent, h, ref, reactive, computed, toRef, toRefs, } from 'vue';
import Button from "../../button/src/Button";
import axios from 'axios';
import { IconMeriActionRefresh, IconMeriActionDownload, IconMeriComponentClose, IconMeriComponentCancel, IconMeriActionAdd, IconMeriActionMinus } from 'meri-icon'
import "meri-icon/lib/style.css"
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

import RepeatIcon from './icon/repeatIcon';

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
    console.log(type, 'type')
    if (typeObj[type]) {
        return typeObj[type]
    } else {
        return <UnknowIcon />
    }
}
const FileUpload = defineComponent({
    name: "FileUpload",
    props: fileUploadProps,
    emits: ['change', 'changList'],
    components: {
        Button,
    },
    setup(props, { slots, emit }) {

        let {
            limit,
            multiple,
            host,
            accepts,
            action,
            size,
            type,
            disabled,
            width,
            height,
            display,
            dropTitle,
            dropContent,
            dropWidth,
            dropHeight,
            files
        } = toRefs(props);

        const refFile = ref<HTMLInputElement>();

        const fileChange = (...argu:any)=>{
            if(refFile.value && refFile.value.files){
                const files = Array.from(refFile.value.files);
                // 清空当前的文件
                refFile.value.value= "";
                // 返回当前的文件集合
                console.log(files);
            }
        }

        return () => {

            const renderUploadInput = () => {
                return <input ref={refFile} onChange={fileChange} class="m-file-upload-file-input" accept={accepts.value} multiple={multiple.value} type="file" />;
            }

            // 展示按钮的上传
            const renderButtonUpload = () => {
                return <Button>
                    <div class="m-file-upload-btn">
                        点击上传
                        <span class="desc">
                            {`${files.value.length || 0}/${limit.value || 1}`}
                        </span>
                        {renderUploadInput()}
                    </div>
                </Button>
            }

            // 展示拖拽的上传
            const renderDragUpload = () => {

                const desc = dropContent.value ? dropContent.value : `支持文件类型：${accepts.value}`;

                return <div class="m-file-upload-drag">
                    <div class="m-file-upload-drag-title">
                        <span class="m-file-upload-drag-title-icon">
                            <DropIcon></DropIcon>
                        </span>
                        {`点击或将文件拖拽到此处上传 ${files.value.length || 0}/${limit.value || 1}`}
                    </div>
                    <div class="m-file-upload-drag-desc" title={desc}>
                        {dropContent.value || accepts.value ? desc : ""}
                    </div>
                    {renderUploadInput()}
                </div>
            }

            return (
                <div class="m-file-upload">
                    <div class="m-file-upload-header">
                        {
                            renderButtonUpload()
                        }
                    </div>
                </div>
            )
        }
    }
})
export default FileUpload;