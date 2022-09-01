// @ts-nocheck
import { defineComponent, h, ref, PropType, computed, TransitionGroup, createApp, Teleport, createVNode, render, VNode } from 'vue';
import MButton from '../../button/index';
import { IconMeriActionClose } from 'meri-icon'


const DrawerProps = {
    show: false, //组件是否显示
    width: '', //宽度
    shadow: false, //蒙层是否显示
    shadowClick: false, //是否开启点击蒙层关闭
    footNotFixed: false, //底部是否固定
} as const;

const Drawer = defineComponent({
    components: { MButton, IconMeriActionClose},
    name: "Drawer",
    props: DrawerProps,
    emits: ['close'],
    setup(props, { slots, attrs, emit }) {
        console.log(props)
        const onCloseDrawer:any = (event: Event) =>{
            emit('close', event)
        }
        const clickShadow:any = (event: Event) => {
            if(!props.shadowClick) return;
            emit('close', event)
        }
        return () => {
            console.log(props.shadow)
            return (
                props.show ? 
                <TransitionGroup name="drawer" tag='div'>
                    {
                        props.shadow ? 
                        <div className="modalShadow" style={{width: props.width ? `calc(100vw - ${props.width})` : 'calc(100vw - 240px)'}} onClick={clickShadow}>

                        </div> : ''
                    }
                    <div class="drawer_container" style={{width: props.width ? props.width : 'auto'}}>
                            <div className="drawerTitle">
                                <span>
                                    { slots.title ? slots.title() : '标题'}
                                </span>
                                <IconMeriActionClose size={14} onclick={onCloseDrawer} color='#8B949E'/>
                            </div>
                        <div className={`drawerContent ${(slots.handle && !props.footNotFixed) ? 'drawerContent_hasFooter' : 'drawerContentHeight'}`}>
                            {slots.content ? slots.content() : ''}
                            { props.footNotFixed ? 
                                <div class="contentFooter" >
                                    {slots.handle ? slots.handle() : ''}
                                </div> : ''
                            }
                        </div>
                        {
                            (slots.handle && !props.footNotFixed) ?
                            <div className='drawerFooter'>
                                {slots.handle ? slots.handle() : ''}
                            </div> : ''
                        }
                        
                    </div>
                </TransitionGroup>
                : ''
            )
        }
    }
})

interface DrawerProps {
    closeDrawer: any
}

class DrawerClass implements DrawerProps {
    closeDrawer(){
        
    }
}

export default Drawer;
