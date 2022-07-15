import { defineComponent, h } from 'vue'
import {ButtonType} from "./ButtonProps";
import buttonProps from "./ButtonProps"
import MIcon from "../../icon/index";
import * as components from "meri-icon";
import "meri-icon/lib/style.css"
const Button = defineComponent({
    name: 'Button',
    props: buttonProps,
    emits: ['click'],
    setup(props,{slots,attrs,emit}){
        return ()=>{
            const onClick = (event: Event) => {
                if (props.disabled) {
                    event.preventDefault();
                    return;
                }
                emit('click', event);
            };

            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-button'];
            let iconClass:any = [];
            // 添加大小
            classNames.push(props.size);
            classNames.push(props.type);
            //主要按钮
            if (props.type == ButtonType.primary) {
                classNames.push("bg-blue");
                classNames.push("font-white");
                classNames.push("padding");
            }
            // 默认按钮
            if (props.type == ButtonType.default) {
                classNames.push("bg-white");
                classNames.push("border-gray");
                classNames.push("font-gray");
                classNames.push("padding");
            }
            // 警示按钮
            if (props.type == ButtonType.danger) {
                classNames.push("bg-red");
                classNames.push("font-white");
                classNames.push("padding");
            }
            // 文字按钮
            if (props.type == ButtonType.text) {
                // classNames.push("font-gray");
                classNames.push("text-icon-status");
                classNames.push("padding");
            }
            // 链接按钮
            if (props.type == ButtonType.link) {
                classNames.push("font-blue");
                classNames.push("text-icon-status");
                classNames.push("padding");
            }
            // 图标按钮
            if (props.type == ButtonType.icon) {
                classNames.push("text-icon-status");
                iconClass.push("display-none");
                if(props.iconBg){
                    classNames.push("icon-bg");
                }
            }
            //加载
            if (props.loading === true) {
                classNames.push("loading");
            }
            //禁用
            if (props.disabled) {
                classNames.push("disabled");
                classNames.push("border-white");
                classNames.splice(classNames.indexOf('text-icon-status'),1)

            }

            const buttonProps = {
                ...attrs,
                onClick,
                class: classNames,
            };
            const iconSizeEum = {
                large : 19,
                medium : 16,
                small: 12
            }
            let iconSize = props.iconSize?props.iconSize:iconSizeEum[props.size];
            const loadingIcon =  components['IconMeriActionAdd']
            const CurrenIcon = components[attrs.icon];

            const loading = props.loading ?  <loadingIcon class='m-icon'  size={iconSize}></loadingIcon>: null;
            const icon = props.type=='icon' && attrs.icon ?  <CurrenIcon size={iconSize} ></CurrenIcon> : null;
            const textClass = props.loading ? ["opacity-0"] : [];
            return (
                <button  {...buttonProps}>
                    {loading} {icon}<span class={[textClass,iconClass,'m-button-span']}>{slots.default?.()}</span>
                </button>
            )
        }
    }
})
export default Button;
