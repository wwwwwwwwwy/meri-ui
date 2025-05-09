import { computed, CSSProperties, defineComponent, Fragment, h, inject, mergeProps, nextTick, ref } from "vue"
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
		const mergeHeaderPosition = computed(() => props.headerPosition || Collapse?.headerPosition)
		const mergeIconPosition = computed(() => props.iconPosition || Collapse?.iconPosition)
		const mergeHoverStyle = computed(() => props.hoverStyle || Collapse?.hoverStyle)
		const mergeOnlyIconClick = computed(() => props.onlyIconClick || Collapse?.onlyIconClick)
		const getClass = (className: string) => [`${baseClass}__${className}`, statusClass.value]
		const handleClick = () => {
			if (props.disabled || mergeOnlyIconClick.value) return
			Collapse?.handleItemClick(props.id)
		}
		const iconClick = () => {
			if (props.disabled) return
			Collapse?.handleItemClick(props.id)
		}
		return {
			isActive,
			statusClass,
			mergeHeaderPosition,
			mergeIconPosition,
			mergeOnlyIconClick,
			CollapseItemRef,
			mergeHoverStyle,
			handleClick,
			getClass,
			iconClick
		}
	},
	render() {
		const slotData = { isActive: this.isActive, id: this.id, title: this.title, disabled: this.disabled, click: this.iconClick }
		const renderHeader = () => {
			const hover = this.mergeHoverStyle ? 'header-hover' : 'no-header-hover'
			return <div class={[this.getClass('header ' + hover), this.mergeHeaderPosition]} onClick={this.handleClick}>
				{iconAndTitleRender()}
			</div>
		}
		const iconAndTitleRender = () => {

			if (this.mergeIconPosition === 'left') {
				return <Fragment>
					{this.$slots.icon?.(slotData) ??
						<span class={[...this.getClass('header-icon'), 'icon-left']} onClick={this.mergeOnlyIconClick ? this.iconClick : () => { }}>{this.icon ? h(this.icon) : <IconMeriComponentArrowRight color={this.disabled ? 'var(--gray-400)' : 'var(--gray-500)'}></IconMeriComponentArrowRight>}</span>
					}
					{this.$slots.title?.(slotData) ?? this.title}
				</Fragment>
			}
			return <Fragment>
				{this.$slots.title?.(slotData) ?? this.title}
				{this.$slots.icon?.(slotData) ??
					<span class={[...this.getClass('header-icon'), 'icon-right']} onClick={this.mergeOnlyIconClick ? this.iconClick : () => { }}>{this.icon ? h(this.icon) : <IconMeriComponentArrowRight color={this.disabled ? 'var(--gray-400)' : 'var(--gray-500)'}></IconMeriComponentArrowRight>}</span>
				}
			</Fragment>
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
		if (this.mergeHeaderPosition === 'bottom') {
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