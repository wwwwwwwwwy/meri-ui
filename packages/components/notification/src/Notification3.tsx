import {defineComponent, PropType,VNodeChild,Transition,ref,reactive} from "vue";
import SuccessIcon from "./icons/SuccessIcon";
import ErrorIcon from "./icons/ErrorIcon";
import InfoIcon from "./icons/InfoIcon";
import WarningIcon from "./icons/WarningIcon";
import CloseIcon from "./icons/CloseIcon";
import MButton from "../../button";
type FooterType = {
    type: string;
    text: string;
    action?: () => void;
};
interface Options {
    position?: string
    title?: string | VNodeChild;
    onClose?: () => void;
    offset?: number;
    duration?: number;
    content?: string | VNodeChild;
    icon?: string;
    onClick?: () => void;
    showClose?: boolean;
    dangerouslyUseHTMLString?: boolean;
    action?: string | VNodeChild;
    maxCount?: number;
    footer?: Array<FooterType>;
    appendTo: VNodeChild;
}
const items = {
    type: String,
    position: String,
    title: String,
    offset: Number,
    content: String,
    showClose: Boolean,
    dangerouslyUseHTMLString: Boolean,
    action: Function,
    maxCount: Number,
    footer: Array,
    
} as const;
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
export default defineComponent({
    name: "NotificationItem",
    props: items,
    setup(props, { slots, attrs, emit }) {
        // const newProps = reactive({ ...props });
        console.log(props.type)
        return () => {
            
            let notices: any = ref([]); // 存放所有的通知
        let maxCount = 3; // 最大通知数量
        let position = ref(null); // 通知的位置
        let duration = ref<number>(5000);//通知时长
        let timer:any = ref(null);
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
        const handletimer = (item: any) => {
            // console.log(item)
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
            return (
                <Transition>
                    <div 
                        className="m-notification-wrapper" 
                        key={props.id} 
                        id={props.id}
                        onMouseenter={() => {mouseEnter(props)}}
                        onMouseleave={() => {mouseLeave(props)}}
                        
                        before-Leave={props.oClose}
                    >
                        <div className={"m-notification-main m-notification-main--"+ props.type} onClick={props.onClick}>
                            <div className="m-notification__icon">{iconRenderMap[props.type]()}</div>
                            <div v-show={props.showClose != false} className="m-notification__close" onClick={(e) => {
                                close(index);
                                props.onClose && props.onClose(e, index);
                            }}>
                                <CloseIcon/>
                            </div>
                            <div className="m-notification__content">
                                <div className="m-notification__content__header">{props.id}</div>
                                {
                                    props.dangerouslyUseHTMLString ? 
                                    <div className="m-notification__content__text" v-html={props.content}></div> :
                                    <div className="m-notification__content__text">{props.content}</div>
                                }
                                
                            </div>
                            <div className="m-notification__footer">
                                {   
                                    props.footer.map((itemFooter: any) => {
                                            return <div onClick={addEvent.bind(this,itemFooter)} className="m-notification__footer__item">
                                                <MButton type={itemFooter.type ? itemFooter.type : 'link'} width={'120'}>{itemFooter.text}</MButton>
                                            </div>
                                    })
                                    
                                }
                            </div>
                        </div>
                    </div>
                </Transition>
                

            )
        }
    }
});
