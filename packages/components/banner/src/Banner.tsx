/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { defineComponent, h, ref, computed, toRef, } from 'vue';
import { BannerType } from "./BannerProps"
import MIcon from "../../icon/index";
import InfoIcon from "./icon/InfoIcon";
import WarnIcon from "./icon/WarnIcon";
import ErrorIcon from "./icon/ErrorIcon";
import bannerProps from "./BannerProps"
import CloseIcon from './icon/CloseIcon';
const iconRenderMap = {
    info: () => <InfoIcon />,
    warn: () => <WarnIcon />,
    error: () => <ErrorIcon />,
    close: () => <CloseIcon />
}
const Banner = defineComponent({
    name: "Banner",
    props: bannerProps,
    emits: ['close', "update:isShow"],
    setup(props, { slots, emit }) {
        const show = ref(true)
        return () => {
            const onClick = (event: Event) => {
                show.value = false
                // classNames.push('m-banner-none')
                emit('close', event);
            };

            // banner 整体样式
            const classNames = ['m-banner'];
            if (props.closable) {
                classNames.push('m-banner-padding')
            }
            // 添加默认背景
            if (props.type === BannerType.default) {
                classNames.push("bg-blue")

            }
            // 添加错误背景
            if (props.type === BannerType.error) {
                classNames.push("bg-red")

            }
            // 添加警告背景
            if (props.type === BannerType.warn) {
                classNames.push("bg-orange")

            }

            const bannerProps = {

                class: classNames,
            };

            const closable = props.closable ? <div class="m-banner-close" onClick={onClick}>{iconRenderMap.close()}</div> : null;
            // if (!isShow) return null;
            return (
                <div class={[...classNames, !show.value ? "m-banner-none" : null]}>
                    <div class="m-banner-icon" >{iconRenderMap[props.type]()}</div>
                    {closable}
                    <div class="m-banner-message">{props.message}</div>
                    {slots.default?.()}
                </div>
            )
        }
    }
})
export default Banner;