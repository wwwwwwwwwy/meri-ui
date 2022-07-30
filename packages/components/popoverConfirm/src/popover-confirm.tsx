/*
 * @Description:
 * @Author: Devin
 * @Date: 2022-07-30 21:34:21
 * @LastEditTime: 2022-07-30 23:39:54
 * @LastEditors: Devin
 * @Reference:
 */
import { defineComponent, ref, toRefs, VNode } from 'vue'
import Popover from '../../popover'
import { popConfirmProps } from './popover-confirm-types'
import { usePopConfirm } from './use-popover-confirm'
import { IconMeriComponentDialogDelete, IconMeriComponentDialogWarning } from 'meri-icon'
export default defineComponent({
	name: 'Popconfirm',
	props: popConfirmProps,
	setup(props, { slots, emit, attrs }) {
		const { content, status } = toRefs(props)
		const popoverRef = ref<HTMLElement>()
		const { popConfirmClass, cancel, confirm } = usePopConfirm(props, popoverRef, emit)
		const contentVNode: () => VNode = () => {
			return (
				<div class={['m-popconfirm']}>
					<div class={['m-popconfirm__main', status.value == 'default' ? '' : 'm-popconfirm__type']}>
						{slots.main?.({ status: status.value, content: content.value }) || (
							<>
								{status.value == 'default' ? null : status.value == 'primary' ? (
									<IconMeriComponentDialogWarning size={24} />
								) : (
									<IconMeriComponentDialogDelete size={24} />
								)}
								{content.value}
							</>
						)}
					</div>
					<div class={['m-popconfirm__footer']}>
						{slots.footer?.({
							cancelButtonText: props.cancelButtonText,
							confirmButtonText: props.confirmButtonText
						}) || (
							<>
								<m-button size="small" onClick={cancel}>
									{props.cancelButtonText}
								</m-button>
								<m-button
									size="small"
									type={status.value == 'danger' ? 'danger' : 'primary'}
									onClick={confirm}
								>
									{props.confirmButtonText}
								</m-button>
							</>
						)}
					</div>
				</div>
			)
		}
		return () => (
			<Popover {...attrs} class={popConfirmClass} ref={popoverRef} trigger={props.triggter}>
				{{
					...slots,
					content: () => contentVNode()
				}}
			</Popover>
		)
	}
})
