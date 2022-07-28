import { computed, defineComponent, h } from 'vue'
import { tagProps, tagEmits, tagSlots } from './TagProps'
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

		const getIsSetWidth = computed(() => {
			return props.width !== 0
		})

		const getTagProp = computed(() => {
			if (!getIsSetWidth.value) return {}
			return {
				width: props.width < 55 ? '55px' : `${props.width}px`
			}
		})

		return () => {
			const clearIcon = (
				<span class="m-select-tag-icon" onClick={handleClose}>
					<IconMeriComponentClose size={14}></IconMeriComponentClose>
				</span>
			)
			// 渲染内容
			return (
				<span class="m-select-tag" style={getTagProp.value} onClick={handleClick}>
					<span class="m-select-tag-content" is-set-width={getIsSetWidth.value}>
						{props.content ? props.content : slots.default?.()}
					</span>
					{props.closable ? clearIcon : null}
				</span>
			)
		}
	}
})
export default Tag
