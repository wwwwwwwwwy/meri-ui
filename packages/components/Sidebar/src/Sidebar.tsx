/*
 * @Author: liutian
 * @Date: 2022-06-22 17:00
 * @LastEditors: liutian
 * @LastEditTime: 2022-06-22 17:00
 * @Description: 侧边栏
 */

import { defineComponent, h, ref, PropType, onMounted, watch, CSSProperties, onUnmounted } from 'vue'
import { SidebarProps } from './SidebarProps'
import 'meri-icon/lib/style.css'
import _ from 'lodash'
import SlideIconLeft from './icon/left'
import SlideIconRight from './icon/right'

const Sidebar = defineComponent({
	name: 'Sidebar',
	props: SidebarProps,
	emits: ['change', 'update:show', 'update:width'],
	setup(props, { slots, emit }) {
		/**
		 * @returns 当前组件的状态
		 */
		const getValue = () => {
			return {
				width: props.width,
				show: props.show
			}
		}

		const mouseOnSider = ref(false);

		const onSiderMouseleave = () => {
			mouseOnSider.value = false;
		}

		const onSiderMouseenter = () => {

			mouseOnSider.value = true;
		}

		/**
		 * 同步状态的事件
		 */
		const synchronization = () => {
			emit('change', getValue())
		}

		/**
		 *  当前是否是拖动的状态
		 */
		const draging = ref(false)

		/**
		 * 当前是否hover 在拖动的组件上
		 */
		const hover = ref(false)

		/**
		 * 拖动的线
		 */
		const dom_ref_line = ref()

		/**
		 * 展开收起的按钮
		 */
		const dom_ref_btn = ref()

		const lineMouseLeave = (e: MouseEvent) => {
			draging.value = true
		}

		/**
		 * 鼠标按压
		 * @param e 鼠标事件
		 */
		const mousedonw = (e: MouseEvent) => {
			/**
			 * 如果当前鼠标按压的是拖动的线修改拖动得状态
			 */
			if (
				e.target &&
				dom_ref_line.value &&
				dom_ref_line.value.contains &&
				dom_ref_line.value.contains(e.target)
			) {
				draging.value = true
				document.addEventListener('mousemove', mousemove, false)
				// dom_ref_line.value.addEventListener('mouseleave', lineMouseLeave, false)
			}
		}

		/**
		 * 鼠标抬起
		 * @param e 鼠标事件
		 */
		const mouseup = () => {
			// draging.value = false
			document.removeEventListener('mousemove', mousemove, false)
			// dom_ref_line.value.removeEventListener('mouseleave', lineMouseLeave, false)
			draging.value = false
		}

		/**
		 * 鼠标拖动
		 * @param e 鼠标事件
		 */
		const mousemove = (e: MouseEvent) => {
			if (e.movementX && draging.value) {
				let num = +props.width + e.movementX

				if (num < props.minwidth) {
					num = props.minwidth

					// draging.value = false
				}

				if (num > props.maxwidth) {
					num = props.maxwidth
					// draging.value = false
				}

				emit('update:width', num)

				synchronization()
			}
		}

		const documentMouseMove = (e: MouseEvent) => {
			if (e.target) {
				if (dom_ref_line.value && dom_ref_line.value.contains(e.target)) {
					hover.value = true
				} else if (dom_ref_btn.value && dom_ref_btn.value.contains(e.target)) {
					hover.value = true
				} else {
					hover.value = false
				}
			}
		}

		onMounted(() => {
			document.addEventListener('mousedown', mousedonw, false)
			document.addEventListener('mouseup', mouseup, false)
			// document.addEventListener('mousemove', documentMouseMove)
		})

		onUnmounted(() => {
			document.removeEventListener('mousedown', mousedonw, false)
			document.removeEventListener('mouseup', mouseup, false)
			// document.removeEventListener('mousemove', documentMouseMove)
		})

		const toggle = () => {
			synchronization()
			emit('update:show', !props.show)
		}

		return () => {
			const meriSidebarStyle: CSSProperties = {
				width: `${props.show ? +props.width : 12}px`
			}

			/**
			 * 可以被拖动的线
			 */
			const line = (
				<div
					ref={dom_ref_line}
					class={[
						'meri-sidebar-line',
						!props.show || !props.changeSize ? 'meri-sidebar-hidden' : '',
						draging.value ? 'meri-sidebar-line-hover' : ''
					]}
				>
					<div class="meri-sidebar-line-icon"></div>
				</div>
			)

			/**
			 * 展开收起的按钮
			 */
			const btn = () => {
				return (
					<div
						ref={dom_ref_btn}
						class={['meri-sidebar-toggle', !props.show ? 'meri-sidebar-rotate' : '']}
						onClick={toggle}
					>
						{props.show ? <SlideIconLeft /> : <SlideIconRight />}
					</div>
				)
			}

			const showToggleIcon = props.resident || hover.value || mouseOnSider.value || !props.show

			const close = () => {
				return slots.close ? slots.close() : <div class="meri-sidebar-close"></div>
			}

			return (
				<div
					class={['meri-sidebar', draging.value ? '' : 'meri-sidebar-transition', ...props.classList]}
					style={meriSidebarStyle}
					onMouseleave={onSiderMouseleave} onMouseenter={onSiderMouseenter}
				>
					{line}
					{showToggleIcon ? btn() : null}
					<div class="meri-sidebar-content">
						<div class={['meri-sidebar-content-container', props.show ? 'meri-sidebar-content-container-show' : 'meri-sidebar-content-container-hide']}>
							{slots.default && slots.default()}
						</div>
						{!props.show ? close() : null}
					</div>
				</div>
			)
		}
	}
})
export default Sidebar
