
import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode } from 'vue';
import { } from '../../utils/types';
import { Type } from "./MessageProps"
import { reactive } from 'vue';

interface MessageList {
    type: string;
    title: string;
}


const messageProps = {
    messageList: {
        type: Object as PropType<MessageList[]>,
        default: () => [],
    }
} as const;

const Message = defineComponent({
    name: "Message",
    props: messageProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {

        console.log(props.messageList);
        const classNames = ['m-message'];

        const varsStlye = {
            class: classNames
        }

        return () => {

            return (
                <ul class="m-message">
                    <TransitionGroup name="move">
                        {
                            props.messageList.map(item => {
                                return (
                                    <li class={`message-item ${item.type}`}>
                                        {item.title}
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


const messageList = reactive<MessageList[]>([

]);
// 消息显示时长
const timer = ref<number>(5000);

// 创建的示例
const instance = ref<VNode>();

// 处理数据
function handleData(type: string, title: string): void {

    // 数据添加
    messageList.push({ type, title });

    // 数据删除
    setTimeout(() => {
        if (messageList.length > 0) {
            messageList.shift();
        }
    }, timer.value);

    // 判断当前示例是否存在
    if (!instance.value) {
        const div = document.createElement('div');
        const root = document.body;
        root.appendChild(div);

        const vm = createVNode(Message, {
            messageList
        });

        // 挂在到容器
        render(vm, div);

        instance.value = vm;
    }
}

interface MessageImplements {
    success(title: string): void;
    error(title: string): void;
}

class MessageClass implements MessageImplements {
    // 普通提示
    success(title: string): void {
        handleData('success', title);
    }
    // 错误提示
    error(title: string): void {
        handleData('error', title);
    }
}

export const $Message = new MessageClass();

export default Message;
