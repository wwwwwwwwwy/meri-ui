/*
 * @Description:
 * @Author: Devin
 * @Date: 2022-09-05 17:35:57
 * @LastEditTime: 2025-04-23 14:01:45
 * @LastEditors: error: error: git config user.name & please set dead value or install git && error: git config user.email & please set dead value or install git & please set dead value or install git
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
	computed,
	Ref
} from 'vue'
import { FlexibleOverlay } from '../../overlay'
import { PopperTrigger } from './popper-trigger'
import { Placement, PopoverContext, popoverProps, PopoverProps } from './popover-types'
import { POPPER_TRIGGER_TOKEN } from './popper-trigger/src/popper-trigger-types'
import { usePopover, usePopoverEvent } from './use-popover'
import { uniqueId } from 'lodash'
import { PopoverKey } from '../../utils/injectionKey'
import { useZIndex } from '../../utils/z-index'
import { getTeleportScopeClass } from '../../utils/teleportScope'

export default defineComponent({
	name: 'Popover',
	inheritAttrs: false,
	props: popoverProps,
	emits: ['show', 'hide', 'clickEvent', 'mouseEnter', 'mouseLeave', 'scroll'],
	/**
 * 设置popover组件的初始化状态和行为。
 *
 * 此函数负责处理popover的显示与隐藏、位置计算、事件监听等逻辑。
 * 它使用了Vue的Composition API来组织逻辑，提供了更清晰的代码结构和更高的重用性。
 *
 * @param props Popover组件的props，包含配置项如偏移量、动画、触发方式等。
 * @param context 包含slots、attrs、emit和expose等上下文信息的对象。
 */
	setup(props: PopoverProps, { slots, attrs, emit, expose }) {
		// 从父组件注入popover的上下文信息，如classId。
		const injectPopover = inject(PopoverKey, {
			classId: ''
		})
		// 解构props中的offset和showAnimation，并将其变为响应式的。
		const { offset, showAnimation } = toRefs(props)
		// 创建一个ref来存储触发元素的引用。
		const origin = ref<HTMLElement>()
		// 创建一个ref来存储popover元素的引用。
		const popoverRef = ref<HTMLElement>()
		// 生成一个唯一的classId，用于区分不同的popover实例。
		const classId = ref(uniqueId('m-popover-') + '-' + Date.now())
		// 控制popover的可见性。
		const visible = ref(false)
		// 使用usePopoverEvent钩子来处理popover的显示、隐藏等事件。
		const { placement, handlePositionChange, onMouseenter, onMouseleave, manuallyHide, manuallyOpen, content, quickLeave } =
			usePopoverEvent(props, visible, origin, emit)
		// 使用usePopover钩子来计算popover的样式和类名。
		const { overlayStyles, popoverClass } = usePopover(props, visible, placement as any, origin, popoverRef, emit)
		// 将手动隐藏和打开popover的方法以及popover的引用暴露给父组件。
		expose({ manuallyHide, manuallyOpen, popoverRef })
		// 如果不是虚拟触发，提供origin给子组件。
		// 将ortgin放到PopperTrigger组件进行赋值
		if (!props.virtualTriggering) {
			provide(POPPER_TRIGGER_TOKEN, origin)
		} else {
			// 如果是虚拟触发，设置origin为虚拟引用的元素或虚拟引用本身。
			origin.value = (props.virtualRef as any)?.$el || props.virtualRef
		}
		// 监视visible的变化，当popover显示或隐藏时触发相应的事件。
		watch(visible, newVal => {
			newVal ? emit('show') : emit('hide')
		})
		// 监视虚拟引用的变化，更新origin。
		watch(
			() => props.virtualRef,
			() => {
				if (props.virtualTriggering) {
					origin.value = (props.virtualRef as any)?.$el || props.virtualRef
				}
			},
			{ deep: true }
		)
		// 创建一个对象，包含各种事件的处理方法。
		const flexFun = {
			onClick: props.trigger === 'manually' ? null : withModifiers(() => ({}), ['stop']),
			onPositionChange: handlePositionChange,
			onPointerup: withModifiers(() => ({}), ['stop']),
			onScrollChange: (e: Event) => {
				props.trigger !== 'manually' && quickLeave()
				emit('scroll', e)
			},
			onMouseenter,
			onMouseleave
		}
		// 创建一个函数，返回默认的VNode。
		const defaultVNode = () => {
			if (props.virtualTriggering) {
				return null
			}
			return <PopperTrigger>{slots.default?.()}</PopperTrigger>
		}
		// 创建一个响应式的对象，包含classId和popoverRef。
		const context: PopoverContext = reactive({
			classId: classId.value,
			popoverRef: popoverRef
		})
		// 将popover的上下文提供给子组件。
		provide(PopoverKey, context)
		/**
		 * 计算属性，用于确定popover（气泡窗口）的附加位置。
		 *
		 * 该计算属性根据以下规则确定popover应该附加到哪个元素或位置：
		 * - 如果props中指定了appendTo属性，则使用该属性值作为附加位置。
		 * - 如果没有指定appendTo属性，但通过injectPopover注入了classId，则尝试找到对应classId的元素，
		 *   并将popver附加到这个元素上。如果找不到对应元素，则默认附加到body上。
		 * - 如果既没有指定appendTo属性，也没有注入classId，则默认附加到body上。
		 *
		 * 这种设计允许popver根据不同的场景灵活地选择附加位置，以满足不同的需求。
		 *
		 * @returns {String} 返回一个CSS选择器，表示popver应该附加到的位置。
		 */

		// 增加一个简单的缓存机制，避免重复查询DOM
		let cache: string | null = null;
		const appendTo = computed(() => {
			// 检查props中是否指定了appendTo
			if (props.appendTo) {
				return props.appendTo;
			}

			// 如果没有指定appendTo，但injectPopover提供了classId
			if (injectPopover && typeof injectPopover.classId === 'string' && injectPopover.classId.trim() !== '') {
				// 如果classId有效，尝试获取对应元素
				const classId = injectPopover.classId;
				const dom = document.querySelector(`.${classId}`);
				if (dom) {
					return `.${classId}`;
				} else {
					console.warn(`Warning: Could not find element with classId '${classId}'. Fallback to 'body'.`); // 异常处理
					return 'body'; // 如果未找到元素，则缓存'body'作为结果
				}
			}

			// 默认情况下将popver附加到body上
			return 'body';
		});
		// 渲染popover元素。
		function renderNode() {
			let to: string | Ref<HTMLElement> = 'body';
			if (typeof appendTo.value === 'string') {
				const dom = document.querySelector(appendTo.value);
				if (dom) {
					to = appendTo.value
				}
			} else if (appendTo.value instanceof Node || appendTo.value instanceof Element) {
				to = appendTo.value
			}
			return (
				<>
					<Teleport to={to}>
					<div class={getTeleportScopeClass.value}>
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
									mutationObserverDom={props.mutationObserverDom}
									zIndex={props.zIndex}
									scrollHide={props.scrollHide}
									trigger={props.trigger}
									{...attrs}
									{...flexFun}
								>
									{slots.content?.() || <span>{content.value}</span>}
								</FlexibleOverlay>
							</Transition>
						</div>
					</Teleport>
				</>
			)
		}
		// 返回一个函数，根据条件渲染默认VNode和popover节点。
		return () => (
			<>
				{defaultVNode()}
				{origin.value || props.virtualTriggering ? renderNode() : null}
			</>
		)
	}
})
