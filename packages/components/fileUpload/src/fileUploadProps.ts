import { PropType } from "vue";




const fileUploadProps = {

    // 上传数量限制
    limit: {
        type: Number as PropType<Number>,
        default: 1
    },
    // 是否支持多选
    multiple: {
        type: Boolean as PropType<Boolean>,
        default: false
    },
    host: {
        type: String as PropType<String>,
        default: false
    },
    accepts: {
        type: String as PropType<String>,
        default: `3gpp,ac3,asf,au,mp2,mp3,aac,adpcm,amr,dsd,mp1,pcm,wma,wax,mp4,mpeg,mpg,avi,flv,m3u8,asf,wmv,mkv,mov,ts,webm,3gp,css,csv,doc,dot,dtd,pdf,pot,pps,ppt,rtf,txt,
        wps,xlc,xlm,xls,xlsm,xlsx,docx,pptx,odt,xlsb,one,onetoc2,ppsm,ppsx,pptm,docm,dotm,dotx,ods,gif,jp2,jpe,jpeg,jpg,png,svf,tif,tiff,bmp,ai,psd,eps,zip,rar,dwg,dxf,dwt,dws,step,stp,part`
    },
    action: {
        type: String as PropType<String>,
        default: false
    },
    type: {
        type: String as PropType<String>,
        default: 'base'
    },
    disabled:{
        type: Boolean as PropType<Boolean>,
        default: false
    },
    keys:{
        type: String as PropType<String>,
        default: 'deeeed'
    },
    width:{
        type: Number as PropType<number>,
        default: 360
    },
    height:{
        type: Number as PropType<Number>,
        default: 48
    },
    display:{
        type: String as PropType<String>,
        default: 'row'
    },
    dropTitle:{
        type: String as PropType<String>,
        default: '点击或将文件拖拽到此处上传' 
    },
    dropContent:{
        type: String as PropType<String>,
        default: '' 
    },
    dropWidth:{
        type: Number as PropType<number>,
        default: 400
    },
    dropHeight:{
        type: Number as PropType<Number>,
        default: 96
    },
} as const;

export default fileUploadProps;