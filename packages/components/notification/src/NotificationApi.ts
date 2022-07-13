import {createVNode, render, VNodeChild, ComponentPublicInstance} from "vue";
import {
    isString,
  } from '@vue/shared'
import Notification, {IconType} from "./Notification";
import { Flow } from '../../utils/types';
//判断是否是页面内的元素
const isElement = (e: unknown): e is Element => {
    if (typeof Element === 'undefined') return false
    return e instanceof Element
}

const NotificationVMObj = {
    topRight: '',
    topLeft: '',
    bottomLeft: '',
    bottomRight: ''
}
const open = (options: any) => {
    //获取实例
    const container = document.querySelector(".m-notification-container--"+options.position);
    
    //创建实例
    const div = document.createElement('div');

    if (NotificationVMObj[options.position]) {
       NotificationVMObj[options.position]?.component?.proxy?.add(options);
        return;
    }
    //处理 appendTo
    let appendTo: HTMLElement | null = document.body
    if (isElement(options.appendTo)) {
      appendTo = options.appendTo
    } else if (isString(options.appendTo)) {
      appendTo = document.querySelector(options.appendTo)
    }

    // should fallback to default value with a warning
    if (!isElement(appendTo)) {
      console.error(
        'the appendTo option is not an HTMLElement. Falling back to document.body.'
      )
      appendTo = document.body
    }

    const vm = createVNode(Notification, options);

    NotificationVMObj[options.position] = vm;

    render(vm, div);

    //判断是否有容器
    if (!container) {
        appendTo.appendChild(div.firstElementChild!);
    }
    NotificationVMObj[options.position]?.component?.proxy?.add(options);
    return {
        // instead of calling the onClose function directly, setting this value so that we can have the full lifecycle
        // for out component, so that all closing steps will not be skipped.
        close: () => {
          
          ;(
            vm.component!.proxy as ComponentPublicInstance<{ visible: boolean }>
          ).visible = false
        },
      }
}
// 全部销毁
const destroyAll = (): void => {
    for (const key in NotificationVMObj) {
        if(  NotificationVMObj[key] ) {
            NotificationVMObj[key]?.component?.proxy?.destroyAll();
        }
    }
}
// 关闭单个
const close = (): void => {
  console.log('close 单个')
}
//footer 
type FooterType = {
    type: string;
    text: string;
    action?: () => void;
};
export interface Options {
    position?: Flow;
    title?: string | VNodeChild;
    onClose?: () => void;
    offset?: number;
    duration?: number;
    content?: string | VNodeChild;
    icon?: string;
    onClick?: () => void;
    showClose?: boolean;
    dangerouslyUseHTMLString?: boolean;
    maxCount?: number;
    footer?: Array<FooterType>;
    appendTo: VNodeChild;
}
// function close(): void {
//   console.log('close----------------------------')
  
// }

export interface NotificationInstance {
    success(options: Options): void;

    error(options: Options): void;

    info(options: Options): void;

    warning(options: Options): void;

    destroyAll(): void;

    close(): void;
}

const api: any = {
    destroyAll,
    close
};
const iconTypes: IconType[] = ['success', 'info', 'warning', 'error'];
iconTypes.forEach(type => {
    api[type] = (args: any) => {
        open({
            ...args,
            type,
        });
    }
});



export default api as NotificationInstance;
