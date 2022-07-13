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
    ref,
    onMounted,
    handleError,
    Transition
} from 'vue';
import SuccessIcon from "./icons/SuccessIcon";
import ErrorIcon from "./icons/ErrorIcon";
import InfoIcon from "./icons/InfoIcon";
import WarningIcon from "./icons/WarningIcon";
import CloseIcon from "./icons/CloseIcon";
import MButton from "../../button";
import NotificationItem from './Notification3'
let seed = 0;
const now = Date.now();

function getUuid() {
    const id = seed;
    seed += 1;
    return `rcNotification_${now}_${id}`;
}


const iconRenderMap = {
    info: () => <InfoIcon />,
    success: () => <SuccessIcon/>,
    warning: () => <WarningIcon />,
    error: () => <ErrorIcon />,
    // default: () => null
}

export type IconType = 'success' | 'info' | 'error' | 'warning';

export default defineComponent({
    name: "Notification",
    inheritAttrs: false,
    components: {},
    render() {
        const {position, notices, close, mouseEnter, mouseLeave, addEvent} = this;
        let Vm = notices.map((item: any, index: number) => {
            if (!item.visible) return null;
            return (
                <NotificationItem  items={item}></NotificationItem>
            )
        })

        return (
            <div className={"m-notification-container  m-notification-container--" + position}>
                <TransitionGroup 
                name="m-notification-fade">
                    {{
                        default: () => Vm
                    }}
                </TransitionGroup>
            </div>
        )
    },
    emits: ['click'],
    setup(props: any,{emit}) {
        let notices: any = ref([]); // 存放所有的通知
        let maxCount = 3; // 最大通知数量
        let position = ref(null); // 通知的位置
        let duration = ref<number>(5000);//通知时长
        let timer:any = ref(null);
        // 添加通知
        const add = (options: any) => {
            console.log(options)
            position.value = options.position || 'topRight';
            if( !options.duration && options.duration != 0 ) {
                options.duration = duration.value;
            }
            // 限制最多三个
            if (notices.value.length > maxCount) {
                notices.value.shift();
            }
            
            notices.value.push({
                ...options,
                id: getUuid(),
                visible: true,
            });
            handletimer(notices.value[notices.value.length-1])
        }
        const handletimer = (item: any) => {
            // console.log(item.duration)
            if( item.duration > 0 ) {
                timer.value = setTimeout(() => {
                    item.visible = false;
                    timer.value = null;
                }, item.duration);
            }
            
        }
        // 关闭通知
        const close = (index: number) => {
            notices.value.splice(index, 1)
        }

        // 清空通知
        const destroyAll = () => {
            notices.value = []
        }
        //鼠标悬浮
        const mouseEnter = (item: any) => {
            item.visible = true;
            clearTimeout(timer.value)
            timer.value = null
        }
        //鼠标移开
        const mouseLeave = (item: object) => {
            handletimer(item);
        }
        const addEvent = (item: any,event:any) => {
            item.action()
            event.stopImmediatePropagation();
            
        }
        return {
            notices,
            position,
            add,
            close,
            destroyAll,
            mouseEnter,
            mouseLeave,
            duration,
            addEvent
        }
    },
})


