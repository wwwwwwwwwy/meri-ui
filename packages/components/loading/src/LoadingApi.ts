/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/13
 * @fileName: LoadingApi
 */

import Loading from './Loading';
import {createApp, createVNode, render, VNodeChild} from "vue"

export interface Options {
    target?: string | HTMLElement;
    fullscreen?: boolean;
    background?: string;
    customClass?: string;
    content?: string | VNodeChild;
    error?: string | VNodeChild;
    progressStrip?: boolean;
    time?: number;
    lock?: boolean;
    reload?: () => void;
}

export interface LoadingReturn {
    close: () => void;
    cVm: any;
}

// 实例
let cVm: any = null;
//div
const div = document.createElement('div');

const loading = (options?: Options): LoadingReturn => {

    cVm = createApp(Loading, options as any);

    // render(cVm, div);

    const loadingInstance = cVm.mount(document.createElement('div'));
    return {
        close,
        cVm
    }
};

const close = (options?: Options) => {
    cVm.component.proxy.loading("success", 100, () => {
        setTimeout(() => {
            render(null, div);
            cVm = null;
        }, 200);
    })
}

const destroySelf = () => {

}

export default loading;





