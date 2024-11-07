/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2024-03-13 17:25:03
 * @Description: 横幅组件
 */
import {
    defineComponent,
    computed,
    onMounted,
    h,
    ref,
    Transition,
    onUnmounted,
    nextTick,
    toRefs,
    Teleport,
    CSSProperties,
    watch,
    Fragment
} from 'vue'
import { IconMeriComponentDialogWarning, IconMeriComponentDialogDelete, IconMeriActionClose } from 'meri-icon'
import ModalProps from './ModalProps'
import { useZIndex } from '../../utils/z-index'
import { useMutationObserver } from '@vueuse/core'
import { lockScroll } from '../../overlay/src/fixed-overlay/lock-scroll'

const Modal = defineComponent({
    name: 'Modal',
    props: ModalProps,
    emits: ['close', 'update:visible', 'cancel', 'submit'],
    setup(props, { slots, emit }) {
        let lockScrollCb: () => void
        const removeBodyAdditions = () => {
            lockScrollCb?.()
        }
        watch(
            () => props.visible,
            val => {
                if (val) {
                    props.lockScroll && (lockScrollCb = lockScroll() as any)
                } else {
                    removeBodyAdditions()
                }
            }
        )
        
        onUnmounted(removeBodyAdditions)
		// const zIndex = ref(props.zIndex || useZIndex().nextZIndex())
		const { visible, type, autoClose } = toRefs(props)
        
        onMounted(() => {
            window.addEventListener('resize', updateBodyHeight)
            updateBodyHeight()
            nextTick(() => {
                if (props.escable) {
                    document.addEventListener('keydown', e => {
                        if (e.code == 'Escape') {
                            emit('update:visible', false)
                        }
                    })
                }
            })
        })

        onUnmounted(() => {
            window.removeEventListener('resize', updateBodyHeight)
        })

        // 关闭弹窗
        const close_modal = () => {
            // 如果自动关闭弹窗则直接修改对应得值
            if (autoClose.value) emit('update:visible', false)
        }

        // 提交确定回调
        const submit = (e: Event) => {
            emit('submit', e)
            close_modal()
        }

        // 取消弹窗回调
        const cancel = (e: Event) => {
            emit('cancel', e)
            close_modal()
        }

        // 关闭图标点击的回调
        const close = (e: Event) => {
            emit('close', e)
            close_modal()
        }

        // 内容对象用来计算的是否有滚动条
        const contentRef = ref()
        // 是否有滚动条
        const isScroll = ref(false)
        const initScroll = () => {
            const el = contentRef.value
            let bool = false
            if (el) {
                const { scrollHeight, clientHeight } = el
                bool = scrollHeight > clientHeight
            } else {
                // console.error("el is null")
            }
            isScroll.value = bool
        }

        useMutationObserver(
            contentRef,
            mutations => {
                // 初始胡滚动条
                initScroll()
            },
            {
                childList: true, // 子节点的变动（新增、删除或者更改）
                attributes: false, // 属性的变动
                characterData: true, // 节点内容或节点文本的变动
                subtree: true // 是否将观察器应用于该节点的所有后代节点
            }
        )

        nextTick(() => {
            initScroll()
        })

        const topYRef = computed(() => {
            let unit = ''
            if (parseInt(props.topY) === NaN) return
            if (parseInt(props.topY) && typeof props.topY === 'string') {
                if (props.topY.endsWith('%')) {
                    unit = '%'
                } else {
                    unit = 'px'
                }
            } else {
                if (props.topY.toString().endsWith('%')) {
                    unit = '%'
                } else {
                    unit = 'px'
                }
            }
            return {
                topY: parseInt(props.topY),
                unit: unit
            }
        })

        const headerContent = ref(null)
        const footerContent = ref(null)
        const offsetHeight = ref(0)
        const updateBodyHeight = () => {
            offsetHeight.value = document.body.offsetHeight
        }

        const defaultHeightRef = computed(() => {
            const headerHeight = headerContent.value?.offsetHeight ?? 0
            const footerHeight = footerContent.value?.offsetHeight ?? 0
            let topYHeight, defaultHeight
            if (parseInt(props.topY)) {
                topYHeight =
                    topYRef.value.unit === '%'
                        ? (topYRef.value.topY / 100) * offsetHeight?.value * 2
                        : topYRef.value.topY * 2
            } else {
                if (props.alignCenter) {
                    topYHeight = (10 / 100) * offsetHeight.value * 2
                } else {
                    topYHeight = (12.3 / 100) * offsetHeight.value * 2
                }
            }
            if (props.height) {
                if (typeof props.height === 'string' && props.height.endsWith('%')) {
                    defaultHeight = offsetHeight.value * (parseInt(props.height.slice(0, -1)) / 100)
                } else {
                    defaultHeight = props.height
                }
            } else {
                if (parseInt(props.topY)) {
                    defaultHeight = offsetHeight?.value - (headerHeight + footerHeight + topYHeight)
                }
            }
            return `${defaultHeight}px`
        })

        const maxHeightRef = computed(() => {
            const headerHeight1 = headerContent.value?.offsetHeight ?? 0
            const footerHeight1 = footerContent.value?.offsetHeight ?? 0
            let topYHeight, maxHeight
            if (parseInt(props.topY)) {
                topYHeight =
                    topYRef.value.unit === '%'
                        ? (topYRef.value.topY / 100) * offsetHeight?.value * 2
                        : topYRef.value.topY * 2
            } else {
                if (props.alignCenter) {
                    topYHeight = (10 / 100) * offsetHeight.value * 2
                } else {
                    topYHeight = (12.3 / 100) * offsetHeight.value * 2
                }
            }

            if (props.maxHeight) {
                maxHeight = props.maxHeight
            } else {
                maxHeight = offsetHeight?.value - (headerHeight1 + footerHeight1 + topYHeight)
            }
            return `${maxHeight}px`
        })

        return () => {
            const mainHandleClassList: string[] = []
            if (isScroll.value) {
                mainHandleClassList.push('m-main-handle-shadow')
            } else {
                mainHandleClassList.push('m-main-handle-line')
            }

            // 全局弹窗
            const full = () => {
                return (
                    <Transition name="m-modalBox-fade">
                        <aside class="m-modal-full">
                            <header class="m-modal-header">
                                {/* 文字标题 */}
                                {slots.header ? (
                                    <div class="m-modal-header-title">{slots.header()}</div>
                                ) : (
                                    <div
                                        class={{
                                            'm-modal-header-title': true,
                                            'm-ellipsis': props.titleOverflow == true
                                        }}
                                        v-ellipsis={{ disabled: !props.titleOverflow }}
                                    >
                                        {props.title}
                                    </div>
                                )}
                                {/* 关闭图标 */}
                                <div class="m-modal-header-close" onClick={close}>
                                    <IconMeriActionClose size={24} />
                                </div>
                            </header>
                            {/* 内容区域 */}
                            {props.needScrollbar ? (
                                <m-scrollbar {...props.scrollbarAttrs}>
                                    <div
                                        class={['m-modal-full-content', props.contentClassName]}
                                        ref="content"
                                        style={{ minHeight: 0 + 'px' }}
                                    >
                                        {slots.content?.()}
                                        {slots.contentFooter?.()}
                                    </div>
                                </m-scrollbar>
                            ) : (
                                <div
                                    class={['m-modal-full-content', props.contentClassName]}
                                    ref="content"
                                    style={{ minHeight: 0 + 'px' }}
                                >
                                    {slots.content?.()}
                                    {slots.contentFooter?.()}
                                </div>
                            )}

                            {/* 底部操作区域 */}
                            {slots.footer ? (
                                <footer class={['m-full-handle', 'm-full-handle-shadow']}>{slots.footer?.()}</footer>
                            ) : null}
                        </aside>
                    </Transition>
                )
            }

            // 提示弹窗
            const info = (type?: 'info' | 'error') => {
                // 获取弹窗类型
                const is_error = type === 'error'

                return (
                    <aside class="m-modal-main-type m-modal-window">
                        <section class="m-modal-info-svg">
                            {is_error ? (
                                <IconMeriComponentDialogDelete size={24} />
                            ) : (
                                <IconMeriComponentDialogWarning size={24} />
                            )}
                        </section>
                        {props.title && (
                            <div class="m-modal-title">
                                <div class="m-title-text">{props.title}</div>
                            </div>
                        )}

                        <div class="m-modal-content">
                            <section class="m-modal-content-main-text">
                                {slots.content ? slots.content() : props.content}
                            </section>
                        </div>
                        {slots.footer ? (
                            <footer class="m-modal-footer">{slots.footer()}</footer>
                        ) : (
                            <div class="m-modal-footer">
                                <m-button onClick={close}>取消</m-button>
                                <m-button type={is_error ? 'danger' : 'primary'} onClick={submit}>
                                    确定
                                </m-button>
                            </div>
                        )}
                    </aside>
                )
            }
            // 表单弹窗
            const ordinary = () => {
                // 弹窗的样式
                const style: CSSProperties = {
                    // 设置弹窗宽度
                    width: props.width ? `${props.width}px` : void 0,
                    maxWidth: props?.maxWidth,
                    top: parseInt(props.topY) ? `${topYRef.value?.topY}${topYRef.value?.unit}` : void 0,
                    transform: props.alignCenter && parseInt(props.topY) ? 'translateX(-50%)' : void 0
                }

                if (props.footer) {
                    initScroll()
                }

                // 渲染头部信息
                const genarate_header = () => {
                    // 是否有头部信息
                    const has_header = slots.header || props.closeable || props.title
                    // 如果头部无标题 无关闭按钮 无插槽则直接不显示头部
                    if (!has_header) return null

                    // 如果有插槽则渲染插槽

                    return (
                        <header>
                            {/* 标题信息 */}
                            {slots.header ? (
                                <div class="m-modal-main-title" ref={headerContent}>
                                    {slots.header()}
                                </div>
                            ) : (
                                <div
                                    class={{ 'm-modal-main-title': true, 'm-ellipsis': props.titleOverflow == true }}
                                    v-ellipsis={{ disabled: !props.titleOverflow }}
                                    ref={headerContent}
                                >
                                    {props.title}
                                </div>
                            )}

                            {/* 关闭按钮信息 */}
                            {props.closeable ? (
                                <div class="m-modal-main-svg" onClick={close}>
                                    <IconMeriActionClose size={24} />
                                </div>
                            ) : null}
                        </header>
                    )
                }

                // 渲染操作区域
                const genarate_footer = () => {
                    if (slots.footer) {
                        return (
                            <div class={['m-main-handle', mainHandleClassList]} ref={footerContent}>
                                {slots.footer?.()}
                            </div>
                        )
                    }

                    // 判断是否需要隐藏底部
                    if (props.footer) {
                        return (
                            <div class={['m-main-handle', mainHandleClassList]} ref={footerContent}>
                                <m-button onClick={cancel}>取消</m-button>
                                <m-button type={props.type == 'error' ? 'danger' : 'primary'} onClick={submit}>
                                    确定
                                </m-button>
                            </div>
                        )
                    }

                    return null
                }
                return (
                    <aside
                        class={['m-modal-main', 'm-modal-window', props.alignCenter && 'm-modal-main-align-center']}
                        style={style}
                        ref="modal"
                    >
                        {/* 头部信息 */}
                        {genarate_header()}
                        {/* 内容信息 */}
                        {props.needScrollbar ? (
                            <m-scrollbar {...props.scrollbarAttrs}>
                                <div
                                    class={[
                                        'm-modal-main-content',
                                        !props.alignCenter && 'm-modal-main-content-max',
                                        props.contentClassName
                                    ]}
                                    ref={contentRef}
                                    style={{ height: defaultHeightRef?.value, maxHeight: maxHeightRef?.value }}
                                >
                                    {slots.content?.()}
                                </div>
                            </m-scrollbar>
                        ) : (
                            <div
                                class={[
                                    'm-modal-main-content',
                                    props.alignCenter && 'm-modal-main-content-max',
                                    props.contentClassName
                                ]}
                                ref={contentRef}
                                style={{ height: defaultHeightRef?.value, maxHeight: maxHeightRef?.value }}
                            >
                                {slots.content?.()}
                            </div>
                        )}

                        {/* 渲染底部操作区域 */}
                        {genarate_footer()}
                    </aside>
                )
            }

            // 背景蒙层
            const bg = (children: () => JSX.Element) => {
                const bg_style: CSSProperties = {
                    zIndex: useZIndex().nextZIndex() //  获取index
                }

                return (
                    <>
                        {/* 渲染背景蒙层 */}
                        <div class={['m-modal-bg', props.modalClassName]} style={bg_style}>
                            <Transition name="m-model-window-show">{children()}</Transition>
                        </div>
                    </>
                )
            }

            const create_modal = () => {
                // 全局弹窗
                if (type.value === 'full') {
                    return full()
                } else if (type.value === 'info' || type.value === 'error') {
                    return info(type.value)
                }

                return ordinary()
            }

            return (
                <div class="m-modal">
                    <Teleport to={props.appendTo}>
                        <Transition name="m-model-bg-show">
                            {visible.value ? bg(() => create_modal()) : null}
                        </Transition>
                    </Teleport>
                </div>
            )
        }
    }
})
export default Modal
