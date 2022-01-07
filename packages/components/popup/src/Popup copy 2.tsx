/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, computed, Teleport, Component, StyleValue, CSSProperties, getCurrentInstance, onMounted, onBeforeUnmount, HTMLAttributes, Ref } from 'vue';
import position from "../../utils/position"
import { EventType } from "./PopupProps";
import { compose } from '../../utils';
import popupProps from "./PopupProps";
import { useElementBounding } from '@vueuse/core'


const Popup = defineComponent({
    name: "Popup",
    props: popupProps,
    setup(props, { slots, attrs, emit }) {

        // 获取当前Vue组件的实例
        const _that = getCurrentInstance();

        const parentElment = ref(_that?.parent?.vnode.el as HTMLDivElement);

        // 当前组件的父级组件DOM
        let parentDom: HTMLDivElement;

        const p = position(props.target as Ref<HTMLElement>, props.flow, props.width, props.height)

        console.log("setup")
        console.log(location)

        // 当前组件定位的xy坐标
        const styleVars = ref({
            // 当前组件定位的xy坐标
            x: 0,
            y: 0,
            // 当前的弹窗自身的显示/隐藏状态
            show: false
        });
        // 获取当前组建的DOM
        const self = ref()
        // 获取外界是否传入open
        const hasOpenProp = props.open !== undefined;



        const { x, y } = useElementBounding(parentElment)

        // 私有显示弹窗状态
        const _open = ref(false);
        // 显示弹窗状态
        const open = computed(() => hasOpenProp ? props.open : _open.value)

        // 当前组件弹窗样式
        const style = computed<CSSProperties>(() => ({
            position: 'absolute',
            left: `${styleVars.value.x}px`,
            top: `${styleVars.value.y}px`,
            width: `${props.width}px`,
            height: `${props.height}px`,
            display: open.value ? 'block' : 'none'
        }));


        // 弹窗消失的定位器
        let timer: NodeJS.Timeout | undefined;

        // 计算定位
        const xy = () => {
            // const { x, y } = position(parentDom!, props.flow, {
            //     width: props.width,
            //     height: props.height,
            // })
            // styleVars.value.x = x;
            // styleVars.value.y = y;
        }

        // 控制弹窗显隐状态
        const updateOpen = (show: boolean) => {
            return () => {
                props.open === undefined ? _open.value = show : emit("update:open", show)
            };
        }

        // 显示弹窗
        const show = compose(
            // 定位
            xy,
            // 显示
            updateOpen(true),
            () => console.log("hoverChild")
        );
        // 隐藏弹窗
        const hide = updateOpen(false);
        // 弹窗显隐
        const showOrHide = () => {
            open.value ? hide() : show();
        }

        // 点击桌面收起
        const clickBody = (e: PointerEvent & any) => {
            if (parentDom) {
                // 点击得为当前区域则不做任何处理
                if (e.path.includes(parentDom)) return;
                if (e.path.includes(self.value)) return;
                // 如果点击区域不在父级DOM或者弹窗内容中，则直接隐藏弹窗
                // 如果组件已经显示则将其隐藏
                hide()
            }
        }

        onMounted(() => {

            // 挂载完成注册对应得事件
            if (_that?.parent && _that?.parent.vnode.el) {
                parentDom = _that.parent.vnode.el as HTMLDivElement;



                if (hasOpenProp) {
                    // 定位
                    xy()
                    if (props.eventType == EventType.hover) {
                        // 根据传入的事件类型不同注册不同的事件
                        parentDom.addEventListener("mouseleave", () => hide());
                    } else if (props.eventType == EventType.click) {
                        // 给body 注册点击事件，实现点击其他区域收起
                        document.body.addEventListener("click", clickBody, true);
                    }
                } else {
                    if (props.eventType == EventType.hover) {
                        // 根据传入的事件类型不同注册不同的事件
                        parentDom.addEventListener("mouseenter", () => show());
                        parentDom.addEventListener("mouseleave", () => hide());
                    } else if (props.eventType == EventType.click) {
                        // 给父组件注册点击事件
                        parentDom.addEventListener("click", () => showOrHide());
                        // 给body 注册点击事件，实现点击其他区域收起
                        document.body.addEventListener("click", clickBody, true);

                    }
                }
            }
        })

        // 销毁时取消事件的注册
        onBeforeUnmount(() => {
            if (parentDom) {
                if (props.eventType == EventType.hover) {
                    // 根据传入的事件类型不同注册不同的事件
                    // parentDom.removeEventListener("mouseenter", onMouseenterParent)
                    // parentDom.removeEventListener("mouseleave", onMouseleaveParent)
                } else if (props.eventType == EventType.click) {
                    // parentDom.removeEventListener("click", onClick)
                    document.body.removeEventListener("click", clickBody, true);
                }
            }
        })

        return () => {


            let attrs: HTMLAttributes = {
                style: style.value,
            }

            // 注册对应得事件
            if (props.eventType === EventType.click) {

            } else if (props.eventType === EventType.hover) {
                if (hasOpenProp) attrs.onMouseenter = () => show();
                attrs.onMouseleave = () => hide();
            }

            return (
                <Teleport to="body" >
                    <div {...attrs} ref={self}>
                        x:{x.value}
                        y:{y.value}
                        {slots.default?.()}
                    </div>
                </Teleport>
            )
        }
    }
})
export default Popup;