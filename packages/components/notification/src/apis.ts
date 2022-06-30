import {createVNode, render} from "vue";
import {NotificationInterface, NotificationProps} from "./NotificationType";
import NotificationComponent from "./Notification";

class Notification implements NotificationInterface {
    info(NotificationProps: NotificationProps): void {
        this.create(NotificationProps)
    }

    private create(NotificationProps: NotificationProps): void {
        const {position} = NotificationProps
        const container = document.querySelector(`.m-notification-container--${position || 'right-top'}`);
        const div = document.createElement('div');
        const vm = createVNode(NotificationComponent, NotificationProps);
        render(vm, div);
        if (!container) {
            document.body.appendChild(div.firstElementChild!);
        }
    }
}

const notification = new Notification();

export default notification;
