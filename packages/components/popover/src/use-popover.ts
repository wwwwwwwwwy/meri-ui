import { toRefs, ref, computed, watch, onUnmounted, onMounted } from 'vue'
import type { Ref, ComputedRef } from 'vue'
import { debounce } from 'lodash'
import { Placement, PopoverClass, PopoverProps, UsePopoverEvent } from './popover-types'
import { useZIndex } from '../../utils/z-index'

const TransformOriginMap = {
	top: '50% calc(100% + 8px)',
	bottom: '50% -8px',
	left: 'calc(100% + 8px)',
	right: '-8px 50%'
}

/**
 * 使用popover的钩子函数，用于管理popover的显示状态和样式。
 *
 * @param props popover的属性，包含触发方式、是否打开、zIndex、宽度等。
 * @param visible popover的可见性状态。
 * @param placement popover的放置位置。
 * @param origin 触发popover的元素引用。
 * @param popoverRef popover元素的引用。
 * @param emit 用于触发事件的函数，包括显示、隐藏和点击事件。
 * @returns 返回包含overlay样式和popover类名的对象。
 */
export function usePopover(
	props: PopoverProps,
	visible: Ref<boolean>,
	placement: Ref<string>,
	origin: Ref<HTMLElement | undefined>,
	popoverRef: Ref,
	emit: (event: 'show' | 'hide' | 'clickEvent', ...args: any[]) => void
): { overlayStyles: ComputedRef; popoverClass: PopoverClass[] } {
	// 解构props中的相关属性
	const { trigger, isOpen, zIndex, width } = toRefs(props)
	// 计算popover的样式
	const overlayStyles = computed(() => ({
		zIndex: zIndex || useZIndex().nextZIndex(),
		transformOrigin: TransformOriginMap[placement.value as keyof typeof TransformOriginMap],
		width: width?.value
	}))
	// 初始化popover的类名
	const popoverClass: PopoverClass[] = ['m-popover', 'm-popover-' + props.theme, props.popoverClass]
	// 监听文档点击事件，用于控制popover的隐藏
	const onDocumentClick: (e: Event) => void = (e: Event) => {
		if (!origin.value?.contains(<HTMLElement>e.target) && !popoverRef.value?.$el?.contains(e.target)) {
			if (trigger.value !== 'manually') {
				visible.value = false
			}
			emit('clickEvent', e, false)
		} else {
			emit('clickEvent', e, true)
		}
	}

	// 监控isOpen的变化，同步更新visible的状态
	watch(isOpen, isOpenVal => {
		visible.value = isOpenVal
	})

	// 监控visible的变化，根据可见性状态添加或移除文档点击事件监听器
	watch(visible, () => {
		if (visible.value) {
			document.addEventListener('click', onDocumentClick, props.userCapture)
		} else {
			document.removeEventListener('click', onDocumentClick, props.userCapture)
		}
	})
	// 在组件卸载时，移除文档点击事件监听器
	onUnmounted(() => {
		document.removeEventListener('click', onDocumentClick, props.userCapture)
	})

	return { overlayStyles, popoverClass }
}

/**
 * 使用popover事件的钩子函数，用于管理popover的触发事件和延迟效果。
 *
 * @param props popover的属性，包含触发方式、延迟时间、禁用状态等。
 * @param visible popover的可见性状态。
 * @param origin 触发popover的元素引用。
 * @param emit 用于触发事件的函数，包括鼠标进入和离开事件。
 * @returns 返回包含popover相关事件处理函数和状态的对象。
 */
export function usePopoverEvent(
	props: PopoverProps,
	visible: Ref<boolean>,
	origin: Ref,
	emit: (event: 'mouseEnter' | 'mouseLeave', ...args: any[]) => void
): UsePopoverEvent {
	// 解构props中的相关属性
	const { trigger, mouseEnterDelay, mouseLeaveDelay, disabled } = toRefs(props)
	// 初始化放置位置的默认值
	const placementDefault = ref<Placement>(props.placement)
	// 计算是否是通过点击触发
	const isClick: ComputedRef<boolean> = computed(() => trigger.value === 'click')
	// 初始化鼠标进入状态
	const isEnter: Ref<boolean> = ref(false)
	// 初始化popover的内容
	const content = ref(props.content)
	// 点击事件处理函数
	const onClick = () => {
		if (disabled.value) {
			return
		}
		isClick.value && (visible.value = !visible.value)
	}
	// 延迟显示函数
	const enter = debounce(() => {
		isEnter.value && (visible.value = true)
	}, mouseEnterDelay.value)
	// 延迟隐藏函数
	const leave = debounce(() => {
		!isEnter.value && (visible.value = false)
	}, mouseLeaveDelay.value)
	// 鼠标进入事件处理函数
	const onMouseenter = (e: { target: any }) => {
		emit('mouseEnter')
		if (trigger.value === 'manually') {
			return
		}
		if (disabled.value) {
			return
		}
		if (e.target !== origin.value && !props.enterable) {
			return
		}
		if (!isClick.value) {
			isEnter.value = true
			enter()
		}
	}
	// 鼠标离开事件处理函数
	const onMouseleave = () => {
		emit('mouseLeave')
		if (trigger.value === 'manually') {
			return
		}
		if (!isClick.value) {
			isEnter.value = false
			leave()
		}
	}
	// 快速隐藏函数
	const quickLeave = () => {
		isEnter.value = false
		visible.value = false
	}
	// 监控禁用状态的变化，如果popover被禁用且当前可见，则立即隐藏
	watch(disabled, newVal => {
		if (newVal && visible.value) {
			quickLeave()
		}
	})
	// 处理放置位置变化的函数
	const handlePositionChange: (pos: Placement) => void = (pos: Placement) => {
		placementDefault.value = pos
	}
	// 手动隐藏popover的函数
	const manuallyHide = () => {
		visible.value = false
	}
	// 手动显示popover的函数
	const manuallyOpen = (data: string) => {
		if (data) {
			content.value = data
		}
		visible.value = true
	}
	// 添加事件监听器的函数
	const addEvent = () => {
		if (trigger.value === 'click') {
			origin.value?.addEventListener('click', onClick)
		} else if (trigger.value === 'hover') {
			origin.value?.addEventListener('mouseenter', onMouseenter)
			origin.value?.addEventListener('mouseleave', onMouseleave)
		}
	}
	// 监控origin的变化，动态添加事件监听器
	watch(
		() => origin.value,
		() => {
			addEvent()
		},
		{ deep: true }
	)
	// 监控popover内容的变化
	watch(() => props.content, () => {
		content.value = props.content
	})
	// 在组件挂载时，添加事件监听器
	onMounted(() => {
		addEvent()
	})

	return {
		placement: placementDefault.value,
		handlePositionChange,
		onMouseenter,
		onMouseleave,
		manuallyHide,
		manuallyOpen,
		quickLeave,
		content
	}
}
