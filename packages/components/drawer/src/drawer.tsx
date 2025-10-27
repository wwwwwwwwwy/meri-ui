// @ts-nocheck
import { defineComponent, h, ref, PropType, computed, TransitionGroup, Transition, createApp, Teleport, createVNode, render, VNode, nextTick } from 'vue';
import MButton from '../../button/index';
import { IconMeriActionClose } from 'meri-icon'
import color from "../../utils/color";
import { onClickOutside, useMutationObserver } from '@vueuse/core'
import { useZIndex } from '../../utils/z-index'
import { watch } from 'vue'
import { getTeleportScopeClass } from '../../utils/teleportScope'
const DrawerProps = {
	//组件是否显示
	show: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	//宽度
	width: {
		type: Number as PropType<number>,
	},
	// 弹窗的标题
	title: {
		type: String as PropType<string>,
		default: ""
	},
	//蒙层是否显示
	shadow: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	//是否开启点击蒙层关闭
	shadowClick: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	//底部是否固定
	footFixed: {
		type: Boolean as PropType<boolean>,
		default: true
	},
	// 是否显示侧弹窗
	modelValue: {
		type: Boolean as PropType<boolean>,
		default: false
	},
	height: {
		type: String as PropType<string>
	},
	drawerClass: {
		type: String as PropType<string>
	},
	zIndex: {
		type: Number as PropType<number>
	},
	customCloseClassName: {
		type: String as PropType<string>,
		default: ''
	},
	titleOverFlow: {
		type: Boolean as PropType<boolean>,
		default: true
	}
} as const;

const Drawer = defineComponent({
	components: { MButton, IconMeriActionClose },
	name: 'Drawer',
	props: DrawerProps,
	emits: ['close', 'update:modelValue'],
	setup(props, { slots, attrs, emit }) {
		let zIndex = props.zIndex || useZIndex().nextZIndex()
		watch(
			() => props.show,
			value => {
				if (value === true) {
					console.log(props.show, value, '----')
					zIndex = props.zIndex || useZIndex().nextZIndex()
				}
			},
		)
		const onCloseDrawer: any = (event: Event) => {
			emit('update:modelValue', false)
			emit('close', event)
		}

		const clickShadow: any = (event: Event) => {
			if (!props.shadowClick) return

			emit('update:modelValue', false)
			emit('close', event)
		}
		// 获取event.path
		const helpEventPath = evt => {
			const path = (evt.composedPath && evt.composedPath()) || evt.path
			const { target } = evt

			if (path != null && path.length) {
				return path.indexOf(window) < 0 ? path.concat(window) : path
			}

			if (target === window) {
				return [window]
			}

			function getParents(node, memo) {
				memo = memo || []
				const { parentNode } = node

				if (!parentNode) {
					return memo
				}
				return getParents(parentNode, memo.concat(parentNode))
			}

			return [target].concat(getParents(target), window)
		}
		// 整个弹窗的组件
		const drawerRef = ref()


		onClickOutside(drawerRef, (el) => {
			if (!props.shadow && props.shadowClick) {
				if (props.customCloseClassName) {
					let pathArr = el.path || el.composedPath()
					if (!pathArr.length) {
						pathArr = helpEventPath(el)
					}
					if (pathArr.findIndex(item => item.className?.includes(props.customCloseClassName)) >= 0) {
						return;
					}
				}
				onCloseDrawer()
			}
		})

		// 内容对象用来计算的是否有滚动条
		const contentRef = ref()
		// 是否有滚动条
		const isScroll = ref(false)

		const initScroll = () => {
			const el = contentRef.value
			let bool = false
			if (el) {
				const { scrollHeight, clientHeight } = el
				console.log(`scrollHeight:${scrollHeight}, clientHeight:${clientHeight}`)
				bool = scrollHeight > clientHeight
			} else {
				console.error('el is null')
			}
			isScroll.value = bool
		}

		nextTick(() => {
			console.log(drawerRef.value)
			initScroll()
		})

		useMutationObserver(
			contentRef,
			mutations => {
				// 初始胡滚动条
				initScroll()
			},
			{
				childList: true, // 子节点的变动（新增、删除或者更改）
				attributes: true, // 属性的变动
				characterData: true, // 节点内容或节点文本的变动
				subtree: true // 是否将观察器应用于该节点的所有后代节点
			}
		)

		return () => {
			const classList = []
			if (isScroll.value) {
				classList.push('shadow')
			} else {
				classList.push('line')
			}

			const titleClassList = ['m-drawer-container-header-title']

			if (!props.titleOverFlow) {
				titleClassList.push('title-warp');
			}

			console.log(props.footFixed)
			return (
				<Teleport to="body">
					<div class={getTeleportScopeClass.value}>
						<Transition name="m-drawer">
							{props.show || props.modelValue ? (
								<div
									class={['m-drawer', props.drawerClass]}
									style={[{ 'z-index': zIndex }]}
								>
									{/* 遮罩层 */}
									{props.shadow ? (
										<div
											className="m-drawer-mask"
											onClick={clickShadow}
											style={{ height: props.height ? props.height : '100%' }}
										></div>
									) : (
										''
									)}
									<div
										class="m-drawer-container"
										ref={drawerRef}
										style={{
											width: props.width ? props.width : 'auto',
											height: props.height ? props.height : '100%'
										}}
									>
										{/* 头部 */}
										<div className="m-drawer-container-header">
											<span class={titleClassList}>
												{slots.title ? slots.title() : props.title}
											</span>
											<span className="m-drawer-container-header-icon" onclick={onCloseDrawer}>
												{/* color={color.gray[500]} */}
												{slots.icon ? slots.icon() : <IconMeriActionClose size={20} />}
											</span>
										</div>
										{/* 内容部分 */}
										<div
											ref={contentRef}
											class={['m-drawer-container-content', props.footFixed ? 'draw_fixed' : '']}
										>
											{slots.content ? slots.content() : null}

											{!props.footFixed ? (
												<div class={['m-drawer-container-footer-follow']}>
													{slots.handle ? slots.handle() : null}
												</div>
											) : null}
										</div>
										{slots.handle && props.footFixed ? (
											<div class={['m-drawer-container-footer', classList]}>
												{slots.handle ? slots.handle() : null}
											</div>
										) : null}
									</div>
								</div>
							) : (
								''
							)}
						</Transition>
					</div>
				</Teleport>
			)
		}
	}
})

interface DrawerProps {
	closeDrawer: any
}

class DrawerClass implements DrawerProps {
	closeDrawer() {

	}
}

export default Drawer;
