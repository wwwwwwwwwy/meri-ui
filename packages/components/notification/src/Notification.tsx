/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {defineComponent, h, createVNode, render, reactive, Transition, TransitionGroup} from 'vue';
import {notificationProps} from "./NotificationType";
import SuccessIcon from "./icons/SuccessIcon";
import CloseIcon from "./icons/CloseIcon";

const iconRenderMap = {
    // info: () => <InfoIcon />,
    success: () => <SuccessIcon/>,
    // warning: () => <WarningIcon />,
    // error: () => <ErrorIcon />,
    // default: () => null
}

let notificationList = reactive({
    'right-top': [],
    'left-top': [],
    'bottom-right': [],
    'bottom-left': [],
    'top': [],
    'bottom': []
});

export default defineComponent({
    name: "Notification",
    props: notificationProps,
    components: {},
    render() {
        const {del, position} = this;
        let Vm = notificationList[position].map((item: any, index: number) => {
            return (
                <div class="m-notification-wrapper" key={item.id}>
                    <div class="m-notification-main">
                        <div class="m-notification__icon">{iconRenderMap.success()}</div>
                        <div class="m-notification__close" onClick={del.bind(this, index)}>
                            <CloseIcon/>
                        </div>
                        <div class="m-notification__content">
                            <div class="m-notification__content__header">{item.message + item.id}</div>
                            <div
                                class="m-notification__content__text">2022.02.13所提交的启用策略申请已审批通过，所申请策略已流转到“已启用策略”中。
                            </div>
                        </div>
                        <div class="m-notification__link">查看启用策略</div>
                    </div>
                </div>
            )
        })

        return (
            <div class={"m-notification-container  m-notification-container--" + position}>
                <TransitionGroup name="m-notification-fade" appear>
                    {{
                        default: () => Vm
                    }}
                </TransitionGroup>
            </div>
        )
    },
    setup(props: any, {emit}) {


        notificationList[props.position].push({
            message: props.message,
            id: Math.random() * 1000000,
        });

        //
        // if (props.message) topLeft.push({
        //     message: props.message,
        //     id: Math.random() * 1000000,
        // });

        function del(index, el) {
            notificationList[props.position].splice(index, 1);
        }

        return {
            // topLeft,
            del,
        }

    },

})


