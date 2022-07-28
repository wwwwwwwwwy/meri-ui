/*
 * @Author: guoxiaohuan
 * @Date: 2022-07-25 09:35:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-28 09:37:57
 * @Description: 
 */
import { useEventListener } from '@vueuse/core'
import { debounce, isString, uniqueId } from 'lodash'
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
import { tipsProps } from './TipsProps'
import { placementBottom, placementBottomEnd, placementBottomStart, placementTop } from './tools'
import { PopPositionType, PositionEnum, PositionType, PosiType } from './type'
import * as components from "meri-icon";
const Tips = defineComponent({
    name: "Tips",
    props: tipsProps,
    emits: ['update:visible', 'show', 'close'],
    setup(props, { slots, emit }) {
        // 插槽元素
        const TriggerRef = ref<any>()
        // Tips元素
        const tipsRef = ref<any>()
        const tipsShow = ref<boolean>(false)
        const isRemoveElement = ref<boolean>(true)
        const markerID = ref<string>(uniqueId('tipsID_'))
        const trigger = ref<any>(null)
        const contentAttribute = ref<{ width: number; height: number }>({
            width: 0,
            height: 0
        })
        const triggerAttribute = ref<{ width: number; height: number }>({
            width: 0,
            height: 0
        })
        const tipsPosition = ref<PopPositionType>({})
        const style = ref<any>({})
        const arrowStyle = ref<any>({})
        const scrollNode = ref<HTMLElement[]>([])
        const placementValue = ref<PositionType>(props.placement)
        const zIndex = ref<number>(props.zIndex || useZIndex().nextZIndex())

        const gettipsShow = (): boolean => {
            return tipsShow.value
        }
        slots.trigger?.()?.[0]

        onMounted(() => {
            console.log('执行了')
            trigger.value = TriggerRef.value?.nextElementSibling
            console.log('trigger.value', trigger.value)
            // 获取trigger插槽元素的宽度
            triggerAttribute.value.width = trigger.value?.offsetWidth
            triggerAttribute.value.height = trigger.value?.offsetHeight
            console.log(triggerAttribute.value.width)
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
        function showtips() {
            if (props.beforeShow) {
                tipsShow.value = props.beforeShow()
            } else {
                tipsShow.value = true
            }
            if (tipsShow.value) {
                emit('show', tipsPosition.value)
            }
            zIndex.value = useZIndex().nextZIndex()
            nextTick(() => {
                update()
            })
        }
        // 关闭弹框
        function closetips() {
            if (props.beforeClose) {
                tipsShow.value = !props.beforeClose()
            } else {
                tipsShow.value = false
            }
            if (!tipsShow.value) {
                emit('close')
            }
            selfElement.value = null
            BodyElement.value?.removeEventListener('click', bodyClick)
            document.removeEventListener('scroll', closetips)
        }
        function handleMouseEnter(e: MouseEvent) {
            if (!gettipsShow()) {
                showtips()
            }
        }
        function handleMouseLeave(e: MouseEvent) {
            if (gettipsShow() && isRemoveElement.value) {
                closetips()
            }
        }
        // 点击出现弹框的方法 ===========================================
        const selfElement = ref<any>(null)
        const BodyElement = ref<HTMLElement | null>(null)
        const bodyClick = (e: any) => {
            if (e !== selfElement.value) {
                closetips()
            }
        }
        const handleClick = (event?: MouseEvent) => {
            if (event) {
                selfElement.value = event
            }
            if (gettipsShow()) {
                closetips()
            } else {
                showtips()
            }
            if (gettipsShow()) {
                nextTick(() => {
                    BodyElement.value?.addEventListener('click', bodyClick)
                    tipsRef.value.addEventListener('click', (e: MouseEvent) => {
                        e.stopPropagation()
                    })
                })
            }
        }
        const gettipsPosition = () => {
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
                returnPlacement = placementBottomEnd(trigger.value, returnPlacement, position, contentAttribute.value)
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
                tips: {
                    top: y - (contentAttribute.value.height + getArrowPx()) + 'px'
                }
            }
        }
        const setBottomMargin = ({ x, y }: PosiType, width: number | string) => {
            style.value['margin-bottom'] = 'var(--m-space-arrow)'
            return {
                arrow: {
                    transform: ` rotate(45deg)`,
                    bottom: contentAttribute.value.height + 3 + 'px',
                    left: isString(width) ? width : width + 'px'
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
            const tipsPositionObj = {
                top: getMargin.tips.top,
                left: x + (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) + 'px'
            }
            console.log(tipsPositionObj.left)
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        // 设置topStart位置
        const getTopStartPosition = ({ x, y }: PosiType) => {
            const getMargin = setTopMargin({ x, y }, '10%')
            const arrowStyleObj = getMargin.arrow
            const tipsPositionObj = {
                top: getMargin.tips.top,
                left: x + 'px'
            }
            console.log(tipsPositionObj.left)
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        // 设置topEnd位置
        const getTopEndPosition = ({ x, y }: PosiType) => {
            const getMargin = setTopMargin({ x, y }, '80%')
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const tipsPositionObj = {
                top: getMargin.tips.top,
                right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        // 设置bottom居中位置
        const getBottomPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const arrowStyleObj = {
                transform: `translate(${contentAttribute.value.width / 2 - 5}px, -${contentAttribute.value.height + getArrowPx() - 7
                    }px) rotate(45deg)`
            }
            const tipsPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                left: x + (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) + 'px'
            }
            console.log(tipsPositionObj.left, x, triggerAttribute.value, triggerAttribute.value.width, contentAttribute.value.width, '44444444444')
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        const getBottomStartPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setBottomMargin({ x, y }, '10%')
            const arrowStyleObj = getMargin.arrow
            const tipsPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                left: x + 'px'
            }
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        const getBottomEndPosition = ({ x, y }: PosiType) => {
            style.value['margin-top'] = 'var(--m-space-arrow)'
            style.value['margin-bottom'] = '0'
            const getMargin = setBottomMargin({ x, y }, '80%')
            const arrowStyleObj = getMargin.arrow
            const ViewArea = getViewArea()
            const tipsPositionObj = {
                top: y + triggerAttribute.value.height + 'px',
                right: ViewArea.width - (x + triggerAttribute.value.width) + 'px'
            }
            setPosition(arrowStyleObj, tipsPositionObj)
        }
        // 设置弹出框样式
        const setPosition = (arrowStyleObj: any, tipsPositionObj: any) => {
            arrowStyle.value = arrowStyleObj
            tipsPosition.value = tipsPositionObj
        }
        // 当滚动事件触发后移除元素
        function onScrollEvent() {
            closetips()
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
            const content = tipsRef.value
            console.log(content)
            const display = content?.style.display
            content.style.display = 'block'
            let width = 0
            let height = 0
            if (!props.width) {
                width =
                    content?.offsetWidth > triggerAttribute.value.width
                        ? content?.offsetWidth
                        : triggerAttribute.value.width < 92
                            ? 92
                            : triggerAttribute.value.width
                height = content?.offsetHeight
                contentAttribute.value = { width, height }
            } else {
                width = props.width || content?.offsetWidth
                height = props.height || content?.offsetHeight
                contentAttribute.value = { width, height }
            }
            content.style.display = display
            if (!props.width) {
                style.value['min-width'] = triggerAttribute.value.width + 'px'
            }
            if (props.width) {
                style.value['max-width'] = props.width + 'px'
            } else {
                style.value.width = 0
            }
            console.log(style.value.width)
            gettipsPosition()
            bindScrollEvent(trigger.value)
            document.addEventListener('scroll', closetips)
        }
        const onMouseleave = (e: MouseEvent) => {
            if (props.trigger === 'hover') {
                isRemoveElement.value = true
                handleMouseLeave(e)
            }
        }
        const getArrowPx = () => {
            return props.showArrow ? props.spaceArrow : 3
        }
        const cssVars: ComputedRef<any> = computed(() => {

            return {
                display: tipsShow.value ? 'block' : 'none',
                position: 'fixed',
                'max-width': props.width ? props.width + 'px' : '420px',
                'max-height': props.height ? props.height + 'px' : '480px',
                'z-index': zIndex.value,
                ...tipsPosition.value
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
            tipsShow,
            tipsRef,
            handleMouseLeave,
            onMouseleave,
            isRemoveElement,
            markerID,
            contentAttribute,
            triggerAttribute,
            arrowStyle,
            style,
            closetips,
            showtips,
            tipsPosition,
            placementValue
        }
    },
    render() {
        const className = ['m-tips']
        if (this.effect == 'light') {
            className.push('is-light')
        } else {
            className.push('is-dark')
        }

        const showWrapper = () => {
            return (
                <Teleport to="body">
                    <Transition name="zoom-in-top">
                        <div
                            class={className}
                            ref="tipsRef"
                            data-id={this.markerID}
                            id={this.markerID}
                            style={this.cssVars as CSSProperties}
                            onMouseenter={() => {
                                this.isRemoveElement = false
                            }}
                            onMouseleave={this.onMouseleave}
                            data-popper-placement={this.placementValue}
                        >
                            {resolveWrappedSlot(this.$slots.content, children => children) || this.$props.content}
                        </div>
                    </Transition>
                </Teleport>
            )
        }
        return (
            <>
                {this.tipsShow ? showWrapper() : null}
                <Fragment Fragment ref="TriggerRef" > {resolveWrappedSlot(this.$slots.trigger, children => children)}</Fragment>
            </>
        )
    }
})

export default Tips;

