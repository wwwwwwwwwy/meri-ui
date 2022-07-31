import { computed, defineComponent, h } from 'vue'
import { templateRef } from '@vueuse/core'

import { tagProps, tagEmits, tagSlots } from './TagProps'
// @ts-ignore
import { IconMeriComponentClose } from 'meri-icon'
import 'meri-icon/lib/style.css'
import Tips from '../../tips/src/Tips'

const Tag = defineComponent({
	components: {},
	name: 'Tag',
	props: tagProps,
	emits: tagEmits,
	slots: tagSlots,
	setup(props, { slots, attrs, emit }) {
		// 当前组件
		const content = templateRef<HTMLElement>('content', null)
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
			return props.maxTagWidth !== 0
		})

		const getIsShowTip = computed(() => {
			if (props.isShowTip === false) return false
			if (props.maxTagWidth) {
				return content.value?.scrollWidth > content.value?.clientWidth
			}
			if (props.maxTagTextLength) {
				return props.content.length > props.maxTagTextLength
			}
			return false
		})

		const getTagText = computed(() => {
			const text = props.content
			if (props.maxTagWidth) return text
			if (props.maxTagTextLength && text.length > props.maxTagTextLength) {
				return `${text.slice(0, props.maxTagTextLength)}...`
			}
			return text
		})

		const getTagProp = computed(() => {
			if (!getIsSetWidth.value) return {}
			return {
				width: props.maxTagWidth < 55 ? '55px' : `${props.maxTagWidth}px`
			}
		})

		return () => {
			const clearIcon = (
				<span class="m-select-tag-icon" onClick={handleClose}>
					<IconMeriComponentClose size={14}></IconMeriComponentClose>
				</span>
			)

			const content = () => {
				return slots.default?.() || <span>{props.content}</span>
			}

			const tag = () => {
				return (
					<span class="m-select-tag" style={getTagProp.value} onClick={handleClick}>
						<span ref="content" class="m-select-tag-content" is-set-width={getIsSetWidth.value}>
							{slots.default?.() || getTagText.value}
						</span>
						{props.closable ? clearIcon : null}
					</span>
				)
			}
			// 渲染内容
			return getIsShowTip.value ? <Tips v-slots={{ content, trigger: tag }}></Tips> : tag()
		}
	}
})
export default Tag
