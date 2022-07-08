import {createVNode, render, VNodeChild, ComponentPublicInstance} from "vue";
import Notification, {IconType, NotificationPosition} from "./Notification";


let notificationVM: any = null;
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

    const vm = createVNode(Notification, options);

    NotificationVMObj[options.position] = vm;

    render(vm, div);

    //判断是否有容器
    if (!container) {
        document.body.appendChild(div.firstElementChild!);
    }
    NotificationVMObj[options.position]?.component?.proxy?.add(options);
    // return {
    //     close: () => {
    //         ;(
    //           vm.component!.proxy as ComponentPublicInstance<{ visible: boolean }>
    //         ).visible = false
    //       },
    // }
}

const destroyAll = (): void => {
    for (const key in NotificationVMObj) {
        if(  NotificationVMObj[key] ) {
            NotificationVMObj[key]?.component?.proxy?.destroyAll();
        }
    }
}

export interface Options {
    position?: NotificationPosition;
    title?: string | VNodeChild;
    onClose?: () => void;
    offset?: number;
    duration?: number;
    content?: string | VNodeChild;
    icon?: string;
    onClick?: () => void;
    showClose?: boolean;
    dangerouslyUseHTMLString?: boolean;
    action?: string | VNodeChild;
    maxCount?: number;
    footer?: string | Array<object>;
    appendTo: VNodeChild;
    
}


export interface NotificationInstance {
    success(options: Options): void;

    error(options: Options): void;

    info(options: Options): void;

    warning(options: Options): void;

    destroyAll(): void;
}

const api: any = {
    destroyAll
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
