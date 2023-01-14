/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors:  
 * @LastEditTime: 2023-01-13 16:57:34
 * @Description: 横幅组件
 */
import { defineComponent, h, ref, Transition, onMounted, nextTick, CSSProperties } from 'vue';
import { templateRef } from '@vueuse/core';
import { IconMeriComponentDialogWarning, IconMeriComponentDialogDelete, IconMeriComponentClose } from 'meri-icon'
import ModalProps from "./ModalProps"
import { useZIndex } from '../../utils/z-index'


const Modal = defineComponent({
    name: "Modal",
    props: ModalProps,
    emits: ['close', 'update:visible', 'cancel', 'submit'],
    setup(props, { slots, emit }) {
        // 获取Body 对象（用于改变其滚动）
        const body = document.body
        // 控制弹窗是否显示
        const show = ref(false)
        // 
        const isShadow = ref(false)
        const topValue = ref('')
        const content = templateRef<HTMLElement>('content')
        const modal = templateRef<HTMLElement>('modal')
        // 设置z-index
		const zIndex = ref<Number>(props.zIndex || useZIndex().nextZIndex())
        let footerHeight = 0
        if (slots.footer) {
            footerHeight = 70
        }
        const limitHeight = window.innerHeight - 256;
        let minHeight = window.innerHeight
        if (slots.footer) {
            minHeight = window.innerHeight - 120
        }
        // const visible: any = ref<Boolean | undefined>(props.visible)
        onMounted(() => {
            nextTick(() => {

                if (props.escable) {
                    document.addEventListener('keydown', (e) => {
                        //此处填写你的业务逻辑即可
                        if (e.code == 'Escape') {
                            emit('update:visible', false)
                        }
                    });
                }

            })

        })

        const closeModal = () => {

            // 如果自动关闭弹窗则默认把值进行修改
            props.autoClose && emit('update:visible', false);

            // 关闭弹窗
            emit('close');
        }

        const cancel = () => {
            emit('cancel')

            closeModal();
        }

        const submit = () => {
            emit('submit')
            closeModal();
        }

        return () => {
     
            if (props.visible === true) {

                body.style.overflow = 'hidden'
                show.value = true
                nextTick(() => {

                    if (content?.value?.clientHeight) {
                        if (content.value.clientHeight >= limitHeight) {
                            isShadow.value = true
                        }
                    }
                    if (modal?.value?.clientHeight && props.topY) {

                        // const height=modal?.value?.clientHeight
                        if (props.topY.includes('%')) {
                            topValue.value = props.topY
                        } else {
                            topValue.value = props.topY + 'px'
                        }
                    }
                })

            }
            if (props.visible === false) {
                setTimeout(() => {
                    show.value = false
                    body.style.overflow = 'overlay'
                }, 0)
            }
            // Modal 整体样式
            const typeObj = {
                info: 'info',
                error: 'info',
                default: 'default',
                full: 'full'
            }

            const modalType = () => {

                if ((props.type == 'info' || props.type == 'error') && show.value) {
                    return <aside class='m-modal-main-type' style={{ 'z-index': zIndex.value} as CSSProperties}>
                        <section class='m-modal-info-svg'>
                            {props.type == 'info' ? <IconMeriComponentDialogWarning size={24} /> : <IconMeriComponentDialogDelete size={24} />}
                        </section>
                        {props.title && <div class="m-modal-title"><div class="m-title-text">{props.title}</div></div>}
                        <div class='m-modal-content'>
                            <section class="m-modal-content-main-text ">
                                {props.content}
                            </section>
                        </div>
                        {slots.footer ? <footer>
                            {slots.footer()}
                        </footer> :
                            <div class='m-modal-footer'>
                                <m-button onClick={cancel}>取消</m-button>
                                <m-button type={props.type == 'error' ? 'danger' : 'primary'} onClick={submit} >确定</m-button>
                            </div>}
                    </aside>
                } else if ((typeObj[props.type] == 'default') && show.value) {

                    return <aside class='m-modal-main' style={{ marginLeft: -(props.width / 2) + 'px', width: props.width + 'px', top: topValue.value || '60px', zIndex: zIndex.value }} ref='modal'>
                        {slots.header ? <header>{slots.header?.()}</header> : <header>
                            <div class='m-modal-main-title'>{props.title}</div>
                            {props.closeable ? <div class='m-modal-main-svg' onClick={cancel}><IconMeriComponentClose size={24} /></div> : null}
                        </header>}
                        <div class='m-modal-main-content' ref='content' >
                            {slots.content?.()}
                        </div>
                        {slots.footer ? <div class={['m-main-handle', isShadow.value ? 'm-main-handle-shadow' : null]} style='height:76px'>
                            {slots.footer?.()}
                        </div> : <div class='m-modal-footer'>
                            <m-button onClick={cancel}>取消</m-button>
                            <m-button type={props.type == 'error' ? 'danger' : 'primary'} onClick={submit}>确定</m-button>
                        </div>}
                    </aside>
                }
                else if ((typeObj[props.type] == 'full') && show.value) {
                    return <aside class='m-modal-full' style={{ 'z-index': zIndex.value} as CSSProperties}>
                        <header>
                            <div class='m-modal-full-title'>{props.title}</div>
                            <div class='m-modal-full-svg' onClick={cancel}><IconMeriComponentClose size={24} /></div>
                        </header>
                        <div class='m-modal-full-content' ref='content' style={{ minHeight: minHeight + 'px' }}>
                            {slots.content?.()}
                            {slots.contentFooter?.()}
                        </div>
                        {slots.footer ? <footer class={['m-full-handle', isShadow.value ? 'm-full-handle-shadow' : null]}>
                            {slots.footer?.()}
                        </footer> : null}
                    </aside>
                }
            }
            return (
                <div class="m-modal">
                    <Transition name='m-modalBox-fade'>
                        {show.value ? <div class='m-modal-bg'></div> : null}
                    </Transition>
                    <Transition name='m-modal-fade'>
                        {modalType()}
                    </Transition>
                </div>
            )
        }
    }
})
export default Modal;