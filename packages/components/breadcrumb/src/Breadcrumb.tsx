/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 头像组件
 */
import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled } from '../../utils/types';
import { } from "./BreadcrumbProps"

const BreadcrumbProps = {
    // 禁用
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
} as const;

const Button = defineComponent({
    name: "Breadcrumb",
    props: BreadcrumbProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {


        return () => {

            return (
                <h2 class="m-breadcrumb">Hello World</h2>
            )
        }
    }
})
export default Button;