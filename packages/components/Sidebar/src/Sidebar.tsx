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
	emits: ['change'],
	setup(props, { slots, attrs, emit }) {
		/**
		 *  当前侧弹窗是否展开
		 */
		const show = ref(props.show)

		watch(
			() => props.show,
			value => {
				show.value = value
			}
		)

		/**
		 *  当前侧弹窗的宽度
		 */
		const width = ref(props.width)

		watch(
			() => props.width,
			value => {
				width.value = value
			}
		)

		/**
		 * @returns 当前组件的状态
		 */
		const getValue = () => {
			return {
				width: width.value,
				show: show.value
			}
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
				dom_ref_line.value.addEventListener('mouseleave', lineMouseLeave, false)
			}
		}

		/**
		 * 鼠标抬起
		 * @param e 鼠标事件
		 */
		const mouseup = () => {
			// draging.value = false
			document.removeEventListener('mousemove', mousemove, false)
			dom_ref_line.value.removeEventListener('mouseleave', lineMouseLeave, false)
			draging.value = false
		}

		/**
		 * 鼠标拖动
		 * @param e 鼠标事件
		 */
		const mousemove = (e: MouseEvent) => {
			if (e.movementX && draging.value) {
				let num = +width.value + e.movementX

				if (num < props.minwidth) {
					num = props.minwidth

					draging.value = false

					// mouseup()
				}

				if (num > props.maxwidth) {
					num = props.maxwidth
					draging.value = false
					// mouseup()
				}
				width.value = num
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
			document.addEventListener('mousemove', documentMouseMove)
		})

		onUnmounted(() => {
			document.removeEventListener('mousedown', mousedonw, false)
			document.removeEventListener('mouseup', mouseup, false)
			document.removeEventListener('mousemove', documentMouseMove)
		})

		const toggle = () => {
			show.value = !show.value

			synchronization()
			emit('update:show', show.value)
		}

		return () => {
			const meriSidebarStyle: CSSProperties = {
				width: `${show.value ? +width.value : 12}px`
			}

			/**
			 * 可以被拖动的线
			 */
			const line = (
				<div
					ref={dom_ref_line}
					class={[
						'meri-sidebar-line',
						!show.value || !props.changeSize ? 'meri-sidebar-hidden' : '',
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
						class={['meri-sidebar-toggle', !show.value ? 'meri-sidebar-rotate' : '']}
						onClick={toggle}
					>
						{show.value ? <SlideIconLeft /> : <SlideIconRight />}
					</div>
				)
			}

			const showToggleIcon = props.resident || hover.value || !show.value

			return (
				<div class={['meri-sidebar', draging.value ? '' : 'meri-sidebar-transition']} style={meriSidebarStyle}>
					{line}
					{showToggleIcon ? btn() : null}
					<div class="meri-sidebar-content">{show.value ? slots.default && slots.default() : null}</div>
				</div>
			)
		}
	}
})
export default Sidebar
