/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { defineComponent, h, ref, computed, toRef, } from 'vue';
import { ToolTipType } from "./ToolTipProps"
import ToolTipProps from "./ToolTipProps"

const ToolTip = defineComponent({
    name: "ToolTip",
    props: ToolTipProps,
    emits: ['close', "update:isShow"],
    setup(props, { slots, emit }) {
        const show = ref(true)
        return () => {
            // ToolTip 整体样式
            const classNames = ['m-ToolTip'];
            if (props.closable) {
                classNames.push('m-ToolTip-padding')
            }
            // 添加默认背景
            if (props.type === ToolTipType.default) {
                classNames.push("bg-blue")

            }
            // 添加错误背景
            if (props.type === ToolTipType.error) {
                classNames.push("bg-red")

            }
            // 添加警告背景
            if (props.type === ToolTipType.warn) {
                classNames.push("bg-orange")

            }

            // const ToolTipProps = {

            //     class: classNames,
            // };

           
            // if (!isShow) return null;
            return (
                <div >
                       你好好啊
                    <div>
                    {slots.default?.()}
                    </div>
                </div>
            )
        }
    }
})
export default ToolTip;