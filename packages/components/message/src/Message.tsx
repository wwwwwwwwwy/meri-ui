
import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode } from 'vue';
import { } from '../../utils/types';
import { Type } from "./MessageProps"
import { reactive } from 'vue';
import { IconMeriComponentClose, IconMeriComponentMessageSuccess, IconMeriComponentMessageError } from 'meri-icon';
import MButton from '../../button/index';

interface MessageList {
    type: string,
    title: string,
    button: string,
    buttonClick: any,
    showClose: boolean,
    className: string
}


const messageProps = {
    messageList: {
        type: Object as PropType<MessageList[]>,
        default: () => [],
    }
} as const;

const Message = defineComponent({
    components: { IconMeriComponentClose, MButton, IconMeriComponentMessageSuccess, IconMeriComponentMessageError },
    name: "Message",
    props: messageProps,
    emits: ['click', 'buttonClick'],
    setup(props, { slots, attrs, emit }) {

        console.log(props.messageList);
        const classNames = ['m-message'];

        const varsStlye = {
            class: classNames
        }
        //button点击回调
        const buttonClick = () =>{
            console.log('11111---')
            emit('buttonClick')
        }
        return () => {
            console.log(props.messageList)
            return (
                <ul class="m-message">
                    <TransitionGroup name="move">
                        {
                            props.messageList.map((item, index: any) => {
                                return (
                                    <li class={`message-item ${item.type} ${item.className ? item.className : ''}`}>
                                        <span>
                                            {
                                                item.type == 'success' ? <IconMeriComponentMessageSuccess size={20}/> : <IconMeriComponentMessageError size={20}/>
                                                // <span class={'success_icon'}><IconMeriActionDone size={12} color='#3FBE72'/></span> : 
                                                // <span class={'error_icon'}><IconMeriActionClose size={12} color='#F55047'/></span> 
                                            }
                                            {item.title}111
                                        </span>
                                        <span>
                                            {item.button ? <m-button type="default" size="small" onClick={item.buttonClick}>{item.button}</m-button>: ''}
                                            {item.showClose ? <IconMeriComponentClose  size={14} color='#FFFFFF' onClick={closeMessage.bind(index)} /> : ''}
                                        </span>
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



let messageList = reactive<MessageList[]>([

]);


const closeMessage = (index:any)=>{
    if(messageList.length){
        messageList.splice(index, 1)
    }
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


// 消息显示时长
const timer = ref<number>(5000);

// 创建的示例
const instance = ref<VNode>();

// 处理数据
function handleData(type: string, obj: Object): void {
    // 数据添加
    console.log(type, obj)
    messageList.push({ type, ...obj});
    // 数据删除
    setTimeout(() => {
        if (messageList.length > 0) {
            messageList.shift();
        }
    }, obj.duration || timer.value);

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
    success(obj: object): void;
    error(obj: object): void;
}

class MessageClass implements MessageImplements {
    // 普通提示
    success(obj: object): void {
        handleData('success', {...obj});
    }
    // 错误提示
    error(obj: object): void {
        handleData('error', {...obj});
    }
}

export const $Message = new MessageClass();

export default Message;
