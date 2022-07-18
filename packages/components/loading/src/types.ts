import {VNodeChild} from "vue";
import createLoadingComponent from "./service";

/**
 * @Description: types
 * @author: Xiao'Hong
 * @date: 2022/7/14
 * @fileName: types
 */

export interface LoadingOptions {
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
