/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-21 18:27:56
 * @Description: 
 */
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { popoverProps } from './PopoverProps'
import * as components from "meri-icon";
import "meri-icon/lib/style.css"
const Popover = defineComponent({
    name: "Popover",
    props: popoverProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {
        return () => {
            return (
                <div>我是popover 哈哈哈</div>
            )
        }
    }
})

export default Popover;