/*
 * @Description:
 * @Author: Devin
 * @Date: 2022-09-05 17:35:57
 * @LastEditTime: 2024-06-26 14:26:43
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @Reference:
 */
import {
	defineComponent,
	toRefs,
	ref,
	Teleport,
	Transition,
	watch,
	provide,
	withModifiers,
	h,
	Fragment,
	onMounted,
	reactive,
	inject,
	computed
} from 'vue'
import { FlexibleOverlay } from '../../overlay'
import { PopperTrigger } from './popper-trigger'
import { Placement, PopoverContext, popoverProps, PopoverProps } from './popover-types'
import { POPPER_TRIGGER_TOKEN } from './popper-trigger/src/popper-trigger-types'
import { usePopover, usePopoverEvent } from './use-popover'
import { uniqueId } from 'lodash'
import { PopoverKey } from '../../utils/injectionKey'

export default defineComponent({
	name: 'Popover',
	inheritAttrs: false,
	props: popoverProps,
	emits: ['show', 'hide', 'clickEvent', 'mouseEnter', 'mouseLeave'],
	setup(props: PopoverProps, { slots, attrs, emit, expose }) {
		console.log(PopoverKey)
		const injectPopover = inject(PopoverKey, {
			classId: ''
		})
		const { offset, showAnimation } = toRefs(props)
		// 定义
		const origin = ref<HTMLElement>()
		const popoverRef = ref<HTMLElement>()
		const classId = ref(uniqueId('m-popover-') + '-' + Date.now())
		const visible = ref(false)
		const { placement, handlePositionChange, onMouseenter, onMouseleave, manuallyHide, manuallyOpen, content } =
			usePopoverEvent(props, visible, origin, emit)
		const { overlayStyles, popoverClass } = usePopover(props, visible, placement as any, origin, popoverRef, emit)
		expose({ manuallyHide, manuallyOpen, popoverRef })
		// 将ortgin放到PopperTrigger组件进行赋值
		if (!props.virtualTriggering) {
			provide(POPPER_TRIGGER_TOKEN, origin)
		} else {
			origin.value = (props.virtualRef as any)?.$el || props.virtualRef
		}
		watch(visible, newVal => {
			newVal ? emit('show') : emit('hide')
		})
		watch(
			() => props.virtualRef,
			() => {
				if (props.virtualTriggering) {
					origin.value = (props.virtualRef as any)?.$el || props.virtualRef
				}
			},
			{ deep: true }
		)
		const flexFun = {
			onClick: props.trigger === 'manually' ? null : withModifiers(() => ({}), ['stop']),
			onPositionChange: handlePositionChange,
			onPointerup: withModifiers(() => ({}), ['stop']),
			onMouseenter,
			onMouseleave
		}
		const defaultVNode = () => {
			if (props.virtualTriggering) {
				return null
			}
			return <PopperTrigger>{slots.default?.()}</PopperTrigger>
		}
		const context: PopoverContext = reactive({
			classId: classId.value
		})
		if (props.allowNesting) {
			provide(PopoverKey, context)
		}
		const appendTo = computed(() => {
			if (props.appendTo) {
				return props.appendTo
			} else if (injectPopover && injectPopover?.classId) {
				return `.${injectPopover.classId}`
			}
			return 'body'
		})
		function renderNode() {
			return (
				<>
					<Teleport to={appendTo.value}>
						<Transition
							name={showAnimation.value ? props.transition || `m-popover--fade-${placement}` : ''}
						>
							<FlexibleOverlay
								v-model={visible.value}
								ref={popoverRef}
								origin={origin.value}
								placement={placement as any}
								offset={offset.value}
								class={[...popoverClass, classId.value]}
								is-arrow-center={false}
								style={overlayStyles.value}
								showArrow={props.showArrow}
								autoUpdatePosition={props.autoUpdatePosition}
								arrowOverflow={props.arrowOverflow}
								isArrowCenter={props.isArrowCenter}
								mainAxis={props.mainAxis}
								observerDom={props.observerDom}
								zIndex={props.zIndex}
								{...attrs}
								{...flexFun}
							>
								{slots.content?.() || <span>{content.value}</span>}
							</FlexibleOverlay>
						</Transition>
					</Teleport>
				</>
			)
		}
		return () => (
			<>
				{defaultVNode()}
				{origin.value || props.virtualTriggering ? renderNode() : null}
			</>
		)
	}
})
