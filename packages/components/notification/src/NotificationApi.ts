import {createVNode, render, VNodeChild} from "vue";
import Notification, {IconType, NotificationPosition} from "./Notification";


let notificationVM: any = null;

const open = (options: any): void => {
    //获取实例
    const container = document.querySelector(".m-notification-container");
    //创建实例
    const div = document.createElement('div');

    if (notificationVM) {
        notificationVM?.component?.proxy?.add(options);
        return;
    }

    const vm = createVNode(Notification, options);

    notificationVM = vm;

    render(vm, div);

    //判断是否有容器
    if (!container) {
        document.body.appendChild(div.firstElementChild!);
    }

    notificationVM?.component?.proxy?.add(options);
}

const destroyAll = (): void => {
    // const container: any = document.querySelector(".m-notification-container");
    // const div = document.createElement('div');
    if (notificationVM) {
        //     console.log(notificationVM);
        //     console.log(notificationVM?.component?.proxy);
        notificationVM?.component?.proxy?.destroyAll();
        //
        //     //     notificationVM?.component?.ctx.notifications.forEach((f: any, i: any) => {
        //     //         console.log(f);
        //     //         f?.onClose();
        //     //     })
        //     // }
    }
}

export interface Options {
    position?: NotificationPosition,
    title?: string | VNodeChild,
    onClose?: () => void;
    offset?: number;
    duration?: number;
    content?: string | VNodeChild;
    icon?: string;
    onClick?: () => void;
    closable?: boolean;
    action?: string | VNodeChild;
    maxCount?: number;
    footer?: string | VNodeChild;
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
