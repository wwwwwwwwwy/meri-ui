import { useElementBounding, useWindowSize } from "@vueuse/core";
import { CSSProperties, Ref } from "vue";
import { Flow } from "./types";


/**
 * 计算弹窗的最外层样式
 * @param size 当前参照物DOM
 * @param flow 当前的弹窗朝向
 * @param padding 当前弹窗的边距
 */
export const popupParentVarsStyle = (target: Ref<HTMLElement>, padding = 4) => {
    // 获取当前对象的宽高
    const { width, height, x, y } = useElementBounding(target);
    // 获取窗口的宽高
    const { width: widthScreen, height: heightScreen } = useWindowSize()
    // 当前矩形的宽高
    const cssStyleVars: CSSProperties = {
        position: "absolute",
    };
    // 判断当前弹窗的朝向
    const top = y.value;
    const bottom = heightScreen.value - y.value - height.value;
    const left = x.value;
    const right = widthScreen.value - x.value - width.value;
    let vertical = "bottom";
    if (top > bottom) {
        vertical = "top";
    }
    let level = "Right";
    if (left > right) {
        level = "Left";
    }

    let flow = `${vertical}${level}`;

    // 获取其对应的定位和边距
    switch (flow) {
        case Flow.topLeft:
            cssStyleVars.bottom = `${heightScreen.value - y.value}px`;
            cssStyleVars.left = `${x}px`;
            cssStyleVars.paddingBottom = padding;
            break;
        case Flow.topRight:
            cssStyleVars.bottom = `${heightScreen.value - y.value}px`;
            cssStyleVars.right = `${widthScreen.value - x.value - width.value}px`;
            cssStyleVars.paddingBottom = padding;
            break;
        case Flow.bottomLeft:
            cssStyleVars.top = `${height.value - y.value}px`;
            cssStyleVars.left = `${x}px`;
            cssStyleVars.paddingTop = padding;
            break;
        case Flow.bottomRight:
            cssStyleVars.top = `${height.value - y.value}px`;
            cssStyleVars.right = `${widthScreen.value - x.value - width.value}px`;
            cssStyleVars.paddingTop = padding;
            break;
        default:
            break;
    }

    return cssStyleVars;
}