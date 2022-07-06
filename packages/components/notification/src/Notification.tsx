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
    handleError
} from 'vue';
import SuccessIcon from "./icons/SuccessIcon";
import ErrorIcon from "./icons/ErrorIcon";
import InfoIcon from "./icons/InfoIcon";
import WarningIcon from "./icons/WarningIcon";
import CloseIcon from "./icons/CloseIcon";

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
export type NotificationPosition = 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight';

export type IconType = 'success' | 'info' | 'error' | 'warning';

export default defineComponent({
    name: "Notification",
    inheritAttrs: false,
    components: {},
    render() {
        const {position, notices, close, mouseEnter, mouseLeave, loaded} = this;
        let Vm = notices.map((item: any, index: number) => {
            if (!item.visible) return null;
            return (
                <div 
                    class="m-notification-wrapper" 
                    key={item.id} 
                    onMouseenter={(e) => {mouseEnter(item)}}
                    onMouseleave={(e) => {mouseLeave(item)}}
                    onload={(e) => {loaded(item,index)}}
                >
                    <div class={"m-notification-main m-notification-main--"+item.type}>
                        <div class="m-notification__icon">{iconRenderMap[item.type]()}</div>
                        <div v-show={item.showClose != false} class="m-notification__close" onClick={(e) => {
                            close(index);
                            item.onClose && item.onClose(e, index);
                        }}>
                            <CloseIcon/>
                        </div>
                        <div class="m-notification__content">
                            <div class="m-notification__content__header">{item.id}</div>
                            {
                                item.dangerouslyUseHTMLString ? 
                                <div class="m-notification__content__text" v-html={item.content}></div> :
                                <div class="m-notification__content__text">{item.content}</div>
                            }
                            
                        </div>
                        {/* <div class="m-notification__link">
                            查看启用策略
                        </div> */}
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
        let duration = ref<number>(5000);//通知时长
        let timer = ref(null);
        // 添加通知
        const add = (options: any) => {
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
        const handletimer = (item: object) => {
            if( item.duration > 0 ) {
                timer.value = setTimeout(() => {
                    console.log(item.id)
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
        const mouseEnter = (item: object) => {
            item.visible = true;
            clearTimeout(timer.value)
            timer.value = null
        }
        //鼠标移开
        const mouseLeave = (item: object) => {
            handletimer(item);
        }
        const loaded = (item: object, index: number) => {
            debugger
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
            loaded
        }
    },
})


