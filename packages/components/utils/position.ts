import { Flow } from "./types"

export type Size = {
    width: number;
    height: number;
}


/**
 * 根据当前DOM 计算其弹窗位置
 * parent:参考的DOM
 * flow 弹窗弹出的反向
 * Size: 弹窗的大小
 */
export default (parent: HTMLElement, flow: Flow = Flow.bottomLeft, { width: childWidth, height: childHeight }: Size) => {

    // 获取父级的盒子信息
    const { width, height, left, top } = parent.getBoundingClientRect();

    // 返回的点
    let x = 0;
    let y = 0;


    switch (flow) {
        case Flow.leftTop:
            x = left - childWidth;
            y = top;
            break;
        case Flow.leftBottom:
            x = left - childWidth
            y = top + height - childHeight;
            break;
        case Flow.rightTop:
            x = left + width;
            y = top;
            break;
        case Flow.rightBottom:
            x = left + width;
            y = top + height - childHeight;
            break;
        case Flow.topLeft:
            y = top - childHeight;
            x = left;
            break;
        case Flow.topRight:
            y = top - childHeight;
            x = left + width - childWidth
            break;
        case Flow.bottomLeft:
            y = top + height;
            x = left;
            break;
        case Flow.bottomRight:
            y = top + height;
            x = left + width - childWidth
            break;
        default:
            break;
    }

    return {
        x,
        y
    }
};