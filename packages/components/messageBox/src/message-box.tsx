import { computed, defineComponent, isVNode, reactive, ref, Teleport, toRefs, watch, h, Transition } from 'vue'
import { FixedOverlay } from '../../overlay'
import { useZIndex } from '../../utils/z-index'
import { Action, messageBoxProps } from './message-box-type'
import { IconMeriComponentClose, IconMeriComponentDialogWarning, IconMeriComponentDialogDelete } from 'meri-icon'
import MButton from '../../button'
import { vEllipsis } from '../../utils/ellipsis'
import { getTeleportScopeClass } from '../../utils/teleportScope'
export default defineComponent({
	name: 'MessageBox',
	props: messageBoxProps,
	directives: {
		ellipsis: vEllipsis
	},
	setup(props, { slots, emit, attrs, expose }) {
		const state = reactive({
			visible: false,
			type: 'confirm',
			loading: false
		})
		const { visible } = toRefs(state)
		const { nextZIndex } = useZIndex()
		const zIndex = ref<number>(nextZIndex())
		// 设置显示隐藏
		const setVisible = (isVisible: boolean) => {
			visible.value = isVisible
		}
		expose({ setVisible, state })
		const onClick = (e: MouseEvent) => {
			e.stopPropagation()
		}
		// 点击确定按钮
		const confirmButtonClick = () => {
			state.type = 'confirm'
			if (props.beforeClose) {
				if (props.hasLoading) {
					state.loading = true
				}
				props.beforeClose?.(state.type, { state, setVisible }, () => {
					setVisible(false)
				})
			} else {
				setVisible(false)
			}
		}
		// 点击取消按钮
		const cancelButtonClick = (type: Action) => {
			state.type = type
			if (props.beforeClose) {
				props.beforeClose?.(state.type, { state, setVisible }, () => {
					setVisible(false)
				})
			} else {
				setVisible(false)
			}
		}
		const isVNodeComputed = computed(() => {
			return isVNode(props.message)
		})
		const closeTsx = () => {
			return props.showClose && props.field == 'confirm' ? (
				<div class="m-messagebox__close" onClick={() => cancelButtonClick('close')}>
					<IconMeriComponentClose size={18}></IconMeriComponentClose>
				</div>
			) : null
		}
		const iconDefaultTsx = () => {
			return props.type === 'primary' ? (
				<IconMeriComponentDialogWarning size={24}></IconMeriComponentDialogWarning>
			) : (
				<IconMeriComponentDialogDelete size={24}></IconMeriComponentDialogDelete>
			)
		}
		const iconTsx = () => {
			return props.type !== 'default' && <div class="m-messagebox__icon">{props.icon || iconDefaultTsx()}</div>
		}
		const footerTsx = () => {
			return (
				<div class="m-messagebox__footer">
					{props.showCancelButton && props.field === 'confirm' ? (
						<MButton
							{...({ size: props.size, class: props.cancelButtonClass } as any)}
							onClick={() => cancelButtonClick('cancel')}
						>
							{props.cancelButtonText}
						</MButton>
					) : null}
					{props.showConfirmButton && (
						<MButton
							{...({
								size: props.size,
								type: props.type,
								class: props.confirmButtonClass,
								disabled: state.loading,
								loading: state.loading
							} as any)}
							onClick={confirmButtonClick}
						>
							{props.confirmButtonText}
						</MButton>
					)}
				</div>
			)
		}
		const textTsx = () => {
			return props.useHtmlString ? (
				<div class="m-messagebox__main-text" v-ellipsis innerHTML={props.message}></div>
			) : (
				<div class="m-messagebox__main-text" v-ellipsis>
					{props.message}
				</div>
			)
		}
		const isVNodeTextTsx = () => {
			return isVNodeComputed.value ? (
				<div class="m-messagebox__main-text" v-ellipsis>
					{props.message}
				</div>
			) : (
				textTsx()
			)
		}
		watch(visible, () => {
			if (visible.value) {
				zIndex.value = props.zIndex || nextZIndex()
			}
		})
		const FixedOverlayProps = {
			closeOnClickOverlay: false,
			lockScroll: props.lockScroll,
			onClick: () => clickFixedOverlay()
		}
		const clickFixedOverlay = () => {
			if (props.closeOnClickModal && props.field === 'confirm') {
				cancelButtonClick('modal')
			}
		}
		return () => (
			<Teleport to="body">
				<div class={getTeleportScopeClass.value}>
					<FixedOverlay
						v-model={visible.value}
						style={{ 'z-index': zIndex.value }}
						transitionName={props.transitionName}
						{...FixedOverlayProps}
					>
						<div
							onClick={onClick}
							class={'m-messagebox ' + (props.customClass || '')}
							style={props.customStyle}
						>
							{closeTsx()}
							<div class="m-messagebox__content">
								{iconTsx()}
								<div class="m-messagebox__main">
									{props.title &&
										(props.titleHidden ? (
											<div class="m-messagebox__main-title m-ellipsis" v-ellipsis>
												{props.title}
											</div>
										) : (
											<div class="m-messagebox__main-title">{props.title}</div>
										))}
									{isVNodeTextTsx()}
								</div>
							</div>
							{footerTsx()}
						</div>
					</FixedOverlay>
				</div>
			</Teleport>
		)
	}
})
