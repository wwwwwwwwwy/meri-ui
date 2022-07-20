/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/13
 * @fileName: 组价
 */

import Loading from './LoadingComponent';
import {App, createApp, VNodeChild} from "vue"
import {isElement, random} from "lodash";
import {isClient} from '@vueuse/core';

export interface LoadingOptions {
    target?: string | Element;
    fullscreen?: boolean;
    background?: string;
    customClass?: string;
    progressBar?: boolean;
    duration?: number;
    lock?: boolean;
    reload?: () => void;
    icon?: string,
}

export type LoadingReturn = {
    destroy: () => void,
    reload: () => void,
    vm: App
}

//创建Loading实例
export function createLoadingComponent(options?: LoadingOptions, isDirective?: boolean): LoadingReturn {

    if (!isClient) return undefined as any;

    //创建Loading实例
    const target = isElement(options?.target) ? options?.target : document.querySelector<any>(options?.target || "body");

    if (!target) {
        throw new Error('挂在对象不能为空') as any;
    }

    // 加载超时定时器
    let durationInterval: any = null;
    //  进度条定时器
    let progressInterval: any = null;

    // 超时时间
    let duration = options?.duration || 10;

    //计时
    let time = 0;

    // 进度条
    let progress = 0;

    // 随机数 模拟加载进度
    let randomProgress = random(10, 75);

    // 加载超时处理 默认 10s
    function useDurationInterval() {
        durationInterval = setInterval(() => {
            ++time;
            if (duration === time) {
                clearInterval(durationInterval);
                loadingInstance?.setState(0);
                time = 0;
            }
        }, 1000);
    }

    // 进度条定时器
    function useProgressInterval(seed: number = 100) {
        if (options?.progressBar) {
            progressInterval = setInterval(() => {
                progress++;
                loadingInstance?.setProgress(progress);

                if (progress === randomProgress) {
                    clearInterval(progressInterval);
                }

                if (progress === 100) {
                    removeClass(options, target as any);
                    progress = 0;
                    loadingInstance?.setProgress(0);
                    vm.unmount();
                }
            }, seed);
        }
    }

    // 销毁实例
    function destroy() {
        clearInterval(progressInterval);
        clearInterval(durationInterval);

        if (options?.progressBar) {
            randomProgress = 100;
            useProgressInterval(random(10, 75));
            return;
        }

        removeClass(options, target as any);
        vm.unmount();
    }

    // 重新加载
    function reload() {
        loadingInstance?.setState(1);
        progress = 0;
        if (!isDirective && options?.progressBar) useDurationInterval();
        if (options?.progressBar) useProgressInterval();
    }


    // vm
    const vm: App = createApp(Loading, options as any);

    const loadingInstance: any = vm.mount(document.createElement('div'));

    target?.append(loadingInstance.$el);

    addClass(options, target as any);

    if (!isDirective && options?.progressBar) useDurationInterval();

    if (options?.progressBar) useProgressInterval();

    return {
        destroy,
        reload,
        vm
    }
}

/**
 * @Description: 添加class
 * @param options
 * @param target
 */
function addClass(options: LoadingOptions = {}, target: HTMLElement) {
    target.classList.add('m-loading-parent--relative');


    if (options?.fullscreen || options?.lock) {
        document.body.classList.add('m-loading-parent--hidden');
    }

}

/**
 * @Description: 清除class
 * @param options
 * @param target
 */
function removeClass(options: LoadingOptions = {}, target: HTMLElement) {
    target.classList.remove('m-loading-parent--relative');

    if (options?.fullscreen || options?.lock) {
        document.body.classList.remove('m-loading-parent--hidden');
    }
}

export default function loading(options?: LoadingOptions, isDirective?: boolean): LoadingReturn {
    return createLoadingComponent(options, false);
};






