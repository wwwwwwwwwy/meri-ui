/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Flow } from '../../utils/types';
import { SelectType, SelectShape } from "./SelectProps"
import Popup from '../../popup/src/Popup';
import _ from "lodash"

const buttonProps = {
    // 是否展开下拉菜单
    open: {
        type: Boolean as PropType<boolean>,
        default: void 0
    },
    // 类型
    type: {
        type: String as PropType<SelectType>,
        default: SelectType.default
    },
    // 圆角
    shape: {
        type: String as PropType<SelectShape>
    },
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    icon: {
        type: Boolean as PropType<boolean>,
        default: false
    }
} as const;

const Select = defineComponent({
    components: {
        Popup
    },
    name: "Select",
    props: buttonProps,
    emits: ['click'],
    slots: ['header'],
    setup(props, { slots, attrs, emit }) {

        // 私有的展开收齐状态
        const selfOpen = ref(true);

        const open = computed(() => props.open === void 0 ? selfOpen : props.open)

        const onClick = (event: Event) => {
            if (props.disabled) {
                event.preventDefault();
                return;
            }
            // debugger;
            // showPop.value = true
            emit('click', event);
        };

        return () => {


            const disabled = props.disabled;

            // 获取按钮是Icon 合适对应得Select
            const classNames = ['m-button'];

            // 添加边框


            // 普通按钮
            // 添加背景演示
            classNames.push(props.type)

            // 
            if (props.icon) classNames.push("icon");
            // 添加形状
            if (props.shape) classNames.push(props.shape)

            const buttonProps = {
                ...attrs,
                disabled,
                onClick,
                class: classNames,
            };

            // 弹窗的内容
            const popup = <Popup witdh={200} height={60} open={props.open} flow={Flow.bottomLeft}>
                {slots.default?.()}
            </Popup>;

            console.log(open)

            return (
                <div  {...buttonProps}>
                    {slots.header?.()}
                    {open.value ? popup : ''}
                </div>
            )
        }
    }
})
export default Select;