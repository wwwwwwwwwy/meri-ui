/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/13
 * @fileName: LoadingApi
 */

import Loading from './Loading';
import {createApp, createVNode, ref, render, VNodeChild} from "vue"

export interface Options {
    target?: string | HTMLElement;
    fullscreen?: boolean;
    background?: string;
    customClass?: string;
    content?: string | VNodeChild;
}

// 实例
let loadingVm: any = null;
//div
const div = document.createElement('div');

const loading = (options?: Options): object => {

    loadingVm = createVNode(Loading, options as any);

    render(loadingVm, div);


    console.log(loadingVm.component.proxy);

    setTimeout(() => {
        // close();
        loadingVm.component.proxy.setProgress(100);
    }, 5000);

    // loadingVm.component.proxy.setProgress(30)

    // document.getElementById('app').appendChild(vm.value.$el)

    // render(vm, div);
    //
    // vm.value.mount(document.body);
    //
    // setTimeout(() => {
    //
    //     vm.unmount();
    //
    // }, 3000)

    return {
        close,
    }
};


const close = () => {
    render(null, div);
    loadingVm = null;
};

export default loading;





