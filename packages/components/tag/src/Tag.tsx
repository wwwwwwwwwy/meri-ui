/*
 * @Author: Devin
 * @Date: 2022-05-10 13:51:56
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2024-12-16 11:32:57
 */
import { defineComponent, h, computed, ref, CSSProperties, watch, toRefs } from 'vue'
import { commonProps, TagHeight } from './props'
import type { ExtractPropTypes } from 'vue'
import { getbgColorVar, typebBgColor, typeColor, typeIcon } from './tools'
import * as components from 'meri-icon'
import { IconMeriComponentClose } from 'meri-icon'
const tagProps = {
	...commonProps
}

export type TagPropsType = ExtractPropTypes<typeof tagProps>
export default defineComponent({
	name: 'Tag',
	props: tagProps,
	setup(props) {
		let padding = computed(() =>
			props.type
				? '0 var(--padding-3)'
				: props.size === 'large'
					? '0 var(--padding-3)'
					: props.size === 'medium'
						? '0 var(--padding-2)'
						: '0 var(--padding-1)'
		)
		const { color, bgColor } = toRefs(props)
		let textColor = ref(color.value || typeColor[props.type])

		watch(color, color => {
			textColor.value = color || typeColor[props.type]
		})
		// 计算css变量
		const cssVarsRef = computed(() => {
			return {
				'--m-tag-padding': props.dot ? '0' : padding.value,
				'--m-tag-color': props.dot ? '#2B2F36' : textColor.value,
				'--m-tag-bg-color': props.dot
					? 'initial'
					: bgColor.value || (props.type ? typebBgColor[props.type] : getbgColorVar(textColor.value).color), // 自动计算背景色
				'--m-tag-border-radius': props.type ? '12px' : props.size === 'small' ? 'var(--small-radius)' : 'var(--big-radius)',
				'--m-tag-height': TagHeight[props.size]
			}
		})
		// 状态标签对应的tag样式
		const typeStyle = computed(() => ({
			icon: props.icon || typeIcon[props.type],
			class: [`m-tag-type`, `m-tag-type-${props.type}`, `m-tag-${props.size}`]
		}))
		const TypeStyleIcon = components[typeStyle.value.icon]

		// 当存在状态标签时，size为large
		const sizeClass = computed(() => props.type ? typeStyle.value.class : [`m-tag-${props.size}`])
		// tag组件的class
		const Classes = computed(() => ['m-tag', ...sizeClass.value, props.dot ? 'm-tag-dot' : ''])
		return { cssVars: cssVarsRef, Classes, typeStyle, textColor, TypeStyleIcon }
	},
	render() {
		const { Classes, cssVars, typeStyle, type, icon, dot, textColor, TypeStyleIcon } = this
		console.log(this.$slots);
		const iconRender = () => {
			if (dot) {
				return <div class="m-tag__dot" style={{ '--m-tag-dot-bg-color': textColor } as CSSProperties}></div>
			}
			if (type || icon || this.$slots.suffix || this.$slots.icon) {
				return <div class="m-tag__suffix" onClick={() => this.$emit('clickSuffix')}>
					{suffixRender()}
				</div>
			}
		}
		const suffixRender = () => {
			if (this.$slots.suffix) {
				return this.$slots.suffix?.({ color: this.textColor })
			}
			if (this.$slots.icon) {
				return this.$slots.icon?.({ color: this.textColor })
			}
			return <TypeStyleIcon size={14} color={textColor} />
		}
		return (
			<div class={Classes} style={cssVars as CSSProperties}>
				{iconRender()}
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
