import {
	defineComponent,
	h,
	ref,
	Ref,
	computed,
	CSSProperties,
	onMounted,
	StyleValue,
	Teleport,
	watchEffect,
	Transition,
	toRaw,
	reactive,
	nextTick
} from 'vue'
import { Flow, Item } from '../../utils/types'
import Popup from '../../popup/src/Popup'
import _, { divide, flow } from 'lodash'
import { selectProps, selectEmits, selectSlots } from './SelectProps'
import { templateRef, onClickOutside } from '@vueuse/core'
import { usePopupStyle } from './usePopupStyle'
import iconClear from '../assets/clear.svg'
import Tag from '../../tag/src/Tag'
import Checkbox from '../../checkbox/src/Checkbox'
import { State } from '../../checkbox/src/CheckboxProps'

const Select = defineComponent({
	components: {
		Popup
	},
	name: 'Select',
	props: selectProps,
	emits: selectEmits,
	slots: selectSlots,
	setup(props, { slots, attrs, emit }) {
		// 当前组件
		const target = templateRef<HTMLElement>('target', null)
		// 当前图标
		const refIcon = templateRef<HTMLElement>('icon', null)
		// 当前输入框
		const refInput = templateRef<HTMLElement | HTMLInputElement>('input', null)
		// 当前弹窗的对象
		const redWindow = templateRef<HTMLElement>('window', null)
		// 当前显示的弹窗
		const refPopup = templateRef<HTMLElement>('popup', null)

		// 私有的展开收齐状态
		const selfOpen = ref(false)
		const isActive = ref(false)
		const selectItems: Ref<Item[]> = ref([])
		const getSelectNames = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.name) : selectItems.value[0]?.name || ''
		})
		const getSelectIds = computed(() => {
			return props.multiple ? selectItems.value.map(el => el.id) : selectItems.value[0]?.id || ''
		})

		watchEffect(() => {
			emit('update:modelValue', getSelectIds)
		})

		const isShowValue = computed(() => {
			return selectItems.value && selectItems.value.length > 0
		})

		const open = computed(() => (props.open === void 0 ? selfOpen.value : props.open))

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			isActive.value = true
			selfOpen.value = !selfOpen.value
		}

		const getIsSelect = (el: Item): boolean => {
			if (Array.isArray(getSelectIds.value)) {
				return getSelectIds.value.includes(el.id)
			}
			return getSelectIds.value === el.id
		}

		const getIsCheck = (el: Item): State => {
			if (Array.isArray(getSelectIds.value)) {
				return getSelectIds.value.includes(el.id) ? State.checked : State.uncheck
			}
			return State.uncheck
		}

		const handleClickItem = (el: Item, event: MouseEvent): void => {
			if (el.disabled) {
				event.stopPropagation()
				return
			}
			if (!props.multiple) {
				selectItems.value = [el]
				selfOpen.value = false
				return
			}
			if (!getSelectIds.value.includes(el.id)) {
				selectItems.value.push(el)
			} else {
				const index = selectItems.value.findIndex(item => item.id === el.id)
				selectItems.value.splice(index, 1)
			}
		}

		const handleClear = (event: MouseEvent) => {
			event.stopPropagation()
			selectItems.value = []
		}

		const handleTagClose = (event: MouseEvent, index: number) => {
			event.stopPropagation()
			selectItems.value.splice(index, 1)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: Item) => {
			event.stopPropagation()
			handleClickItem(el, event)
		}

		onClickOutside(
			refPopup,
			event => {
				selfOpen.value = false
				isActive.value = false
			},
			{ ignore: [target] }
		)

		const { windowStyle } = usePopupStyle(target, 10)

		return () => {
			// 获取按钮是Icon 合适对应得Select
			const classNames = ['m-select']
			const disabled = props.disabled
			if (disabled) classNames.push('disabled')

			const selectProps = {
				...attrs,
				disabled,
				onClick: handleClickTrigger,
				class: classNames
			}

			// 当前显示选中的内容
			const valueRender = (mode: 'multiple' | 'tags' | 'default') => {
				switch (mode) {
					case 'tags':
						return (getSelectNames.value as unknown as string[]).map((name, index) => {
							return (
								<Tag
									onClose={e => {
										handleTagClose(e, index)
									}}
								>
									{name}
								</Tag>
							)
						})
					case 'multiple':
						return (
							<span>
								已选择<span class="m-select-num">{selectItems.value.length}</span>项
							</span>
						)
					default:
						return getSelectNames.value
				}
			}
			const input = props.showSearch ? (
				<input
					class="inner-select"
					size={props.size}
					active={isActive.value}
					type="text"
					value={getSelectNames.value}
				/>
			) : (
				<div class="inner-select" size={props.size} active={isActive.value}>
					{slots.prefix ? <span class="inner-select-prefix">{slots.prefix?.()}</span> : null}
					{isShowValue.value ? (
						valueRender(props.multiple ? props.mode : 'default')
					) : (
						<span class="placeholder">{props.placeholder}</span>
					)}
				</div>
			)
			// 下拉图标和清空图标
			const icon = <span class={['icon', 'IconUp', open.value ? 'rotate' : '']}></span>
			const clearIcon = (
				<span
					class="icon"
					onClick={(e: MouseEvent) => {
						handleClear(e)
					}}
				>
					<img src={iconClear}></img>
				</span>
			)
			// 下拉弹窗
			const window = (
				<Teleport to="body">
					<Transition name="zoom-in-top">
						{open.value ? (
							<div ref="popup" class="m-select-menu" size={props.size} style={toRaw(windowStyle.value)}>
								{props.options.map(el => (
									<span
										class={['m-select-menu-item']}
										checked={getIsSelect(el)}
										disabled={el.disabled || false}
										onClick={event => {
											handleClickItem(el, event)
										}}
									>
										{props.multiple ? (
											<Checkbox
												modelValue={getIsCheck(el)}
												disabled={el.disabled}
												onClick={(value, event) => {
													handleCheckBoxClick(event, el)
												}}
											></Checkbox>
										) : null}
										{el.name}
									</span>
								))}
							</div>
						) : null}
					</Transition>
				</Teleport>
			)

			// 弹窗的内容
			return (
				<div {...selectProps} ref="target">
					{input}
					{isShowValue.value && props.allowClear ? clearIcon : icon}
					{window}
				</div>
			)
		}
	}
})
export default Select
