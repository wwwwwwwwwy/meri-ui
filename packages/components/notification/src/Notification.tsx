/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {defineComponent, h, createVNode, render, reactive, Transition, TransitionGroup, onMounted} from 'vue';
import {notificationProps, PositionEnum} from "./NotificationType";
import SuccessIcon from "./icons/SuccessIcon";
import CloseIcon from "./icons/CloseIcon";

const iconRenderMap = {
    // info: () => <InfoIcon />,
    success: () => <SuccessIcon/>,
    // warning: () => <WarningIcon />,
    // error: () => <ErrorIcon />,
    // default: () => null
}


let notificationList: any = reactive([]);
let notificationId: string = "";

export default defineComponent({
    name: "Notification",
    props: notificationProps,
    components: {},
    render() {
        const {del, position} = this;
        let Vm = notificationList.map((item: any, index: number) => {
            return (
                <div class="m-notification-wrapper" key={item.id}>
                    <div class="m-notification-main">
                        <div class="m-notification__icon">{iconRenderMap.success()}</div>
                        <div class="m-notification__close" onClick={del.bind(this, index)}>
                            <CloseIcon/>
                        </div>
                        <div class="m-notification__content">
                            <div class="m-notification__content__header">{item.title}</div>
                            <div
                                class="m-notification__content__text">2022.02.13所提交的启用策略申请已审批通过，所申请策略已流转到“已启用策略”中。
                            </div>
                        </div>
                        <div class="m-notification__link">
                            查看启用策略
                        </div>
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

        // 清空所有通知
        if (notificationId && props.position !== notificationId) {
            notificationList = reactive([]);
        }

        // 添加通知
        notificationList.push({
                id: Math.random() * 1000000,
                ...props,
            }
        );

        //记录id
        notificationId = props.position;

        // 删除通知
        function del(index: number, el: any) {
            notificationList.splice(index, 1);
        }

        return {
            del,
        }
    },
})


