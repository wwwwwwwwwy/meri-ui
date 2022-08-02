
import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode, watch, watchEffect } from 'vue';
import { } from '../../utils/types';
import { reactive, nextTick } from 'vue';
import { IconMeriComponentClose, IconMeriComponentMessageSuccess, IconMeriComponentMessageError, IconMeriComponentMessageInfo } from 'meri-icon';
import MButton from '../../button/index';
import * as components from "meri-icon";
interface MessageList {
    type: string,       //类型
    title: string,       //标题
    button: string,      //按钮名称
    buttonClick: any,    //按钮点击时间
    showClose: boolean,  //是否显示关闭按钮
    className: string,   //自定义类名
    customIcon: string, //自定义icon名称
}


const messageProps = {
    messageList: {
        type: Object as PropType<MessageList[]>,
        default: () => [],
    }
} as const;
const state = reactive({
    arr: [], //存放message的高度，渲染时根据高度判断单行还是多行
    messageList: [], //存放message的props信息，渲染时用此数组
})

// let messageList = reactive<MessageList[]>([

// ]);
const Message = defineComponent({
    components: { IconMeriComponentClose, MButton, },
    name: "Message",
    props: messageProps,
    emits: ['click', 'buttonClick'],
    setup(props, { slots, attrs, emit }) {

        
        const lisRef = ref<HTMLElement>([])
        const classNames = ['m-message'];

        const varsStlye = {
            class: classNames
        }
        watch(() => props.messageList, (value)=>{
            nextTick( () => {
                // console.log(lisRef.value[0]? );
                if(!props.messageList.length) {
                    return 
                }
                if(props.messageList[0].height) {
                    return 
                }
                console.log(state.arr, lisRef.value[0]?.offsetHeight)
                //如果state.arr无值，第一次创建，页面还未出现message
                if(!state.arr.length){
                    state.arr[0] = lisRef.value[0]?.offsetHeight
                } 
                //当state.arr长度小于messageList，说明有新增的message
                else if(state.arr.length < props.messageList.length){
                    state.arr.unshift(lisRef.value[0]?.offsetHeight)
                } 
                //当state.arr长度小于messageList，说明有message消失
                else if(state.arr.length > props.messageList.length){
                    state.arr.pop()
                }
            })
            
        }, {immediate: true,deep:true})
        
        return () => {
            // console.log(state.arr)
            return (
                <ul class="m-message">
                    <TransitionGroup name="move">
                        {
                            props.messageList.map((item, index: any) => {
                                let CurrenIcon = components[item.customIcon];
                                return (
                                    (!state.arr[index] || state.arr[index] <= 46) ? 
                                        //单行文本
                                        <li ref={el => {lisRef.value[index] = el}} style={{ opacity: 1 - (index * 0.2)}} class={`message-item ${item.type} ${item.className ? item.className : ''}`}>
                                            <span>
                                                {
                                                    item.type == 'success' ? <IconMeriComponentMessageSuccess size={20}/> : ''
                                                    // <span class={'success_icon'}><IconMeriActionDone size={12} color='#3FBE72'/></span> : 
                                                    // <span class={'error_icon'}><IconMeriActionClose size={12} color='#F55047'/></span> 
                                                }
                                                {
                                                    item.type == 'info' ? <IconMeriComponentMessageInfo size={20}/> : ''
                                                }
                                                {
                                                    item.type == 'error' ? <IconMeriComponentMessageError size={20}/> : ''
                                                }
                                                {
                                                    item.type == 'default' ? <IconMeriComponentMessageInfo size={20}/> : ''
                                                }
                                                {
                                                    item.type == 'customIcon' ? 
                                                        // <component is={item.customIcon} size={20}></component>
                                                        <CurrenIcon size={20}/>
                                                     : ''
                                                }
                                                <p class='content'>{item.title}</p>
                                            </span>
                                            {
                                                !item.customIcon ? <span>
                                                {item.button ? <m-button type="default" size="small" onClick={item.buttonClick}>{item.button}</m-button>: ''}
                                                {item.showClose ? <IconMeriComponentClose  size={14} color='#FFFFFF' onClick={closeMessage.bind(this,index)} /> : ''}
                                            </span> : ''
                                            }
                                            {/* {
                                                (state.height > 41 && item.button) ? <m-button type="default" size="small" onClick={item.buttonClick}>{item.button}</m-button> : ''
                                            } */}
                                        </li> 
                                        :

                                        //多行文本
                                        <li style={{ opacity: 1 - (index * 0.2)}} class={`area-message-item ${item.type} ${item.className ? item.className : ''}`} >
                                            <div>
                                                <span>
                                                   {
                                                        item.type == 'success' ? <IconMeriComponentMessageSuccess size={20}/> : ''
                                                        // <span class={'success_icon'}><IconMeriActionDone size={12} color='#3FBE72'/></span> : 
                                                        // <span class={'error_icon'}><IconMeriActionClose size={12} color='#F55047'/></span> 
                                                    }
                                                    {
                                                         item.type == 'info' ? <IconMeriComponentMessageInfo size={20}/> : ''
                                                    }
                                                    {
                                                        item.type == 'error' ? <IconMeriComponentMessageError size={20}/> : ''
                                                    }
                                                    {
                                                        item.type == 'default' ? <IconMeriComponentMessageInfo size={20}/> : ''
                                                    }
                                                    {
                                                        item.type == 'customIcon' ? <CurrenIcon size={20}/> : ''
                                                    } 
                                                    <p class='content'>{item.title}</p>
                                                </span>
                                                {
                                                    !item.customIcon ? 
                                                    <span>
                                                        {
                                                            item.showClose ? <IconMeriComponentClose  size={14} color='#FFFFFF' onClick={closeMessage.bind(this,index)} /> : ''
                                                        }
                                                    </span> : ''
                                                }
                                            </div>
                                            <div>
                                                {
                                                    item.button ? <m-button class="right_flex" type="default" size="small" onClick={item.buttonClick}>{item.button}</m-button>: ''
                                                }
                                            </div>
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





const closeMessage = (index:any)=>{
    if(state.messageList.length){
        console.log(state.arr, state.messageList)
        state.messageList.splice(index, 1)
        state.arr.splice(index, 1)
    }
    // 判断当前示例是否存在
    if (!instance.value) {
        const div = document.createElement('div');
        const root = document.body;
        root.appendChild(div);

        const vm = createVNode(Message, {
            messageList: state.messageList
        });

        // 挂在到容器
        render(vm, div);

        instance.value = vm;
    }
}


// 消息显示时长
const timer = ref<number>(2000);

// 创建的示例
const instance = ref<VNode>();

// 处理数据
function handleData(type: string, obj: Object): void {
    // 数据添加
    if(state.messageList.length>=5)return;
    state.messageList.unshift({ type, ...obj});
    // 数据删除
    setTimeout(() => {
        if (state.messageList.length > 0) {
            state.messageList.pop();
        }
    }, obj.duration || timer.value);

    // 判断当前示例是否存在
    if (!instance.value) {
        const div = document.createElement('div');
        const root = document.body;
        root.appendChild(div);

        const vm = createVNode(Message, {
            messageList: state.messageList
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

    Info(obj: object): void {
        handleData('info', {...obj});
    }

    Default(obj: object): void {
        handleData('default', {...obj});
    }

    customIcon(obj: object): void {
        handleData('customIcon', {...obj});
    }
}

export const $Message = new MessageClass();

export default Message;
