import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode,reactive } from 'vue';
import { Disabled } from '../../utils/types';
import MIcon from "../../icon";
import MButton from "../../button";
// import notificationProps from "./NotificationProps"

interface NotificationList {
    type: string;
    title: string;
    message: string;
    handle: string;
    showClose: boolean,
    position: string,
    duration: number
}


const notificationProps = {
    notificationList: {
        type: Object as PropType<NotificationList[]>,
        default: () => [],
    }
} as const;

const Notification = defineComponent({
    name: "Notification",
    props: notificationProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        
        const classNames = ['m-notification'];
        if( props.notificationList[0].position ) {
            classNames.push(props.notificationList[0].position)
        }
        const varsStlye = {
            class: classNames
        }
       
        return () => {
            props.notificationList.forEach(item => {
                
                console.log(item.handle)
            });
            return (
                <ul  class={classNames}>
                    <TransitionGroup name="move">
                        {
                            props.notificationList.map((item,index) => {
                                return (
                                    <li class={`notification-item ${item.type}`} key={'01'+index}>
                                        <div className="title-box">
                                                <div className="title-left">
                                                    <MIcon type={item.type} width="22"></MIcon>
                                                    <div className="title-name">{item.title}{index}</div>
                                                </div>
                                               <div className="title-right">
                                                    <MIcon type="close"></MIcon>
                                               </div>
                                        </div>
                                        <div className="message-box">{item.message}</div>
                                        <slot>
                                            <div v-show={item.handle} className="handle-box">
                                                <MButton>{item.handle}</MButton>
                                            </div>
                                            
                                        </slot>
                                        
                                    </li>
                                )
                            })
                        }
                    </TransitionGroup>
                </ul >
            )
        }
    }
})
const notificationTopRight = reactive<NotificationList[]>([]);
const notificationTopLeft = reactive<NotificationList[]>([]);
const notificationBottomLeft = reactive<NotificationList[]>([]);
const notificationBottomRight = reactive<NotificationList[]>([]);
// 消息显示时长
const timer = ref<number>(9000);

// 创建的示例
const instanceTopRight = ref<VNode>();
const instanceTopLeft = ref<VNode>();
const instanceBottomLeft = ref<VNode>();
const instanceBottomRight = ref<VNode>();

// 处理数据
function handleData(obj: object): void {
    // 数据添加
    if( obj.position.trim() === 'top-right' || !obj.position  ) {
        notificationTopRight.push(obj);
        // 数据删除
        setTimeout(() => {
            if (notificationTopRight.length > 0) {
                notificationTopRight.shift();
            }
        }, obj.duration || 2000);
        // 判断当前示例是否存在
        if (!instanceTopRight.value) {
            const div = document.createElement('div');
            const root = document.body;
            root.appendChild(div);

            const vm = createVNode(Notification, {
                notificationList: notificationTopRight
            });

            // 挂在到容器
            render(vm, div);

            instanceTopRight.value = vm;
        }
    }
    if( obj.position == 'top-left'  ) {
        notificationTopLeft.push(obj);
         // 数据删除
         setTimeout(() => {
            if (notificationTopLeft.length > 0) {
                notificationTopLeft.shift();
            }
        }, obj.duration || 2000);
        // 判断当前示例是否存在
        if (!instanceTopLeft.value) {
            const div = document.createElement('div');
            const root = document.body;
            root.appendChild(div);

            const vm = createVNode(Notification, {
                notificationList: notificationTopLeft
            });

            // 挂在到容器
            render(vm, div);

            instanceTopLeft.value = vm;
        }
        
    }
    if( obj.position == 'bottom-right'  ) {
        notificationBottomRight.push(obj)
        // 数据删除
        setTimeout(() => {
            if (notificationBottomRight.length > 0) {
                notificationBottomRight.shift();
            }
        }, obj.duration || 2000);
        // 判断当前示例是否存在
        if (!instanceBottomRight.value) {
            const div = document.createElement('div');
            const root = document.body;
            root.appendChild(div);

            const vm = createVNode(Notification, {
                notificationList: notificationBottomRight
            });

            // 挂在到容器
            render(vm, div);

            instanceBottomRight.value = vm;
        }
    }
    if( obj.position == 'bottom-left'  ) {
        notificationBottomLeft.push(obj)
         // 数据删除
         setTimeout(() => {
            if (notificationBottomLeft.length > 0) {
                notificationBottomLeft.shift();
            }
        }, obj.duration || 2000);
        // 判断当前示例是否存在
        if (!instanceBottomLeft.value) {
            const div = document.createElement('div');
            const root = document.body;
            root.appendChild(div);

            const vm = createVNode(Notification, {
                notificationList: notificationBottomLeft
            });

            // 挂在到容器
            render(vm, div);

            instanceBottomLeft.value = vm;
        }
    }
    // console.log(notificationTopRight)
    // console.log(notificationTopLeft)
    // console.log(notificationBottomLeft)
    // console.log(notificationBottomRight)

    
}

interface NotificationImplements {
    open(fu: object): void
}

class NotificationClass implements NotificationImplements {
    // // 普通提示
    // success(title: string): void {
    //     handleData('success', title);
    // }
    // // 错误提示
    // error(title: string): void {
    //     handleData('error', title);
    // }
    open(obj: object): void {
        handleData(obj);
    }
}

export const $Notification = new NotificationClass();
export default Notification;