/*
 * @Author: Devin
 * @Date: 2022-05-10 13:51:56
 * @LastEditors: chenpeng 1983029606@qq.com
 * @LastEditTime: 2023-05-05 10:14:40
 */
import { defineComponent, h, computed, ref, CSSProperties, watch, toRefs } from 'vue'
import { commonProps, TagHeight } from './props'
import type { ExtractPropTypes } from 'vue'
import { resolveWrappedSlot } from './resolve-slot'
import { getbgColorVar, typebBgColor, typeColor, typeIcon } from './tools'
import * as components from 'meri-icon'
import { IconMeriComponentClose } from 'meri-icon'
import props from '../../dropdown/src/props'
const tagProps = {
	...commonProps
}

export type TagPropsType = ExtractPropTypes<typeof tagProps>
export default defineComponent({
	name: 'Tag',
	props: tagProps,
	setup(props) {
		const { type, size, icon, dot } = props
		let padding = ref(
			type
				? '0 var(--padding-3)'
				: size === 'large'
				? '0 var(--padding-3)'
				: size === 'medium'
				? '0 var(--padding-2)'
				: '0 var(--padding-1)'
		)
		const { color, bgColor } = toRefs(props)
		let textColor = ref(color.value || typeColor[type])

		watch(color, color => {
			textColor.value = color || typeColor[type]
		})
		// 计算css变量
		const cssVarsRef = computed(() => {
			return {
				'--m-tag-padding': dot ? '0' : padding.value,
				'--m-tag-color': dot ? '#2B2F36' : textColor.value,
				'--m-tag-bg-color': dot
					? 'initial'
					: bgColor.value || (type ? typebBgColor[type] : getbgColorVar(textColor.value).color), // 自动计算背景色
				'--m-tag-border-radius': type ? '12px' : size === 'small' ? 'var(--small-radius)' : 'var(--big-radius)',
				'--m-tag-height': TagHeight[size]
			}
		})
		// 状态标签对应的tag样式
		const typeStyle = ref({
			icon: icon || typeIcon[type],
			class: [`m-tag-type`, `m-tag-type-${type}`]
		})
		const TypeStyleIcon = components[typeStyle.value.icon]

		// 当存在状态标签时，size为large
		const sizeClass = type ? typeStyle.value.class : [`m-tag-${size}`]
		// tag组件的class
		const Classes = ref<string[]>(['m-tag', ...sizeClass, dot ? 'm-tag-dot' : ''])
		return { cssVars: cssVarsRef, Classes, typeStyle, textColor, TypeStyleIcon }
	},
	render() {
		const { Classes, cssVars, typeStyle, type, icon, dot, textColor, TypeStyleIcon } = this

		return (
			<div class={Classes} style={cssVars as CSSProperties}>
				{dot ? (
					<div class="m-tag__dot" style={{ '--m-tag-dot-bg-color': textColor } as CSSProperties}></div>
				) : type || icon || this.$slots.suffix ? (
					<div class="m-tag__suffix" onClick={() => this.$emit('clickSuffix')}>
						{this.$slots.suffix?.({ color: this.textColor }) || (
							<TypeStyleIcon size={14} color={textColor} />
						)}
					</div>
				) : null}
				<span class={`m-tag__content`} ref="contentRef">
					{this.$slots.default?.()}
				</span>

				{this.hasPrefix ? (
					<span class="m-tag__prefix" onClick={() => this.$emit('clickPrefix')}>
						{this.$slots.prefix?.({ color: this.textColor }) || (
							<IconMeriComponentClose></IconMeriComponentClose>
						)}
					</span>
				) : (
					''
				)}
			</div>
		)
	}
})
