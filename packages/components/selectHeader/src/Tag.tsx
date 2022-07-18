import { defineComponent, h } from 'vue'
import { tagProps, tagEmits, tagSlots } from './TagProps'
import iconClear from '../assets/clear.svg'
// @ts-ignore
import { IconMeriComponentClose } from 'meri-icon'
import 'meri-icon/lib/style.css'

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
				<span class="m-select-tag-icon" onClick={handleClose}>
					<IconMeriComponentClose size={14}></IconMeriComponentClose>
				</span>
			)
			// 渲染内容
			return (
				<span class="m-select-tag" onClick={handleClick}>
					<span class="m-select-tag-content">{props.content ? props.content : slots.default?.()}</span>
					{props.closable ? clearIcon : null}
				</span>
			)
		}
	}
})
export default Tag
