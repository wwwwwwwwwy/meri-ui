/**
 * @Description:  notification 组件
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: notification
 */

import {
    defineComponent,
    h,
    reactive,
    TransitionGroup,
    ref
} from 'vue';
import SuccessIcon from "./icons/SuccessIcon";
import CloseIcon from "./icons/CloseIcon";

let seed = 0;
const now = Date.now();

function getUuid() {
    const id = seed;
    seed += 1;
    return `rcNotification_${now}_${id}`;
}


const iconRenderMap = {
    // info: () => <InfoIcon />,
    success: () => <SuccessIcon/>,
    // warning: () => <WarningIcon />,
    // error: () => <ErrorIcon />,
    // default: () => null
}
export type NotificationPosition = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';

export type IconType = 'success' | 'info' | 'error' | 'warning';

export default defineComponent({
    name: "Notification",
    inheritAttrs: false,
    components: {},
    render() {
        const {position, notices, close} = this;
        let Vm = notices.map((item: any, index: number) => {
            if (!item.visible) return null;
            return (
                <div class="m-notification-wrapper" key={item.id}>
                    <div class="m-notification-main">
                        <div class="m-notification__icon">{iconRenderMap.success()}</div>
                        <div class="m-notification__close" onClick={(e) => {
                            close(index);
                            item.onClose && item.onClose(e, index);
                        }}>
                            <CloseIcon/>
                        </div>
                        <div class="m-notification__content">
                            <div class="m-notification__content__header">{item.id}</div>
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
                <TransitionGroup name="m-notification-fade">
                    {{
                        default: () => Vm
                    }}
                </TransitionGroup>
            </div>
        )
    },
    setup() {
        let notices: any = ref([]); // 存放所有的通知
        let maxCount = 3; // 最大通知数量
        let position = ref(null); // 通知的位置

        // 添加通知
        const add = (options: any) => {
            position.value = options.position || 'topRight';

            // 限制最多三个
            if (notices.value.length > maxCount) {
                notices.value.shift();
            }


            notices.value.push({
                ...options,
                id: getUuid(),
                visible: true,
            });

        }
        // 关闭通知
        const close = (index: number) => {
            notices.value.splice(index, 1)
        }

        // 清空通知
        const destroyAll = () => {
            notices.value = []
        }

        return {
            notices,
            position,
            add,
            close,
            destroyAll
        }
    },
})


