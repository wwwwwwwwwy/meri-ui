import { computed, defineComponent, h, inject, provide, reactive, resolveComponent, Transition } from "vue"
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
		const isActive = computed(() => {
			return Collapse?.activeIds.value?.includes(props.id)
		})
		const statusClass = computed(() => {
			return {
				'is-active': isActive.value,
				'is-disabled': props.disabled
			}
		})
		const getClass = (className: string) => [`${baseClass}__${className}`, statusClass.value]
		const handleClick = () => {
			if (props.disabled) return
			Collapse?.handleItemClick(props.id)
		}
		return {
			isActive,
			statusClass,
			handleClick,
			getClass
		}
	},
	render() {
		const slotData = { isActive: this.isActive, id: this.id, title: this.title, disabled: this.disabled }
		return (<div class={baseClass}>
			<div class={this.getClass('header')} onClick={this.handleClick}>
				{this.$slots.title?.(slotData) ?? this.title}
				{this.$slots.icon?.(slotData) ??
					<span class={this.getClass('header-icon')}>{this.icon ? h(this.icon) : <IconMeriComponentArrowRight></IconMeriComponentArrowRight>}</span>
				}
			</div>
			<MCollapseTransition>
				<div v-show={this.isActive} class={this.getClass('wapper')}>
					<div class={this.getClass('content')}>
						{this.$slots.default?.(slotData)}
					</div>
				</div>
			</MCollapseTransition>
		</div >)
	}
})