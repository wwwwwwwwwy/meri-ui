/*
 * @Descripttion: optionGroup组件
 * @Author: yuanxiongfeng
 * @Date: 2022-07-13 11:37:24
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2024-08-30
 */

import { h, defineComponent, Fragment, PropType } from 'vue'

const OptionGroup = defineComponent({
	name: 'OptionGroup',
	props: {
		label: {
			type: String as PropType<string>,
			default: ''
		},
		divider: {
			type: Boolean as PropType<boolean>,
			default: true
		},
		options: {
			type: Array as PropType<Array<any>>,
			default:()=>{
				return []
		}
		}
	},
	setup(props, { slots }) {
		if(props.options?.length===0){
			return null
		}
		return () => (
			<>
				<section class="m-select-menu-group">{slots.label?.() || props.label}</section>
				{slots.default?.()}
				{props.divider ? <section class="m-select-menu-divider"></section> : null}
			</>
		)
	}
})

export default OptionGroup
