/*
 * @Descripttion: optionGroup组件
 * @Author: yuanxiongfeng
 * @Date: 2022-07-13 11:37:24
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2024-09-03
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
		// 当配置了options且该数组为空时 不渲染该分组 ，兼容历史写法 不传options时正常渲染
		if(props.options && Array.isArray(props.options) && props.options?.length===0){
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
