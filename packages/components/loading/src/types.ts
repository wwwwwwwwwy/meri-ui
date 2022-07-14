import {VNodeChild} from "vue";

/**
 * @Description: types
 * @author: Xiao'Hong
 * @date: 2022/7/14
 * @fileName: types
 */

export interface Options {
    target?: string;
    fullscreen?: boolean;
    background?: string;
    customClass?: string;
    content?: string | VNodeChild;
    error?: string | VNodeChild;
    progressBar?: boolean;
    duration?: number;
    lock?: boolean;
    reload?: () => void;
}
