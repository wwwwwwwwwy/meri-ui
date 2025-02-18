/*
 * @Author: Devin
 * @Date: 2022-06-16 14:41:36
 * @LastEditors: chenpeng1 chenpeng1@persagy.com
 * @LastEditTime: 2025-02-18 11:14:17
 */
import { computed, defineComponent, onBeforeUnmount, onMounted, reactive, toRefs, nextTick, ref, h } from 'vue'
import props from './props'
import lodash from 'lodash'
export default defineComponent({
	name: 'Anchor',
	props,
	setup(props, { emit }) {
		const state: any = reactive({
			active: '',
			markerID: lodash.uniqueId('marker_'),
			anchorID: lodash.uniqueId('anchor_'),
			scrollDom: null,
			anchorIDs: [],
			anchorIDoffsetTop: [],
			markerShow: false,
			fixeStyle: {},
			offsetTop: 0,
			isHashWeb: false,
			isOffset: false,
			sizeTop: props.size === 'small' ? 5 : 10,
			noScrollActive: false
		})
		const resizeObserver = ref()
		const mutationObserver = ref()
		const MAnchor = ref()

		function init() {
			state.markerShow = true
			nextTick(() => {
				state.active = props.sections[0].id || props.sections[0].label
				markerSetTop(state.active)
			})
		}
		const activeLink = (data: any, $event: MouseEvent | { target: any }) => {
			state.markerShow = true
			const herfAnchor = decodeURIComponent(location.hash)
			const id = data.id || data.label
			emit('click', data)
			scrollTo(id)
			nextTick(() => {
				const scrollDom: HTMLDivElement = state.scrollDom.scrollHeight
					? state.scrollDom
					: state.scrollDom.scrollingElement
				const canScrollHeight = scrollDom.scrollHeight - scrollDom.clientHeight
				const dom = state.scrollDom.querySelector('#' + id)

				if (!dom) return
				state.active = id
				markerSetTop(state.active)
				if (dom.offsetTop > canScrollHeight) {
					state.noScrollActive = true
				}
			})
		}
		const handlePageScroll = (e: any) => {
			if (state.noScrollActive) {
				state.noScrollActive = false
				return
			}
			e.stopPropagation()
			setFixe(props.offset && state.offsetTop <= (e.target?.scrollTop || e.target?.scrollingElement?.scrollTop))
			let currentID = getCurrentID(e)
			if (currentID) {
				if (state.active !== currentID) {
					emit(
						'changeAhchor',
						props.sections.find((item: any) => {
							return currentID === (item.id || item.label)
						})
					)
				}

				state.active = currentID
				state.markerShow = true

				nextTick(() => {
					markerSetTop(currentID)
				})
			} else {
				state.markerShow = false
			}
		}
		function markerSetTop(currentID: string) {
			let activeDomClass = `.m-anchor-item-label[anchor="#${currentID}"]`
			if (state.isHashWeb) {
				activeDomClass = `.m-anchor-item-label[hash-anchor="#${currentID}"]`
			}

			const activeDom: HTMLElement = MAnchor.value.querySelector(activeDomClass)
			const activeDomBoxClass = `${activeDomClass} .m-anchor-item-label-span`
			const activeDomBox: HTMLElement = MAnchor.value.querySelector(activeDomBoxClass)
			if (props.showRail) {
				const marker: HTMLElement = MAnchor.value.querySelector(`#${state.markerID}.m-anchor-marker`)
				marker.style.height = activeDomBox.offsetHeight + 'px'
				marker.style.top = activeDom.offsetTop + activeDom.offsetHeight / 2 - marker.offsetHeight / 2 + 'px'
			}
		}
		function getElementTop(parent: Element, sub: Element) {
			let parentClientTop = 0
			let subClientTop = 0
			if (parent.getBoundingClientRect) {
				parentClientTop = parent.getBoundingClientRect().top
			}
			subClientTop = sub?.getBoundingClientRect().top
			return subClientTop - parentClientTop
		}

		const getCurrentID = (e: any) => {
			// 当前表单的的scrollTop
			let scrollTop
			if (typeof e.target.scrollTop !== 'undefined') {
				scrollTop = e.target.scrollTop + props.bound
			} else {
				scrollTop = e.target.scrollingElement.scrollTop + props.bound
			}
			const length = state.anchorIDs.length
			const initialOffsetTop = state.anchorIDoffsetTop[0]
			scrollTop += initialOffsetTop
			let currentID
			// 滚动距离只要大于或等于当前节点位置加上自身高度及显示下一个
			for (let i = 0; i < length; i++) {
				const nowOffsetTop = state.anchorIDoffsetTop[i]
				const nextOffsetTop = state.anchorIDoffsetTop[i + 1]
				if (
					scrollTop === state.anchorIDs[i].c ||
					(i < length - 1 && scrollTop > nowOffsetTop && scrollTop < nextOffsetTop)
				) {
					currentID = state.anchorIDs[i].id
					break
				} else if (i === 0) {
					// 如果判断到一个节点，只要 scrollTop大于节点的offsetTop即可
					if (scrollTop < nowOffsetTop) {
						currentID = state.anchorIDs[i].id
						break
					}
				} else if (i === length - 1) {
					// 如果判断到一个节点，只要 scrollTop大于节点的offsetTop即可
					if (scrollTop > nowOffsetTop) {
						currentID = state.anchorIDs[i].id
						break
					}
				}
			}

			return currentID
		}
		const scrollTo = (id: string) => {
			const section: HTMLElement = state.scrollDom.querySelector('#' + id)
			section.scrollIntoView(props.scrollIntoViewOptions)
		}
		const setFixe = (type: any = false) => {
			if (type) {
				state.fixeStyle = { ...state.fixeStyle, ...props.position }
					; (state.fixeStyle as any).position = 'fixed'
				state.fixeStyle['z-index'] = props.zIndex
				state.isOffset = true
			} else {
				state.fixeStyle = {}
				state.isOffset = false
			}
		}
		// 增加防抖函数
		const debouncedPageScrollHandler = lodash.debounce(handlePageScroll, props.duration)
		onMounted(() => {
			state.offsetTop = MAnchor.value.offsetTop
			state.scrollDom = props.target ? document.querySelector(props.target) : document
			if (!state.scrollDom) {
				return
			}
			setDomConfig()
			state.scrollDom?.addEventListener('scroll', debouncedPageScrollHandler)
			init()
			observer()
		})
		const observer = () => {
			resizeObserver.value = new ResizeObserver(() => {
				setDomConfig()
			})
			if (state.anchorIDs.length > 0) {
				observerDom()
			} else {
				mutationObserver.value = new MutationObserver(() => {
					setDomConfig()
					observerDom()
					console.log(state.scrollDom.childNodes);
				})
				mutationObserver.value?.observe(state.scrollDom, { childList: true })
			}

		}
		const observerDom = () => {
			props.sections.forEach(item => {
				const el: any = document.querySelector('#' + (item.id || item.label))
				if (el) {
					resizeObserver.value.observe(el)
				}
			})
		}
		const setDomConfig = () => {
			state.anchorIDoffsetTop = []
			state.anchorIDs = []
			props.sections.forEach((item: any, i) => {
				const dom = state.scrollDom?.querySelector('#' + (item.id || item.label))
				if (dom) {
					state.anchorIDs.push(dom)
					state.anchorIDoffsetTop.push(getElementTop(state.scrollDom, dom))
				}
				if (item.children && item.children.length > 0) {
					item.children.forEach((val: { id: any; label: any }) => {
						const domC = state.scrollDom?.querySelector('#' + (val.id || val.label))
						if (domC) {
							state.anchorIDs.push(domC)
							state.anchorIDoffsetTop.push(getElementTop(state.scrollDom, domC))
						}
					})
				}
			})
		}
		onBeforeUnmount(() => {
			state.scrollDom?.removeEventListener('scroll', debouncedPageScrollHandler)
			props.sections.forEach(item => {
				const el: any = document.querySelector('#' + (item.id || item.label))
				if (el) {
					resizeObserver.value.unobserve(el)
				}
			})
			mutationObserver.value?.disconnect()
		})
		const linkHref = computed(() => {
			return (node: { id: any; label: string }) => {
				return '#' + (node.id || node.label)
			}
		})
		const isHashWebFun = computed(() => {
			return (node: { id: any; label: string }) => {
				return state.isHashWeb ? { 'hash-anchor': linkHref.value(node) } : { anchor: linkHref.value(node) }
			}
		})
		const cssVarsRef = computed(() => {
			return {
				'--m-anchor-text-size': props.size === 'small' ? '12px' : '14px',
				'--m-anchor-height': props.size === 'small' ? '26px' : '34px',
				'--m-anchor-text-color': ' var(--notes-color)',
				'--m-anchor-margin-left': '8px',
				'--m-anchor-margin-top': '5px',
				'--m-anchor-children-padding-left': props.size === 'small' ? '24px' : '28px',
				'--m-anchor-bg-color': 'rgba(0, 145, 255,0.2)'
			}
		})
		return {
			...toRefs(state),
			activeLink,
			linkHref,
			isHashWebFun,
			scrollTo,
			MAnchor,
			cssVars: cssVarsRef
		}
	},
	render() {
		let {
			showBackground,
			markerShow,
			width,
			fixeStyle,
			markerID,
			active,
			showRail,
			sections,
			linkHref,
			cssVars,
			isOffset,
			anchorID,
			size
		} = this as any
		const classes = [
			'm-anchor',
			'm-anchor-' + size,
			showBackground && markerShow ? 'showBackground' : '',
			{ 'show-overflow-tooltip': this.showOverflowTooltip }
		]
		const style = { width, ...cssVars }

		const createNode = (node: any, index: number) => {
			return (
				<div class={['m-anchor-item']} key={node.label}>
					<a
						class={{
							'm-anchor-item-label': true,
							active: '#' + active === linkHref(node) && markerShow,
							'm-ellipsis': this.showOverflowTooltip
						}}
						onClick={e => this.activeLink(node, e)}
						{...this.isHashWebFun(node)}
						style={{
							'--m-anchor-padding-left': 12 + index * 14 + 'px',
							'--m-anchor-line-height': size === 'small' ? '14px' : '26px'
						}}
						v-ellipsis={{ theme: this.ellipsisTheme, disabled: !this.showOverflowTooltip }}
					>
						<span class="m-anchor-item-label-span">{node.label}</span>
					</a>
					{node.children
						? node.children.map((item: any) => {
							return createNode(item, index + 1)
						})
						: null}
				</div>
			)
		}
		const manchor = () => {
			return (
				<div class={classes} style={style} ref="MAnchor" id={anchorID}>
					{sections.map((node: any) => {
						return createNode(node, 0)
					})}
					{showRail ? (
						<div class="m-anchor-line">
							<div
								class="m-anchor-marker"
								style={{ display: markerShow ? 'block' : 'none' }}
								id={markerID}
							></div>
						</div>
					) : null}
				</div>
			)
		}
		return isOffset ? (
			<div class="isOffset" style={{ ...fixeStyle }}>
				{manchor()}
			</div>
		) : (
			manchor()
		)
	}
})
