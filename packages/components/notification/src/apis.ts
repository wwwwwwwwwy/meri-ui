import {createVNode, render, VNodeChild} from "vue";
import Notification from "./Notification";
import {ApiOptions, notificationProps, PositionEnum} from "./NotificationType";

const createNotification = (options: ApiOptions): void => {
    if (!options.position) {
        options.position = PositionEnum["right-top"];
    }
    //获取实例
    const container = document.querySelector(".m-notification-container");
    //创建实例
    const div = document.createElement('div');
    //添加到容器
    const vm = createVNode(Notification, options as any);
    //是否与上次相同position
    const isExist = !container?.classList[1].includes(options.position as string);
    // render(vm, div);
    if (container && isExist) {
        container.remove();
        render(vm, div);
        document.body.appendChild(div.firstElementChild!);
    } else {
        render(vm, div);
    }
    //判断是否有容器
    if (!container) {
        document.body.appendChild(div.firstElementChild!);
    }
}

export default {
    info: (options: ApiOptions) => createNotification(options),
    success: (options: ApiOptions) => createNotification(options),
    error: (options: ApiOptions) => createNotification(options),
    warning: (options: ApiOptions) => createNotification(options),
};
