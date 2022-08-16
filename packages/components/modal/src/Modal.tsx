/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { defineComponent, h, ref, computed, onMounted, nextTick } from 'vue';
import { ModalType } from "./ModalProps"
import { templateRef, useEventListener } from '@vueuse/core';
import InfoIcon from "./icon/InfoIcon";
import { IconMeriComponentDialogWarning, IconMeriComponentDialogDelete } from 'meri-icon'
import ModalProps from "./ModalProps"
import CloseIcon from './icon/CloseIcon';
import ErrorIcon from './icon/ErrorIcon';
import MButton from '../../button/index'
const iconRenderMap = {
    info: () => <InfoIcon />,
    error: () => <ErrorIcon />,
}
const Modal = defineComponent({
    name: "Modal",
    props: ModalProps,
    components: { MButton },
    emits: ['close',],
    setup(props, { slots, emit }) {
        const body = document.body
        const show = ref(false)
        const isShadow = ref(false)
        const content = templateRef<HTMLElement>('content')

        let footerHeight = 0
        if (slots.footer) {
            footerHeight = 70
        }
        const limitHeight = window.innerHeight - footerHeight - 210;
        const minHeight = window.innerHeight - footerHeight - 60;
       
        onMounted(() => {
            nextTick(() => {
                if (content?.value?.clientHeight) {
                    if (content.value.clientHeight >= limitHeight) {
                        isShadow.value = true
                    }
                }

            })

        })
       
        return () => {
            const closeModal = () => {
                show.value = false
            }
            // Modal 整体样式
            const classNames = ['m-modal'];
            if (props.visible === true) {
                body.style.overflow = 'hidden'
                show.value = true
            }
            if (props.visible === false) {
                classNames.push('m-modal-opc')
                setTimeout(() => {
                    show.value = false
                    body.style.overflow = 'auto'
                }, 1000)
            }
            const typeObj = {
                info: 'info',
                error: 'info',
                default: 'default',
                full: 'full'
            }

            const modalType = () => {
                console.log('rush')
                if ((typeObj[props.type] == 'info' || typeObj[props.type] == 'error') && show.value) {
                    return <aside class='m-modal-main-type'>
                        <section class='m-modal-info-svg'>
                            {props.type == 'info' ? <IconMeriComponentDialogWarning size={24} /> : <IconMeriComponentDialogDelete size={24} />}
                        </section>
                        <div class="m-modal-title"><div class="m-title-text">{props.title}</div></div>
                        <div class='m-modal-content'>
                            <section class="m-modal-content-main-text ">
                                {props.content}
                            </section>
                        </div>
                        {/* <footer class='footer'>
                           {slots.footer?.()} 
                        </footer> */}
                       { slots.footer ? <footer class='footer'>
                           {slots.footer()} 
                        </footer>:
                        <div class='footer'>
                            <m-button  onClick={closeModal}>取消</m-button>
                            <m-button type={props.type=='error'?'danger':'primary'} onClick={closeModal} style="margin-left:20px">确定</m-button>
                        </div>}
                       
                    </aside>
                } else if ((typeObj[props.type] == 'default') && show.value) {

                    return <aside class='m-modal-main' style={{ marginLeft: -(props.width / 2) + 'px', width: props.width + 'px' }}>
                        <header>
                            <div class='m-modal-main-title'>{props.title}</div>
                            <div class='m-modal-main-svg' onClick={closeModal}><CloseIcon /></div>
                        </header>
                        <div class='m-modal-main-content' ref='content' style={{ maxHeight: limitHeight + 'px' }}>
                            {slots.content?.()}
                        </div>
                        {slots.footer ? <footer class={['m-main-handle', isShadow.value ? 'm-main-handle-shadow' : null]}>
                            {slots.footer?.()}
                        </footer> : null}
                    </aside>
                }
                else if ((typeObj[props.type] == 'full') && show.value) {
                    return <aside class='m-modal-full' >
                        <header>
                            <div class='m-modal-full-title'>{props.title}</div>
                            <div class='m-modal-full-svg' onClick={closeModal}><CloseIcon /></div>
                        </header>
                        <div class='m-modal-full-content' ref='content' style={{ minHeight: minHeight + 'px' }}>
                            {slots.content?.()}
                        </div>
                        {slots.footer ? <footer class={['m-full-handle', isShadow.value ? 'm-full-handle-shadow' : null]}>
                            {slots.footer?.()}
                        </footer> : null}
                    </aside>
                }
            }
            return (
                <div class={classNames}>
                    <div class={{ 'm-image-modal-status': show.value }}>{show.value?'ee':'33'}</div>
                    <div onClick={closeModal}>eeeerrrr</div>
                    {/* {show.value ? <div class='m-modal-bg' ></div> : null}
                    {modalType()} */}
                </div>
            )
        }
    }
})
export default Modal;