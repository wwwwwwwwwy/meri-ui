import { defineComponent, h, ref, computed, watch, reactive, Teleport, Transition, onMounted, nextTick, Ref } from 'vue'
import { templateRef, onClickOutside, useMouseInElement, useElementSize, useEventListener } from '@vueuse/core'
import { IconMeriActionSearch, IconMeriComponentCancel, IconMeriSearchEnter } from 'meri-icon'
import searchProps, { SearchType } from './searchProps'
import { usePopupStyle } from '../../select/src/usePopupStyle'
import { debounce, escapeRegExp, isArray } from 'lodash'
import { useZIndex } from '../../utils/z-index'
import MScrollbar from '../../scrollbar'
import Tips from '../../popover/src/Popover'
import { withEventModifiers } from '../../utils/withEventModifiers'
import { getTeleportScopeClass } from '../../utils/teleportScope'
const Search = defineComponent({
	name: 'Search',
	props: searchProps,
	emits: ['change', 'focus', 'blur', 'select', 'clear', 'update:modelValue', 'enter'],
	components: { IconMeriActionSearch, IconMeriComponentCancel, IconMeriSearchEnter },
	setup(props, { slots, attrs, emit, expose }) {
		// 计算文本长度用
		let canvasEl = document.createElement('canvas')
		let ctx = canvasEl.getContext('2d')
		const containerRef = templateRef<HTMLElement>('container', null)
		const popupRef = templateRef<HTMLElement>('popup', null)

		const containerClassNames = ref(new Set(['m-search']))
		// 输入框值
		const modelValue = ref(props.defaultValue || props.modelValue || '')
		// 下拉选项
		const suggestions = ref<Record<string, any>[]>([])
		// 前置省略号
		const showEllipsis = ref(false)
		// 外框大小
		const containerStyles = reactive({
			width: '',
			height: ''
		})
		// 省略号背景
		const ellipsisStyles = reactive({ background: '#fff' })
		// 展开选项
		const openPopup = ref(false)
		// 失焦状态下，显示清空icon
		const { isOutside } = useMouseInElement(containerRef)

		// 显示清空icon
		const hasClear = computed(() => {
			const hasFocus = containerClassNames.value.has('focus')
			return (hasFocus || !isOutside.value) && !containerClassNames.value.has('disabled')
		})
		const useIsShowTips = (target: Ref<HTMLElement>, isAuto = true): Ref<boolean> => {
			const isShowTips = ref(false)
			useEventListener(target, 'mouseenter', evt => {
				if (modelValue.value) {
					isShowTips.value = isAuto ? target.value?.scrollWidth - 2 >= target.value?.clientWidth : true
				}
			})
			useEventListener(target, 'mouseleave', evt => {
				isShowTips.value = false
			})
			return isShowTips
		}
		// 显示回车icon
		const showEnterClear = computed(() => {
			const hasValue = props.type == 'enter'
			const hasFocus = containerClassNames.value.has('focus')
			return hasValue && (hasFocus || !isOutside.value) && !containerClassNames.value.has('disabled')
		})
		if (!props.border) containerClassNames.value.add('m-search-no-border')
		if (props.disabled) containerClassNames.value.add('disabled')

		const normalizeAttr = (attr: string | number) => {
			return `${attr}`.includes('px') ? `${attr}` : `${attr}px`
		}
		if (props.defaultWidth) {
			containerStyles.width = normalizeAttr(props.defaultWidth)
		}
		// width 替代 defaultWidth
		if (props.width) {
			containerStyles.width = normalizeAttr(props.width)
		}
		if (props.height) {
			containerStyles.height = normalizeAttr(props.height)
		}
		/**
		 * 获取元素css
		 */
		const getElStyles = (el: Ref<HTMLElement>, prop?: string) => {
			if (!el) return {}
			return prop ? window.getComputedStyle(el.value, null)[prop] : window.getComputedStyle(el.value, null)
		}
		/**
		 * 计算文字长度
		 */
		const calcWordLength = (word: string, el: Ref<HTMLElement>, fn: (w: number) => void) => {
			const { fontSize, fontFamily } = getElStyles(el)
			if (ctx) {
				ctx.font = `${fontSize} ${fontFamily}`
				let width = ctx.measureText(word).width
				fn(width)
			}
		}
		/**
		 * 计算显示省略号
		 */
		const setEllipsis = () => {
			if (!props.width || props.border) return
			const contWidth = parseInt(props.width + '') - 66
			calcWordLength(modelValue.value, inputRef, (width: number) => {
				showEllipsis.value = width > contWidth
				nextTick().then(() => {
					ellipsisStyles.background = getElStyles(inputRef, 'backgroundColor')
				})
			})
		}
		/**
		 * 自动扩宽input宽度
		 */
		const autoContainerWidth = () => {
			if (props.border || props.width) return
			calcWordLength(modelValue.value, inputRef, width => {
				if (width + 74 > 200) {
					containerStyles.width = `${width + 74}px`
				} else {
					containerStyles.width = ''
				}
			})
		}

		/**
		 * 获取输入建议
		 */
		const getSuggestions = () => {
			props.fetchSuggestions?.(modelValue.value, (data: any) => {
				if (isArray(data)) {
					suggestions.value = data
					nextTick().then(() => {
						openPopup.value = data.length || modelValue.value ? true : false
					})
				} else {
					console.error('search suggestions must be an object array')
				}
			})
		}
		/**
		 * 高亮选中的字体
		 */
		const normalizeListItem = (item: Record<string, any>) => {
			const keyword = modelValue.value.trim()
			if (keyword === '') {
				return item[props.label]
			}
			const Reg = new RegExp(escapeRegExp(keyword), 'gi')
			return item[props.label].replace(Reg, `<span class="active">$&</span>`)
		}

		watch(modelValue, () => {
			setEllipsis()
			autoContainerWidth()
			// TODO:什么时候显示建议
			// openPopup.value = !!suggestions.value.length && !!modelValue.value?.length && !props.triggerOnFocus
		})
		watch(
			() => props.disabled,
			(value: boolean) => {
				if (value) {
					containerClassNames.value.add('disabled')
				} else {
					containerClassNames.value.delete('disabled')
				}
			}
		)
		watch(
			() => props.modelValue,
			nv => {
				modelValue.value = nv as string
			}
		)
		// input 事件监听
		const onInput = debounce((ev: Event) => {
			const val = (ev.target as any).value
			modelValue.value = val
			if (props.type === SearchType.REAL) {
				emit('update:modelValue', modelValue.value)
				emit('change', modelValue.value)
			}
			getSuggestions()
		}, 50)
		const onFocus = (ev: Event) => {
			containerClassNames.value.add('focus')
			emit('focus', ev)
			setEllipsis()
			if (props.triggerOnFocus || modelValue.value) {
				getSuggestions()
			}
		}
		const onBlur = (ev: Event) => {
			containerClassNames.value.delete('focus')
			emit('blur', ev)
			setEllipsis()
		}
		const onKeyup = (ev: KeyboardEvent) => {
			if (ev.keyCode === 13 && props.type === SearchType.ENTER) {
				emit('update:modelValue', modelValue.value)
				emit('change', modelValue.value)
			}
		}
		const searchHide = () => {
			nextTick(() => {
				containerClassNames.value.delete('focus')
				openPopup.value = false
				inputRef.value.blur()
			})
		}
		// input 输入框属性
		const inputAttrs = {
			onInput,
			onKeyup,
			onFocus,
			onBlur
		}
		// 清空
		const clearInp = (type?: string) => {
			modelValue.value = ''
			if (openPopup.value) {
				getSuggestions()
			}
			if (props.type === SearchType.REAL) {
				emit('change', modelValue.value)
			}
			inputRef.value.focus()
			emit('update:modelValue', '')
			emit('clear', '', type)
		}
		//回车
		const enterConfirm = () => {
			inputRef.value.focus()
			emit('update:modelValue', modelValue.value)
			emit('change', modelValue.value)
		}
		// 点击建议项
		const onClickSuggest = (item: any) => {
			modelValue.value = item[props.label]
			openPopup.value = false
			emit('select', item)
		}
		// 关闭下拉
		onClickOutside(
			containerRef,
			() => {
				openPopup.value = false
			},
			{ ignore: [popupRef] }
		)

		const { windowStyle } = usePopupStyle(containerRef, {
			topOffset: 10,
			align: props.placement,
			isShow: openPopup
		})
		const { width: popupWidth } = useElementSize(containerRef)

		onMounted(() => {
			if (props.immediate) {
				emit('change', modelValue.value)
			}
		})
		const inputRef = templateRef<HTMLElement>('input', null)
		const isSingleTips = useIsShowTips(inputRef)
		const content = () => {
			let cont = (
				<div style="max-width: 420px; overflow: auto">
					<MScrollbar maxHeight={480}>
						<div style="word-break:break-all;">{slots.default?.() || <span>{modelValue.value}</span>}</div>
					</MScrollbar>
				</div>
			)
			return cont
		}
		expose({ inputRef, clearInp, searchHide })
		const render = () => {
			const input = (
				<Tips
					{...props.popoverAttrs}
					v-slots={{ content }}
					trigger="manually"
					style="padding:8px;"
					isOpen={isSingleTips.value as any}
					placement="top"
					theme="darkTransparent"
					showArrow={false}
				>
					<input
						ref="input"
						type="text"
						class={[props.disabled && 'disabled']}
						value={modelValue.value}
						placeholder={props.placeholder}
						{...inputAttrs}
					/>
				</Tips>
			)
			const searchIcon = (
				<span class={['m-search-icon search', props.disabled && 'disabled']}>
					<IconMeriActionSearch size={16} color={props.disabled ? `var(--gray-400)` : `var(--gray-900)`} />
				</span>
			)

			const enterIcon = showEnterClear.value ? (
				<span
					class={['m-search-icon enter', props.disabled && 'disabled']}
					onClick={enterConfirm}
					{...withEventModifiers(
						{
							onKeydown: enterConfirm
						},
						['enter']
					)}
				>
					<IconMeriSearchEnter size={22} />
				</span>
			) : (
				''
			)

			const clearIcon = hasClear.value ? (
				<span class={['m-search-icon clear', props.disabled && 'disabled']} onClick={() => clearInp('in')}>
					<IconMeriComponentCancel size={16} hoverColor={`var(--blue-500)`} />
				</span>
			) : (
				''
			)

			const suggestion = (item: any) => {
				return slots.default ? (
					<li v-ellipsis class={'m-search-suggestion-item'} onClick={() => onClickSuggest(item)}>
						{slots.default({ ...item, [props.label]: normalizeListItem(item) })}
					</li>
				) : (
					<li
						v-ellipsis
						class={'m-search-suggestion-item'}
						onClick={() => onClickSuggest(item)}
						v-html={normalizeListItem(item)}
					></li>
				)
			}

			const popup = openPopup.value ? (
				<Teleport to="body">
					<div class={getTeleportScopeClass.value}>
						<div
							style={{
								...windowStyle,
								width: `${popupWidth.value + 2}px`,
								...{ 'z-index': useZIndex().nextZIndex() }
							}}
						>
							<Transition name="zoom-in-top">
								{openPopup.value ? (
									<div ref="popup" class="m-search-suggestion">
										<ul class="m-search-suggestion-wrap">
											{suggestions.value.length ? (
												<MScrollbar maxHeight={308}>
													<div class="m-search-suggestion-content">
														{...suggestions.value.map(suggestion)}
													</div>
												</MScrollbar>
											) : (
												slots.empty?.() || (
													<div class="m-search-suggestion-wrap-nodata">暂无内容</div>
												)
											)}
										</ul>
									</div>
								) : null}
							</Transition>
						</div>
					</div>
				</Teleport>
			) : null

			return (
				<div ref="container" class={Array.from(containerClassNames.value)} style={containerStyles}>
					{searchIcon}
					{input}
					{enterIcon}
					{clearIcon}
					{popup}
				</div>
			)
		}
		return { render }
	},
	render() {
		return this.render()
	}
})

export default Search
