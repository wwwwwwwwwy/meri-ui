/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-28 17:47:55
 * @Description: 
 */
import { useEventListener } from '@vueuse/core'
import { debounce, isString, uniqueId, xor } from 'lodash'
import {
    computed,
    defineComponent,
    h,
    onMounted,
    ref,
    CSSProperties,
    watch,
    Teleport,
    nextTick,
    Fragment,
    ComputedRef,
    Transition
} from 'vue'
import { resolveWrappedSlot } from '../../../components/utils/resolve-slot'
import { getRelativePosition, getViewArea, widthOrHeightOutOfRange } from '../../../components/utils/tools'
import { useZIndex } from '../../../components/utils/z-index'
import { popoverProps } from './PopoverProps'
import { placementBottom, placementBottomEnd, placementBottomStart, placementTop } from './tool'
import { PopPositionType, PositionEnum, PositionType, PosiType } from './type'
import {
    IconMeriComponentNotificationInfo, IconMeriComponentDialogDelete
}
    from 'meri-icon';
import "meri-icon/lib/style.css"
const iconRenderMap = {
    info: () => <IconMeriComponentNotificationInfo size={24} />,
    warning: () => <IconMeriComponentDialogDelete size={24} />,
}
const Popover = defineComponent({
    name: "Popover",
    props: popoverProps,
    emits: ['update:visible', 'show', 'close', 'cancelEvent', 'confirmEvent', 'deleteEvent'],
    setup(props, { slots, emit }) {
        // 获取trigger里面插槽的元素
        const TriggerRef = ref<any>()
        const wrapperRef = ref<any>()
        const popoverShow = ref<boolean>(false)
        const isRemoveElement = ref<boolean>(true)
        const markerID = ref<string>(uniqueId('PopoverID_'))
        const trigger = ref<any>(null)
        const contentAttribute = ref<{ width: number; height: number }>({
            width: 0,
            height: 0
        })
        const triggerAttribute = ref<{ width: number; height: number }>({
            width: 0,
            height: 0
        })
        const popoverPosition = ref<PopPositionType>({})
        const style = ref<any>({})
        const arrowStyle = ref<any>({})
        const scrollNode = ref<HTMLElement[]>([])
        const placementValue = ref<PositionType>(props.placement)
        const zIndex = ref<number>(props.zIndex || useZIndex().nextZIndex())

        const getPopoverShow = (): boolean => {
            return popoverShow.value
        }
        slots.trigger?.()?.[0]

        onMounted(() => {
            trigger.value = TriggerRef.value?.nextElementSibling
            // 获取trigger插槽元素的宽度
            triggerAttribute.value.width = trigger.value?.offsetWidth
            triggerAttribute.value.height = trigger.value?.offsetHeight
            const triggterType = props.visible !== null ? 'manual' : props.trigger
            if (triggterType === 'click') {
                useEventListener(trigger.value, 'click', handleClick)
                BodyElement.value = document.querySelector('body')
            } else if (triggterType === 'hover') {
                trigger.value?.addEventListener('mouseenter', debounce(handleMouseEnter, 300))
                trigger.value?.addEventListener('mouseleave', debounce(handleMouseLeave, 300))
            }

        })
        // 显示弹框
        function showPopover() {
            if (props.beforeShow) {
                popoverShow.value = props.beforeShow()
            } else {
                popoverShow.value = true
            }
            if (popoverShow.value) {
                emit('show', popoverPosition.value)
            }
            zIndex.value = useZIndex().nextZIndex()
            nextTick(() => {
                update()
            })
        }
        // 关闭弹框
        function closePopover() {
            if (props.beforeClose) {
                popoverShow.value = !props.beforeClose()
            } else {
                popoverShow.value = false
            }
            if (!popoverShow.value) {
                emit('close')
            }
            selfElement.value = null
            BodyElement.value?.removeEventListener('click', bodyClick)
            document.removeEventListener('scroll', closePopover)
        }
        function handleMouseEnter(e: MouseEvent) {
            if (!getPopoverShow()) {
                showPopover()
            }
        }
        function handleMouseLeave(e: MouseEvent) {
            if (getPopoverShow() && isRemoveElement.value) {
                closePopover()
            }
        }
        // 点击出现弹框的方法 ===========================================
        const selfElement = ref<any>(null)
        const BodyElement = ref<HTMLElement | null>(null)
        const bodyClick = (e: any) => {
            if (e !== selfElement.value) {
                closePopover()
            }
        }
        const handleClick = (event?: MouseEvent) => {
            if (event) {
                selfElement.value = event
            }
            if (getPopoverShow()) {
                closePopover()
            } else {
                showPopover()
            }
            if (getPopoverShow()) {
                nextTick(() => {
                    BodyElement.value?.addEventListener('click', bodyClick)
                    wrapperRef.value.addEventListener('click', (e: MouseEvent) => {
                        e.stopPropagation()
                    })
                })
            }
        }
        // -===========================================================
        const getPopoverPosition = () => {
            // 获取trigger位置
            const { x, y } = getRelativePosition(trigger.value)
            let placement: PositionType = props.placement
            // 计算是否超出屏幕
            placement = OutOfRange(placement, { x, y })
            placementValue.value = placement
            switch (placement) {
                case PositionEnum.top:
                    getTopPosition({ x, y })
                    break
                case PositionEnum.topStart:
                    getTopStartPosition({ x, y })
                    break
                case PositionEnum.topEnd:
                    getTopEndPosition({ x, y })
                    break
                case PositionEnum.bottom:
                    getBottomPosition({ x, y })
                    break
                case PositionEnum.bottomStart:
                    getBottomStartPosition({ x, y })
                    break
                case PositionEnum.bottomEnd:
                    getBottomEndPosition({ x, y })
                    break
                case PositionEnum.left:
                    getLeftPosition({ x, y })
                    break
                case PositionEnum.leftStart:
                    getLeftStartPosition({ x, y })
                    break
                case PositionEnum.leftEnd:
                    getLeftEndPosition({ x, y })
                    break
                case PositionEnum.right:
                    getRightPosition({ x, y })
                    break
                case PositionEnum.rightStart:
                    getRightStartPosition({ x, y })
                    break
                case PositionEnum.rightEnd:
                    getRightEndPosition({ x, y })
                    break
                default:
                    break
            }
        }
        const OutOfRange = (placement: PositionType, position: PosiType): PositionType => {
            // 获取屏幕的实际宽高
            let returnPlacement: PositionType = placement
            if (placement === PositionEnum.bottom) {
                returnPlacement = placementBottom(trigger.value, returnPlacement, position, contentAttribute.value)
            }
            if (placement === PositionEnum.bottomEnd) {
                returnPlacement = placementBottomEnd(
                    trigger.value,
                    returnPlacement,
                    position,
                    contentAttribute.value,
                    placement
                )
            }
            if (placement === PositionEnum.bottomStart) {
                returnPlacement = placementBottomStart(
                    trigger.value,
                    returnPlacement,
                    position,
                    contentAttribute.value,
                    placement
                )
            }
            if (placement === PositionEnum.top) {
                returnPlacement = placementTop(
                    trigger.value,
                    returnPlacement,
                    position,
                    contentAttribute.value,
                    placement
                )
            }
            if (placement === PositionEnum.topEnd) {
                returnPlacement = placementTop(
                    trigger.value,
                    returnPlacement,
                    position,
                    contentAttribute.value,
                    placement
                )
            }
            if (placement === PositionEnum.topStart) {
                returnPlacement = placementTop(
                    trigger.value,
                    returnPlacement,
                    position,
                    contentAttribute.value,
                    placement
                )
            }
            if (placement.indexOf(PositionEnum.top) !== -1) {
                if (widthOrHeightOutOfRange('height', trigger.value)) return returnPlacement
                if (position.y - contentAttribute.value.height < 0) {
                    returnPlacement = PositionEnum.bottom
                }
            }
            return returnPlacement
        }
        // 设置top的margin
        const setTopMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    top: '-5px',
                    left: isString(width) ? width : width + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setTopRightMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    top: '-5px',
                    right: isString(width) ? width : width + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setBottomMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: `rotate(45deg)`,
                    bottom: '-5px',
                    left: isString(width) ? width : width + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setBottomRightMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: `rotate(45deg)`,
                    bottom: '-5px',
                    right: isString(width) ? width : width + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setLeftMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: `rotate(45deg)`,
                    top: isString(width) ? width : width + 'px',
                    right: 5 + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setLeftBottomMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    bottom: isString(width) ? width : width + 'px',
                    right: 5 + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setRightTopMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    bottom: isString(width) ? width : width + 'px',
                    left: 5 + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setRightBottomMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    top: isString(width) ? width : width + 'px',
                    left: 5 + 'px'
                },
                popover: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        // 设置top居中位置
        const getTopPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = '0'
            const getMargin = setTopMargin({ x, y }, contentAttribute.value.width / 2 - 5)
            const arrowStyleObj = getMargin.arrow
            const popoverPositionObj = {
                top: getMargin.popover.top,
                left: x + (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        // 设置topStart位置
        const getTopStartPosition = ({ x, y }: PosiType) => {
            const getMargin = setTopMargin({ x, y }, (triggerAttribute.value.width / 2) - 5)
            const arrowStyleObj = getMargin.arrow
            const popoverPositionObj = {
                top: getMargin.popover.top,
                left: x + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        // 设置topEnd位置
        const getTopEndPosition = ({ x, y }: PosiType) => {
            const getMargin = setTopRightMargin({ x, y }, (triggerAttribute.value.width / 2) - 5)
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: getMargin.popover.top,
                right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        // 设置bottom居中位置
        const getBottomPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const arrowStyleObj = {
                transform: `translate(${contentAttribute.value.width / 2 - 5}px, 5px) rotate(45deg)`
            }
            const popoverPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                left: x + (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getBottomStartPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setBottomMargin({ x, y }, triggerAttribute.value.width / 2 - 10)
            const arrowStyleObj = getMargin.arrow
            const popoverPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                left: x + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getBottomEndPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setBottomRightMargin({ x, y }, triggerAttribute.value.width / 2 - 10)
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        // left
        const getLeftPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const arrowStyleObj = { transform: `translate(-5px, ${contentAttribute.value.height / 2 - 5}px) rotate(45deg)` }
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                // top: y + triggerAttribute.value.height + 'px',
                // top: y - 15 + 'px',
                top: y - (contentAttribute.value.height / 2 - triggerAttribute.value.height / 2) - 10 + 'px',
                left: x - contentAttribute.value.width - 10 + 'px'
                // right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getLeftStartPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            // const getMargin = setLeftMargin({ x, y }, '20%')
            const getMargin = setLeftMargin({ x, y }, (triggerAttribute.value.height / 2) - 5)

            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y - 10 + 'px',
                left: x - contentAttribute.value.width - 10 + 'px'
                // top: y + triggerAttribute.value.height + 'px',
                // right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getLeftEndPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setLeftBottomMargin({ x, y }, (triggerAttribute.value.height / 2) - 5)
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y - (contentAttribute.value.height) + triggerAttribute.value.height - 10 + 'px',
                left: x - contentAttribute.value.width - 10 + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getRightPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setBottomMargin({ x, y }, '80%')
            const arrowStyleObj = { transform: `translate(5px, ${contentAttribute.value.height / 2 - 5}px) rotate(45deg)` }
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y - (contentAttribute.value.height / 2 - triggerAttribute.value.height / 2) - 10 + 'px',
                // right: ViewArea.width - (x + triggerAttribute.value.width) + 'px' contentAttribute
                right: ViewArea.width - x - triggerAttribute.value.width - contentAttribute.value.width - 10 + 'px'

            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getRightStartPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setRightBottomMargin({ x, y }, (triggerAttribute.value.height / 2) - 5)
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y - 10 + 'px',
                right: ViewArea.width - x - triggerAttribute.value.width - contentAttribute.value.width - 10 + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        const getRightEndPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setRightTopMargin({ x, y }, (triggerAttribute.value.height / 2) - 5)
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const popoverPositionObj = {
                top: y - (contentAttribute.value.height) + triggerAttribute.value.height - 10 + 'px',
                right: ViewArea.width - x - triggerAttribute.value.width - contentAttribute.value.width - 10 + 'px'
            }
            setPosition(arrowStyleObj, popoverPositionObj)
        }
        // 设置弹出框样式
        const setPosition = (arrowStyleObj: any, popoverPositionObj: any) => {
            arrowStyle.value = arrowStyleObj
            popoverPosition.value = popoverPositionObj
        }
        // 当滚动事件触发后移除元素
        function onScrollEvent() {
            closePopover()
            unbindScrollEvent()
        }
        // 获取绑定元素的父级元素的滚动事件
        function bindScrollEvent(e: HTMLElement) {
            if (scrollNode.value.length) return
            let node = e
            while (node.parentElement) {
                node = node.parentElement
                node.addEventListener('scroll', onScrollEvent)
                scrollNode.value.push(node)
            }
        }
        function unbindScrollEvent() {
            for (const node of scrollNode.value) {
                node.removeEventListener('scroll', onScrollEvent)
            }
            scrollNode.value = []
        }
        const update = () => {
            const content = wrapperRef.value
            const display = content?.style.display
            content.style.display = 'block'
            let width = 0
            let height = 0
            if (props.isAlignment && !props.width) {
                width =
                    content?.offsetWidth > triggerAttribute.value.width
                        ? content?.offsetWidth
                        : triggerAttribute.value.width < 92
                            ? 92
                            : triggerAttribute.value.width
                height = content?.offsetHeight
                contentAttribute.value = { width, height }
            } else {
                width = props.width?.split('px')[0] || content?.offsetWidth
                height = content?.offsetHeight
                contentAttribute.value = { width, height }
            }
            content.style.display = display
            if (props.isAlignment && !props.width) {
                style.value['min-width'] = triggerAttribute.value.width + 'px'
            }
            if (props.width) {
                style.value.width = props.width
            } else {
                style.value.width = ''
            }
            getPopoverPosition()
            bindScrollEvent(trigger.value)
            document.addEventListener('scroll', closePopover)
        }
        const onMouseleave = (e: MouseEvent) => {
            if (props.trigger === 'hover') {
                isRemoveElement.value = true
                handleMouseLeave(e)
            }
        }
        // 取消按钮
        const onClickCancel = (e: event) => {
            emit('cancelEvent', e)
        }
        // 确定按钮
        const onClickConfirm = (e: event) => {
            emit('confirmEvent', e)
        }
        // 删除按钮
        const onClickDelete = (e: event) => {
            emit('deleteEvent', e)
        }
        const getArrowPx = () => {
            return props.showArrow ? props.spaceArrow : 3
        }
        const cssVars: ComputedRef<any> = computed(() => {
            const display = popoverShow.value ? 'block' : 'none'
            return {
                display,
                position: 'fixed',
                'min-width': props.isNotification ? '316px' : '',
                'z-index': zIndex.value,
                '--m-padding': props.padding,
                '--m-space-arrow': getArrowPx() + 'px',
                '--m-radius': props.radius,
                '--m-popover-max-width': (props.isAlignment ? 320 : 420) + 'px',
                ...style.value,
                ...popoverPosition.value
            }
        })
        watch(
            () => props.visible,
            () => {
                handleClick()
            }
        )
        return {
            TriggerRef,
            cssVars,
            popoverShow,
            wrapperRef,
            handleMouseLeave,
            onMouseleave,
            isRemoveElement,
            markerID,
            contentAttribute,
            triggerAttribute,
            arrowStyle,
            style,
            closePopover,
            showPopover,
            popoverPosition,
            placementValue,
            onClickCancel,
            onClickConfirm,
            onClickDelete
        }
    },
    render() {
        let arrowClass = ''
        if (['top', 'top-start', 'top-end'].includes(this.placementValue)) {
            arrowClass = 'm-popover-arrow-wrapper-bottom'
        } else if (['right', 'right-start', 'right-end'].includes(this.placementValue)) {
            arrowClass = 'm-popover-arrow-wrapper-left'
        } else if (['bottom', 'bottom-start', 'bottom-end'].includes(this.placementValue)) {
            arrowClass = 'm-popover-arrow-wrapper-top'
        } else if (['left', 'left-start', 'left-end'].includes(this.placementValue)) {
            arrowClass = 'm-popover-arrow-wrapper-right'
        }
        const showWrapper = () => {
            return (
                <Teleport to="body">
                    <Transition name="zoom-in-top">
                        <div
                            class="m-popover m-popover-wrapper"
                            ref="wrapperRef"
                            data-id={this.markerID}
                            id={this.markerID}
                            style={this.cssVars as CSSProperties}
                            onMouseenter={() => {
                                this.isRemoveElement = false
                            }}
                            onMouseleave={this.onMouseleave}
                            data-popper-placement={this.placementValue}
                        >
                            <div class="m-popover-wrapper-content" data-id={this.markerID}>
                                {this.title ? <div className='m-popover-title' >{this.title}</div> : null}
                                <div className='m-popover-isNotification' v-show={this.isNotification}> {iconRenderMap[this.iconType]()} <span> {this.notificationText}</span></div>
                                {resolveWrappedSlot(this.$slots.content, children => children) || this.$props.content}
                                <div className='m-popover-info' v-show={this.isCancel || this.isConfirm || this.isDelete}>
                                    {this.isCancel ? <m-button type="default" style='margin-left:12px' size="small" onClick={this.onClickCancel}>取消</m-button> : null}
                                    {this.isConfirm ? <m-button type="primary" style='margin-left:12px' size="small" onClick={this.onClickConfirm}>{this.confirmText || '确定'}</m-button> : null}
                                    {this.isDelete ? <m-button type="danger" style='margin-left:12px' size="small" onClick={this.onClickDelete}>删除</m-button> : null}
                                </div>
                            </div>
                            {this.showArrow ? (
                                <div
                                    class={arrowClass}
                                    style={{ width: this.contentAttribute.width + 'px' }}
                                    data-id={this.markerID}
                                >
                                    <div class="m-popover-arrow" style={this.arrowStyle as CSSProperties}></div>
                                </div>
                            ) : null}
                        </div>
                    </Transition>
                </Teleport >
            )
        }
        return (
            <>
                {this.popoverShow ? showWrapper() : null}
                <Fragment ref="TriggerRef">{resolveWrappedSlot(this.$slots.trigger, children => children)}</Fragment>
            </>
        )
    }
})

export default Popover;