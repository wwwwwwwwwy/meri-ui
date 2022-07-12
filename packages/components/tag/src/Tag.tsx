import { defineComponent, h } from 'vue'
import { tagProps, tagEmits, tagSlots } from './TagProps'
import { templateRef } from '@vueuse/core'
import iconClear from '../assets/clear.svg'

const Tag = defineComponent({
	components: {},
	name: 'Tag',
	props: tagProps,
	emits: tagEmits,
	slots: tagSlots,
	setup(props, { slots, attrs, emit }) {
		// 当前组件
		// const target = templateRef<HTMLElement>('target', null)
		// 当前图标
		const handleClick = (event: MouseEvent): void => {
			event.stopPropagation()
			emit('click', event)
		}
		const handleClose = (event: MouseEvent): void => {
			event.stopPropagation()
			emit('close', event)
		}
		return () => {
			const clearIcon = (
				<span class="m-tag-icon" onClick={handleClose}>
					<img src={iconClear}></img>
				</span>
			)
			// 渲染内容
			return (
				<span class="m-tag" onClick={handleClick}>
					<span class="m-tag-content">{props.content ? props.content : slots.default?.()}</span>
					{props.closable ? clearIcon : null}
				</span>
			)
		}
	}
})
export default Tag
