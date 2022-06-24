/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {defineComponent, h, ref} from 'vue';

const notificationProps = {};


const defNotification = defineComponent({
    name: "Notification",
    props: notificationProps,
    render() {
        return (
            <div class="m-notification" role="alert">

            </div>
        )
    },
    setup(props: any, {emit}) {

    },

})


interface NotificationInterface {
    success(title: string): void;

    info(title: string): void;

    error(title: string): void;
}


class Notification implements NotificationInterface {
    error(title: string): void {
    }

    success(title: string): void {
    }

    info(title: string): void {
        console.log(11);
    }
}


export const $Notification = new Notification();

export default $Notification;
