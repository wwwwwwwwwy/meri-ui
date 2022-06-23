/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {defineComponent, h, ref} from 'vue';

const notificationProps = {};


export default defineComponent({
    name: "Notification",
    props: notificationProps,
    render() {
        return (
            <teleport to="body">
                <div class="m-notification" role="alert">

                </div>
            </teleport>
        )
    },
    setup(props: any, {emit}) {

    },

})


