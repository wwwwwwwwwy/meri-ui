/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed, Teleport, Component, StyleValue, CSSProperties, getCurrentInstance, onMounted, onBeforeUnmount, HTMLAttributes } from 'vue';
import { Flow } from '../../utils/types';
import position from "../../utils/position"
import { EventType } from "./PopupProps";
import _ from "lodash"
import { DEBOUNCE_NUMBER } from '../../utils/mconst';

const popupProps = {
    witdh: {
        type: Number as PropType<number>,
        default: 200
    },
    height: {
        type: Number as PropType<number>,
        default: 100
    },
    flow: {
        type: String as PropType<Flow>,
        default: Flow.bottomLeft
    },
    eventType: {
        type: String as PropType<EventType>,
        default: EventType.click

    },
    // 是否展开弹窗
    open: {
        type: Boolean as PropType<boolean>,
        default: void 0
    },
} as const;

const Popup = defineComponent({
    name: "Popup",
    props: popupProps,
    setup(props, { slots, attrs, emit }) {

        // 获取当前Vue组件的实例
        const _that = getCurrentInstance();
        // 当前组件的父级组件DOM
        let parentDom: HTMLDivElement;
        // 当前组件定位的xy坐标
        const styleVars = ref({
            // 当前组件定位的xy坐标
            x: 0,
            y: 0,
            // 当前的弹窗自身的显示/隐藏状态
            show: false
        });
        const y = ref(0);
        // 获取当前组建的DOM
        const self = ref()

        // 当前组件弹窗样式
        const style = computed<CSSProperties>(() => ({
            position: 'absolute',
            left: `${styleVars.value.x}px`,
            top: `${styleVars.value.y}px`,
            width: `${props.witdh}px`,
            height: `${props.height}px`,
            display: (props.open === void 0 ? styleVars.value.show : props.open) ? 'block' : 'none'
        }));


        // 弹窗消失的定位器
        let timer: NodeJS.Timeout | undefined;

        // 计算定位
        const getPosition = () => {

            const { x, y } = position(parentDom!, props.flow, {
                width: props.witdh,
                height: props.height,
            })
            styleVars.value.x = x;
            styleVars.value.y = y;
        }

        // 父组件的移入事件
        const onMouseenterParent = () => {
            // 如果定时器存在则取消定时关闭
            onMouseenterChild()
            // 重新计算定位
            const { x, y } = position(parentDom!, props.flow, {
                width: props.witdh,
                height: props.height,
            })
            // 计算定位
            getPosition();
            // 置为显示
            styleVars.value.show = true;
        }

        // 父组件的移出事件
        const onMouseleaveParent = () => {
            // 定位关闭
            timer = setTimeout(() => {
                if (props.open !== void 0) emit('update:modelValue', false);
                else styleVars.value.show = false
            }, DEBOUNCE_NUMBER)
        };

        // 子组件移入事件
        const onMouseenterChild = () => {
            // 如果定时器存在则取消定时关闭
            if (timer) clearTimeout(timer)
        }

        // 子组件移出事件
        const onMouseleaveChild = onMouseleaveParent;

        // 点击触发
        const onClick = () => {

            if (styleVars.value.show) {
                // 如果组件已经显示则将其隐藏
                onMouseleaveParent()
            } else {
                // 如果当前组件未显示则执行显示
                onMouseenterParent();
            }
        }

        // 点击桌面收起
        const onClickBody = (e: PointerEvent & any) => {
            if (parentDom) {
                // 点击得为当前区域则不做任何处理
                if (e.path.includes(parentDom)) return;
                if (e.path.includes(self.value)) return;
                // 如果点击区域不在父级DOM或者弹窗内容中，则直接隐藏弹窗
                // 如果组件已经显示则将其隐藏
                onMouseleaveParent()
            }
        }

        onMounted(() => {

            // 挂载完成注册对应得事件
            if (_that?.parent && _that?.parent.vnode.el) {
                parentDom = _that.parent.vnode.el as HTMLDivElement;
                // 计算定位
                getPosition()
                if (props.eventType == EventType.hover) {
                    // 根据传入的事件类型不同注册不同的事件
                    parentDom.addEventListener("mouseenter", onMouseenterParent)
                    parentDom.addEventListener("mouseleave", onMouseleaveParent)
                } else if (props.eventType == EventType.click) {
                    // 给父组件注册点击事件
                    parentDom.addEventListener("click", onClick);
                    // 给body 注册点击事件，实现点击其他区域收起
                    document.body.addEventListener("click", onClickBody, true)

                }
            }
        })

        // 销毁时取消事件的注册
        onBeforeUnmount(() => {
            if (parentDom) {
                if (props.eventType == EventType.hover) {
                    // 根据传入的事件类型不同注册不同的事件
                    parentDom.removeEventListener("mouseenter", onMouseenterParent)
                    parentDom.removeEventListener("mouseleave", onMouseleaveParent)
                } else if (props.eventType == EventType.click) {
                    parentDom.removeEventListener("click", onClick)
                    document.body.removeEventListener("click", onClickBody)
                }
            }
        })

        return () => {

            let attrs: HTMLAttributes = {
                style: style.value,
            }

            // 注册对应得事件
            if (props.eventType === EventType.click) {
                // attrs.onClick = onClick;
            } else if (props.eventType === EventType.hover) {
                attrs.onMouseenter = onMouseenterChild;
                attrs.onMouseleave = onMouseleaveChild
            }

            return (
                <Teleport to="body" >
                    <div {...attrs} ref={self}>
                        {slots.default?.()}
                    </div>
                </Teleport>
            )
        }
    }
})
export default Popup;