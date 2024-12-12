import { computed, CSSProperties, defineComponent, h, inject, mergeProps, nextTick, ref } from "vue"
import { CollapseKey } from "../../utils/injectionKey"
import { collapseItemProps } from "./collapse-types"
import { IconMeriComponentArrowRight } from 'meri-icon'
import MCollapseTransition from "./Collapse-Transition"
const baseClass = 'm-collapse-item';
export default defineComponent({
	name: 'CollapseItem',
	props: collapseItemProps,
	setup(props) {
		const Collapse = inject(CollapseKey)
		const CollapseItemRef = ref()
		const isActive = computed(() => {
			return Collapse?.activeIds.value?.includes(props.id)
		})
		const statusClass = computed(() => {
			return {
				'is-active': isActive.value,
				'is-disabled': props.disabled
			}
		})
		const mergHeaderPosition = computed(() => props.headerPosition || Collapse?.headerPosition)
		const getClass = (className: string) => [`${baseClass}__${className}`, statusClass.value]
		const handleClick = () => {
			if (props.disabled) return
			Collapse?.handleItemClick(props.id)
		}
		return {
			isActive,
			statusClass,
			mergHeaderPosition,
			CollapseItemRef,
			handleClick,
			getClass
		}
	},
	render() {
		const slotData = { isActive: this.isActive, id: this.id, title: this.title, disabled: this.disabled }
		const renderHeader = () => {
			return <div class={this.getClass('header')} onClick={this.handleClick}>
				{this.$slots.title?.(slotData) ?? this.title}
				{this.$slots.icon?.(slotData) ??
					<span class={this.getClass('header-icon')}>{this.icon ? h(this.icon) : <IconMeriComponentArrowRight></IconMeriComponentArrowRight>}</span>
				}
			</div>
		}
		const renderContent = () => {
			const style: CSSProperties = {}
			if (this.minHeight) {
				if (this.isActive) {
					const fullHeight = this.CollapseItemRef?.scrollHeight;
					style.height = fullHeight ? `${fullHeight}px` : 'auto';
				} else {
					style.height = this.minHeight
				}
				return <div ref='CollapseItemRef' style={style} class={[...this.getClass('wapper'), 'height-reszie']}>
					<div class={this.getClass('content')}>
						{this.$slots.default?.(slotData)}
					</div>
				</div>
			}
			return <MCollapseTransition>
				<div v-show={this.isActive} class={this.getClass('wapper')}>
					<div class={this.getClass('content')}>
						{this.$slots.default?.(slotData)}
					</div>
				</div>
			</MCollapseTransition>
		}
		let renderHtml;
		if (this.mergHeaderPosition === 'bottom') {
			renderHtml = <div class={baseClass}>
				{renderContent()}
				{renderHeader()}
			</div>
		} else {
			renderHtml = <div class={baseClass}>
				{renderHeader()}
				{renderContent()}
			</div>
		}

		return renderHtml
	}
})