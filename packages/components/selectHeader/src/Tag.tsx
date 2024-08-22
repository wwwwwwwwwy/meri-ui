/*
 * @Descripttion: select组件专用tag
 * @Author: yuanxiongfeng
 * @Date: 2023-02-17 17:21:12
 * @LastEditors: yuanxiongfeng
 * @LastEditTime: 2023-09-22 16:15:03
 */
import { CSSProperties, computed, defineComponent, h, onMounted, ref } from 'vue'
import { templateRef } from '@vueuse/core'

import { tagProps, tagEmits, tagSlots } from './TagProps'
import { IconMeriComponentClose } from 'meri-icon'
import { useIsShowTips } from '../../select/src/useIsShowTips'
import 'meri-icon/lib/style.css'
import Tips from '../../popover/src/Popover'
import MScrollbar from '../../scrollbar'

const Tag = defineComponent({
	components: {},
	name: 'Tag',
	props: tagProps,
	emits: tagEmits,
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

			if (!props.disabled) {
				emit('close', event)
			}
		}

		const getIsSetWidth = computed(() => {
			return props.maxTagWidth !== 0
		})

		const isEllipsis = useIsShowTips(content)

		const isMouseEnter = useIsShowTips(content, false)

		const getIsShowTip = computed((): boolean => {
			if (props.isShowTip === false) return false
			if (props.maxTagWidth) {
				return isEllipsis.value
			}
			if (props.maxTagTextLength) {
				return props.content.length > props.maxTagTextLength ? isMouseEnter.value : false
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
				maxWidth: props.maxTagWidth < 55 ? '55px' : `${props.maxTagWidth}px`
			}
		})

		return () => {

			let color: string = "var(--gray-700)";

			if (props.disabled) {
				color = "var(--gray-400)";
			}

			const classList = ["m-select-tag-icon"];

			if (props.disabled) {
				classList.push("disabled")
			}

			const clearIcon = (
				<span class={classList} onClick={handleClose}>
					<IconMeriComponentClose color={color} size={14}></IconMeriComponentClose>
				</span>
			)

			const contentSlots = () => (
				<div style="max-width: 420px; overflow: auto">
					<MScrollbar maxHeight={480}>
						<div style="word-break:break-all;">{slots.default?.() || <span>{props.content}</span>}</div>
					</MScrollbar>
				</div>
			)

			const tag = (
				<span
					class="m-select-tag"
					data-closable={props.closable}
					data-disabled={props.disabled}
					style={getTagProp.value}
					onClick={handleClick}
				>
					<span ref="content" class="m-select-tag-content" data-is-set-width={getIsSetWidth.value}>
						{slots.default?.() || getTagText.value}
					</span>
					{props.closable ? clearIcon : null}
				</span>
			)

			const tipsSlots = {
				content: contentSlots
			}
			// 渲染内容
			return (
				<Tips
					v-slots={tipsSlots}
					trigger="manually"
					style="padding:8px;"
					isOpen={getIsShowTip.value}
					placement="top"
					showArrow
				>
					{tag}
				</Tips>
			)
		}
	}
})
export default Tag
