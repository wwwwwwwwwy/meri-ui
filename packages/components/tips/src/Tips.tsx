/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-21 18:27:13
 * @Description: 
 */
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { tipsProps } from './TipsProps'
import * as components from "meri-icon";
import "meri-icon/lib/style.css"
const Tips = defineComponent({
    name: "Tips",
    props: tipsProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {
        return () => {
            return (
                <div>我是tips 哈哈哈</div>
            )
        }
    }
})

export default Tips;