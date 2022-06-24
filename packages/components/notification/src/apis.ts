import {createVNode, render} from "vue";
import {NotificationInterface} from "./NotificationType";
import NotificationComponent from "./Notification";

class Notification implements NotificationInterface {
    error(title: string): void {
    }

    success(title: string): void {
    }

    info(): void {
        const container = document.createElement('div');
        const vm = createVNode(NotificationComponent);
        render(vm, container);
        document.body.appendChild(container.firstElementChild!);
    }
}

const notification = new Notification();

export default notification;
