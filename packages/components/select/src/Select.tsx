/*
 * @Descripttion: select组件
 * @Author: yuanxiongfeng
 * @Date: 2023-08-16 11:13:37
 * @LastEditors: 高铭 gaoming@persagy.com
 * @LastEditTime: 2025-06-06
 */
import {
	defineComponent,
	h,
	ref,
	Ref,
	computed,
	Teleport,
	watch,
	Transition,
	nextTick,
	provide,
	reactive,
	inject,
	watchEffect,
	ComputedRef
} from 'vue'
import { templateRef, onClickOutside, useVirtualList, useDebounceFn, MaybeElement } from '@vueuse/core'
import { cloneDeep, escapeRegExp, isEqual, isNil } from 'lodash'

import type { SelectContext, ItemType, SelectExpose, ScrollBarExpose, SearchExpose } from './token'
import { Size } from '../../utils/types'
import { selectProps, selectEmits, SizeStrategy } from './SelectProps'
import { usePopupStyle } from './usePopupStyle'
import { selectKey } from './token'
import { ButtonType } from '../../button/src/ButtonProps'
/* 组件 */
import MOption from './Option'
import MButton from '../../button/src/Button'
import MScrollbar from '../../scrollbar'
import MSearch from '../../search'
import MSelectHeader from '../../selectHeader/src/SelectHeader'
import { MCheckbox } from '../../checkbox'
import { State } from '../../checkbox/src/CheckboxProps'

import { FormItemContextKey } from '../../utils/injectionKey'
import { useZIndex } from '../../utils/z-index'

import 'meri-icon/lib/style.css'
import Popover from "../../popover/src/Popover";

const Select = defineComponent({
	name: 'Select',
	inheritAttrs: false,
	props: selectProps,
	emits: selectEmits,
	/* setup */
	setup(props, { slots,  attrs,emit, expose }) {
		const FormItemContext = inject(FormItemContextKey, undefined)

		const target = templateRef<HTMLElement>('target', null)

		const refTrigger = templateRef<HTMLElement>('trigger', null)

		const refPopup = templateRef<HTMLElement>('popup', null)

		const refPopupContent = templateRef<any>('refPopupContent', null)

		const refSearch = templateRef<any>('refSearch', null)

		const nodeChildren = props.props.children || 'children'

		/* 私有的展开收起状态 */
		const selfOpen = ref(false)

		watch(selfOpen, () => {
			if (selfOpen.value) {
				// refTrigger.value.focus()
				emit('focus')
				setTimeout(() => {
					scrollToChecked()
				}, 0)
			} else {
				refTrigger.value.blur()
				if (props.autoClearSearch && props.panelSearchable) {
					refSearch.value?.clearInp()
				}
				emit('blur')
			}
		})

		const focus = () => {
			selfOpen.value = true
		}

		const blur = () => {
			selfOpen.value = false
		}

		/* 堆栈的选项列表 */
		const cachedOptions: Ref<ItemType[]> = ref([])

		const setCacheOptions = (el: ItemType) => {
			const { [props.valueKey]: id } = el
			const isHas = cachedOptions.value.map(c => c[props.valueKey]).includes(id)
			if (!isHas) {
				cachedOptions.value.push(el)
			}
		}

		const removeCacheOptions = (el: ItemType) => {
			const { [props.valueKey]: id } = el
			const index = cachedOptions.value.findIndex(c => c[props.valueKey] === id)
			if (index !== -1) {
				cachedOptions.value.splice(index, 1)
			}
		}

		const optionsArray = computed(() => {
			return props.options ? props.options : cachedOptions.value
		})
		const optionsMap = computed(() => {
			let obj = {}
			if(optionsArray.value.length>0){
				optionsArray.value.forEach(i=>{
					obj[i[props.valueKey]]=i
				})
			}
			return obj
		})

		/* 搜索逻辑 */
		const searchVal = ref<string>('')

		const onSearchChange = useDebounceFn((val: string) => {
			searchVal.value = val
			emit('search', searchVal.value)
		}, 200)

		const getSearchOptions = computed((): ItemType[] => {
			const keyword = searchVal.value.trim()
			if (keyword === '' || slots.searchSlot) {
				return optionsArray.value
			}
			const Reg = new RegExp(escapeRegExp(keyword), 'gi')
			const searchArr = cloneDeep(optionsArray.value.filter(el => el[props.labelKey]?.search(Reg) !== -1))
			return searchArr.map(el => {
				el.html = el[props.labelKey]?.replace(Reg, `<span style="color:var(--primary-color)">$&</span>`)
				return el
			})
		})
		/* 修复虚拟列表搜索时的定位问题 */
		watch(getSearchOptions, () => {
			if (props.virtual) {
				scrollTo(0)
			}
		})

		/* 数据列表为空时展示空 */
		const getIsEmpty = computed(() => {
			return isNil(props.isShowEmpty) ? getSearchOptions.value.length === 0 : props.isShowEmpty
		})

		const selectItems: Ref<ItemType[]> = ref([])

		const cacheSelectItems: Ref<ItemType[]> = ref([])

		const getSelectItems = computed(() => {
			return props.hasConfirm ? cacheSelectItems.value : selectItems.value
		})

		const getSelectNames = computed(() => {
			const names = getSelectItems.value.map(el => el[props.labelKey])
			return props.multiple ? names : names[0] || ''
		})

		const getSelectIdsArray = computed(() => {
			return selectItems.value.map(el => el[props.valueKey])
		})

		const getSelectIds = computed(() => {
			return props.multiple || props.isTree ? getSelectIdsArray.value : getSelectIdsArray.value.at(0)===undefined ? '' : getSelectIdsArray.value.at(0)
		})

		const countSize = (menuSize: string | number,size: string | number): number => {
			let width = typeof size === 'number' ? size : SizeStrategy[size] || 240
			if(menuSize === 'auto'){
				if(size === 'auto'){
					width = target.value?.getBoundingClientRect().width
				}
				if(props.hasConfirm && props.multiple){
					width = width > 240 ? width : 240
				}
			}else{
				let menuWidth = typeof menuSize === 'number' ? menuSize : SizeStrategy[menuSize] || 240
				// 如果菜单宽度小于触发器宽度，则取触发器宽度
				if(menuWidth > width){
					width = menuWidth
				}
			}
			if (width < 96) width = 96
			if (width > props.maxMenuWidth) width = props.maxMenuWidth
			return width
		}

		const getMenuSize = computed(() => {
			return countSize(props.menuSize,props.size)
		})

		const getMenuSizeProp = computed(() => {
			return props.menuSize === 'auto'
				? { minWidth: `${getMenuSize.value}px`,maxWidth: `${props.maxMenuWidth}px` }
				: { width: `${getMenuSize.value}px`,maxWidth: `${props.maxMenuWidth}px` }
		})

		const getVirtualProp = computed(() => {
			if (getIsEmpty.value) return { height: '0px' }
			const dynamicHeight = props.itemHeight * getSearchOptions.value.length + 16
			const staticHeight = props.maxScrollHeight || 308
			return { height: `${dynamicHeight > staticHeight ? staticHeight : dynamicHeight}px`, padding: '8px 4px' }
		})

		const updateModelValue = (cb?:()=>void) => {
			emit('update:modelValue', cloneDeep(getSelectIds.value))
			nextTick(() => {
				FormItemContext && FormItemContext?.validate('change').catch(() => {})
				cb && cb()
			})
		}
		watch(
			() => props.modelValue,
			newVal => {
				// console.log('newVal', isEqual(newVal, getSelectIds.value), newVal, getSelectIds.value)
				if (isEqual(newVal, getSelectIds.value)) return
				const newIds: Array<string | number> = Array.isArray(newVal) ? newVal : [newVal]
				// 保证tag显示顺序
				selectItems.value = []
				newIds.forEach(item => {
					if(optionsMap.value[item]){
						selectItems.value.push(optionsMap.value[item])
					}
				})
				cacheSelectItems.value = [...selectItems.value]
			},
			{ immediate: true, deep: true }
		)
		/* 监听选项变化 */
		watch(
			() => props.options,
			newVal => {
				const newIds: Array<string | number> = Array.isArray(props.modelValue)
					? props.modelValue
					: [props.modelValue]
				selectItems.value = []
				newIds.forEach(item => {
					if(optionsMap.value[item]){
						selectItems.value.push(optionsMap.value[item])
					}
				})
				cacheSelectItems.value = [...selectItems.value]
			},
			{ immediate: true, deep: true }
		)

		const handleConfirm = (noHasConfirm?:boolean) => {
			if(props.beforeConfirm && typeof props.beforeConfirm === 'function'){
				props.beforeConfirm(getSelectIds.value,()=>{
					cacheSelectItems.value = [...selectItems.value]
					!noHasConfirm && blur()
					updateModelValue()
					!noHasConfirm && emit('confirm', getSelectIds.value)
				})
			}else{
				cacheSelectItems.value = [...selectItems.value]
				!noHasConfirm && blur()
				updateModelValue()
				!noHasConfirm && emit('confirm', getSelectIds.value)
			}
		}

		const handleCancel = () => {
			blur()
			if (!isEqual(selectItems.value, cacheSelectItems.value)) {
				selectItems.value = [...cacheSelectItems.value]
				updateModelValue()
			}
			emit('cancel', getSelectIds.value)
		}

		const handleClickTrigger = (event: Event) => {
			if (props.disabled) {
				event.preventDefault()
				return
			}
			selfOpen.value = !selfOpen.value
			if (!selfOpen.value && props.hasConfirm) {
				emit('cancel', getSelectIds.value)
			}
		}
		/* 点击选项 */
		const handleClickItem = (event: MouseEvent, el: ItemType): void => {
			const done = () => {
				event.stopPropagation()
				if (el.disabled) {
					event.stopPropagation()
					return
				}
				if (!props.multiple) {
					selectItems.value = [el]
					cacheSelectItems.value = [el]
					blur()
					updateModelValue()
					emit('change', getSelectIds.value, cacheSelectItems.value)
					return
				}
				if (!getSelectIdsArray.value.includes(el[props.valueKey])) {
					if (props.multipleLimit && selectItems.value.length >= props.multipleLimit) return
					selectItems.value.push(el)
				} else {
					const index = selectItems.value.findIndex(item => item[props.valueKey] === el[props.valueKey])
					selectItems.value.splice(index, 1)
				}
				if (!props.hasConfirm) {
					cacheSelectItems.value = [...selectItems.value]
					updateModelValue()
					emit('change', getSelectIds.value, cacheSelectItems.value)
				}else{
					emit('hasConfirmChekedChange',getSelectIds.value)
				}
			}
			if (props.beforeClickItem) {
				props.beforeClickItem(el, done)
			} else {
				done()
			}
		}
		/* 清空已选项 */
		const handleClear = (event: MouseEvent) => {
			selectItems.value = [...cacheSelectItems.value]
			updateModelValue()
			emit('clear')
		}

		const handleTagClose = (item: ItemType) => {
			selectItems.value = [...cacheSelectItems.value]
			updateModelValue(()=>{
				emit('remove', item)
			})
		}

		const handleCreate = (item: ItemType) => {
			selectItems.value = [...cacheSelectItems.value]
			updateModelValue()
			emit('create', item)
		}

		const handleCheckBoxClick = (event: MouseEvent, el: ItemType) => {
			event.stopPropagation()
			handleClickItem(event, el)
		}
		const ignoreDom:ComputedRef<MaybeElement> = computed(()=>{
			if(props.clickOutSideIgnore){
				let dom
				if(typeof props.clickOutSideIgnore === 'string'){
					dom = document.querySelector(props.clickOutSideIgnore) as HTMLElement
				}else{
					dom = props.clickOutSideIgnore as HTMLElement
				}
				return dom || ''
			}
		})
		onClickOutside(
			target,
			event => {
				if (selfOpen.value) {
					handleCancel()
				}
			},
			{ ignore: [refPopup,ignoreDom]}
		)

		const { windowStyle } = usePopupStyle(target, {
			topOffset: 8,
			align: props.placement,
			level: props.level || 'Left',
			isShow: selfOpen
		})

		/* 虚拟列表设置属性 */
		const { list, containerProps, wrapperProps, scrollTo } = useVirtualList(getSearchOptions, {
			itemHeight: props.itemHeight,
			overscan: 20
		})
		const virtualRef = templateRef<any>('virtualRef', null)
		watchEffect(()=>{
			containerProps.ref.value = virtualRef.value?.boxRef
		})
		const scrollToChecked = () => {
			const index = optionsArray.value.findIndex(item => getSelectIdsArray.value.includes(item[props.valueKey]))
			nextTick(() => {
				if (typeof window === 'undefined') {
					refPopupContent.value && (refPopupContent.value.scrollTop = 0)
					return
				}
				if (!refPopup.value) {
					return
				}
				if (props.virtual) {
					scrollTo(index as number)
					return
				}
				const el = refPopup.value?.querySelectorAll('.m-select-menu-item')[index] as HTMLElement
				const top = (el?.offsetTop || 0) - 60
				scrollToPos(top)
			})
		}

		const scrollToPos = (top: number) => {
			if (refPopupContent.value) {
				refPopupContent.value.setScrollTop(top)
				refPopupContent.value.update()
			}
		}
		
		const currentSelectItems = computed(()=>{
			if(props.treeSelectCache){
				if(optionsArray.value.length === 0){
					return []
				}
				return props.treeSelectCache.map((item)=>{
					return optionsMap.value[item]
				})
			}
			return selectItems.value
		})
		const hasFooter = computed(()=>{
			return ((props.hasConfirm || props.hasCheckAll) && props.multiple) || slots.panelFooter
		})
		const currentAllOptions = computed(()=>{
			const keyword = searchVal.value.trim()
			if (keyword === '' || slots.searchSlot) {
				if(props.isTree && !props.checkStrictly){
					return optionsArray.value.filter(item=>!item[nodeChildren] || item[nodeChildren].length === 0)
				}
				return optionsArray.value
			}
			if(props.isTree && props.searchAsTree){
				// 递归获取children下的节点id
				const deepFn = (list: ItemType[], ids: Set<string | number> = new Set()): Array<ItemType> => {
					const result: Array<ItemType> = [];
					for (const node of list) {
						// 如果该节点id已存在于ids中，跳过该节点及其子节点
						if (ids.has(node[props.valueKey])) {
							continue;
						}
						ids.add(node[props.valueKey]);
						// 将当前节点id加入ids集合并将节点加入结果数组
						if(props.checkStrictly){
							result.push(node);
						}else if (!node[nodeChildren] || node[nodeChildren].length === 0){
							result.push(node);
						}
						// 如果有子节点且子节点数组不为空，递归处理子节点
						if (node[nodeChildren] && node[nodeChildren].length > 0) {
							result.push(...deepFn(node[nodeChildren], ids));
						}
					}
					return result;
				}
				// 获取所有搜索结果中的节点
				return deepFn(getSearchOptions.value);
			}
			return getSearchOptions.value.map(item=>optionsMap.value[item[props.valueKey]])
		})
		// 添加全选方法
		const selectAll = () => {
			if (!props.multiple) {
				console.warn('全选功能只适用于多选模式')
				return
			}
			// 获取所有选项和非禁用的选项（可选节点）
			const allOptions = currentAllOptions.value;
			// 可选择的值集合
			const selectableIds = allOptions.map(item => item[props.valueKey]);
			let allSelectableOptions = allOptions.filter(item => !(item.disabled || item.uncheckable));
			
			if (allSelectableOptions.length === 0) return;
			const currentShowSelectItems = currentSelectItems.value.filter(item=>selectableIds.includes(item[props.valueKey]))
			// 当前已选择的值集合
			const currentSelectedIds = new Set(currentShowSelectItems.map(item => item[props.valueKey]));
			
			// 计算当前已选中的可选节点数量
			const selectedSelectableCount = [...new Set(selectableIds)].filter(id => currentSelectedIds.has(id)).length;
			// 保留当前已选择的禁用节点
			const disabledSelectedItems = currentShowSelectItems.filter(item => 
				(item.disabled || item.uncheckable) || !new Set(selectableIds).has(item[props.valueKey])
			)
			if (selectedSelectableCount === Number(props.multipleLimit || (allSelectableOptions.length + disabledSelectedItems.length)) && selectedSelectableCount > 0) {
				// 取消全选：去除
				const uncheckIds = currentShowSelectItems.filter(item => 
					!((item.disabled || item.uncheckable) || !new Set(selectableIds).has(item[props.valueKey]))
				).map(item => item[props.valueKey]);
				selectItems.value = selectItems.value.filter(item => !uncheckIds.includes(item[props.valueKey]))
			} else {
				// 检查是否有多选限制,有的话只选出限制数量的选项
				if (props.multipleLimit > 0 && (allSelectableOptions.length + disabledSelectedItems.length) > props.multipleLimit) {
					let newArr:ItemType[] = []
					allSelectableOptions.every((item,index)=>{
						if(newArr.length < props.multipleLimit - currentSelectedIds.size){
							!currentSelectedIds.has(item[props.valueKey]) && newArr.push(item)
							return true
						}else{
							return false
						}
					})
					allSelectableOptions = [...newArr,...currentShowSelectItems]
				}
				// 更新选中项 = 已选的禁用节点 + 所有可选节点
				let result = new Set([...selectItems.value,...disabledSelectedItems, ...allSelectableOptions].map(i=>i[props.valueKey]))
				selectItems.value = allOptions.filter(item => result.has(item[props.valueKey]))
			}
			if(props.treeSelectCache){
				emit('updateTreeSelectData', cloneDeep(getSelectIds.value))
			}
			!props.hasConfirm && handleConfirm(true)
			emit('change', getSelectIds.value, cacheSelectItems.value)
		}

		// 处理 Checkbox 点击事件的函数
		const handleCheckAllClick = (event: MouseEvent) => {
			event.stopPropagation();
			selectAll();
		};
		const lastState = ref(State.uncheck)
		// 修改 finalCheckAllState 计算属性
		const finalCheckAllState = computed(() => {
			if(!selfOpen.value){
				return lastState.value
			}
			const currentSelectedIds = new Set(currentSelectItems.value.map(item => item[props.valueKey]));
			const selectableIds = currentAllOptions.value.filter(o=>!o.hideCheckbox).map(item => item[props.valueKey]);
			const selectedSelectableCount = selectableIds.filter(id => currentSelectedIds.has(id)).length;
			if (selectedSelectableCount === selectableIds.length && selectableIds.length > 0) {
				lastState.value = State.checked;
			}else if(selectedSelectableCount > 0){
				lastState.value = State.notNull;
			}else{
				lastState.value = State.uncheck;
			}
			return lastState.value
		});
		const checkAllDisabledState = computed(()=>{
			return currentAllOptions.value.filter(item => !(item.disabled || item.uncheckable))?.length === 0
		})

		expose({ 
			selectItems, 
			cacheSelectItems, 
			selfOpen, 
			optionsArray, 
			blur, 
			focus, 
			scrollToPos
		})

		// 依赖注入
		provide(
			selectKey,
			reactive({
				props,
				searchVal,
				getSelectIdsArray,
				getSelectIds,
				getSelectNames,
				optionsArray,
				handleClickItem,
				handleCheckBoxClick,
				setCacheOptions,
				removeCacheOptions,
				getSearchOptions
			}) as unknown as SelectContext
		)

		/* 渲染函数 */
		return () => {
			/* 透传selectHeader属性*/
			const selectHeaderProps = {
				disabled: props.disabled,
				prefix: props.prefix,
				clearable: props.clearable,
				searchable: props.panelSearchable ? false : props.searchable,
				autoClearSearch: props.autoClearSearch,
				multiple: props.multiple,
				multipleLimit: props.multipleLimit,
				mode: props.mode,
				placeholder: props.placeholder,
				placeholderColor: props.placeholderColor,
				size: props.size,
				maxWidth: props.maxWidth,
				maxTagCount: props.maxTagCount,
				maxTagTextLength: props.maxTagTextLength,
				maxTagWidth: props.maxTagWidth,
				noborder: props.noborder,
				tipsTagHandleName: props.tipsTagHandleName,
				onSearch: onSearchChange,
				onRemove: handleTagClose,
				onClear: handleClear,
				onClick: handleClickTrigger,
				onCreate: handleCreate
			}

			const selectHeaderSlots = {
				prefix: slots.prefix,
				clearIcon: slots.clearIcon,
				suffixIcon: slots.suffixIcon
			}

			/* 触发器 */
			const input = slots.trigger ? (
				<section ref="trigger" onClick={handleClickTrigger}>
					{slots.trigger?.({ list: cacheSelectItems.value })}
				</section>
			) : (
				<MSelectHeader
					ref="trigger"
					v-model={cacheSelectItems.value}
					v-slots={selectHeaderSlots}
					{...selectHeaderProps}
				></MSelectHeader>
			)
			const {ref, ...others} = containerProps
			const containerPropsCopy = ref.value ? {...others} : {}
			const wrapperPropsCopy = ref.value ? {...wrapperProps.value} : {}
			/* 下拉弹窗 */
			const option = props.virtual ? (
				<MScrollbar ref="virtualRef" {...containerPropsCopy} style={getVirtualProp.value} content-style={{paddingBottom: hasFooter.value ? '8px' : '0px'}}>
					<div {...wrapperPropsCopy}>
						{list.value.map(item => {
							return (
								slots.nodeSlot?
								<MOption
									notRequiredFilter
									key={item.index}
									value={item.data[props.valueKey]}
									label={item.data[props.labelKey]}
									html={item.data.html}
									disabled={item.data.disabled || false}
									itemHeight={props.itemHeight}
								>{slots.nodeSlot?.(item.data)}</MOption>
								:
								<MOption
									notRequiredFilter
									key={item.index}
									value={item.data[props.valueKey]}
									label={item.data[props.labelKey]}
									html={item.data.html}
									disabled={item.data.disabled || false}
									itemHeight={props.itemHeight}
								></MOption>
							)
						})}
					</div>
				</MScrollbar>
			) : (
				<MScrollbar
					ref="refPopupContent"
					class="m-select-menu-content"
					data-hasFooter={hasFooter.value}
					max-height={props.maxScrollHeight || 308}
					data-isEmpty={getIsEmpty.value}
					key={searchVal.value}
					content-style={{paddingBottom: hasFooter.value ? '8px' : '0px'}}
				>
					{getSearchOptions.value.map((el: ItemType) => (
						slots.nodeSlot?
						<MOption
							notRequiredFilter
							value={el[props.valueKey]}
							label={el[props.labelKey]}
							html={el.html}
							disabled={el.disabled || false}
						>{slots.nodeSlot?.(el)}</MOption>
						:
						<MOption
							notRequiredFilter
							value={el[props.valueKey]}
							label={el[props.labelKey]}
							html={el.html}
							disabled={el.disabled || false}
						></MOption>
					))}
				</MScrollbar>
			)

			/* footer */
			const footer =props.multiple && (props.hasConfirm || props.hasCheckAll) ? (
				<section v-show={!getIsEmpty.value} class="m-select-menu-footer" style="display: flex; justify-content: space-between; align-items: center; padding: 8px 12px;">
					{props.hasCheckAll ? (
						<div style="flex: 1; display: flex; align-items: center;">
							<MCheckbox
								modelValue={finalCheckAllState.value}
								onClick={(value, event) => handleCheckAllClick(event)}
								disabled={checkAllDisabledState.value}
								label="全选"
							/>
						</div>
					) : <div></div>}
					{
						props.hasConfirm ? (
							<div style="display: flex; justify-content: flex-end; gap: 8px;">
								<MButton type={ButtonType.default} size={Size.small} onClick={handleCancel}>
									取消
								</MButton>
								<MButton type={ButtonType.primary} size={Size.small} disabled={props.confirmBtnDisabled} onClick={()=>handleConfirm()}>
									确定
								</MButton>
							</div>
						) : null
					}
				</section>
			) : null

			/* 下拉面板的搜索 */
			const panelSearch = props.panelSearchable ? (
				<div class="m-select-menu-search">
					<MSearch
						ref="refSearch"
						placeholder={props.panelSearchPlaceholder}
						onChange={onSearchChange}
						immediate
					></MSearch>
				</div>
			) : null

			/* 滚动条区域 */
			const popup = () => (
				<div ref="popup" class="m-select-menu" style={{...getMenuSizeProp.value}}>
					{slots.panelHeader?.()}
					{panelSearch}
					{slots.default && !props.virtual ? (
						<MScrollbar
							ref="refPopupContent"
							class="m-select-menu-content"
							data-hasFooter={hasFooter.value}
							max-height={props.maxScrollHeight || 308}
							data-isEmpty={getIsEmpty.value}
							key={searchVal.value}
							content-style={{paddingBottom: hasFooter.value ? '8px' : '0px'}}
						>
							{slots.default?.()}
						</MScrollbar>
					) : (
						option
					)}
					{getIsEmpty.value ? slots.empty?.() || <div class="m-select-menu-empty">暂无内容</div> : null}
					{slots.panelFooter?.() || footer}
				</div>
			)
			/* window */
			// const window = (
			// 	<Teleport to={props.teleport || 'body'}>
			// 		<Transition name="m-select-zoom">
			// 			<div
			// 				v-show={selfOpen.value}
			// 				class={['m-select-window', props.popoverClass]}
			// 				data-placement={windowStyle.placement}
			// 				style={{
			// 					...windowStyle,
			// 					...getMenuSizeProp.value,
			// 					...{ 'z-index': props.zIndex || useZIndex().nextZIndex() }
			// 				}}
			// 			>
			// 				{popup}
			// 			</div>
			// 		</Transition>
			// 	</Teleport>
			// )

			const defaultDom = () => (
				<div
					ref="target"
					class={['m-select-wrap']}
					{...attrs}
				>
					{input}
				</div>
			)
			const appendTo = props.popoverAttrs?.appendTo?props.popoverAttrs.appendTo:props.teleport
			/* 选择器的渲染内容 */
			return (
				// <div ref="target" class="m-select-wrap">
				// 	{input}
				// 	{window}
				// </div>
				<Popover
					{...Object.assign(
						{
							popoverClass: props.popoverClass,
							zIndex: props.zIndex || useZIndex().nextZIndex(),
							appendTo
						},
						props.popoverAttrs
					)}
					transition="m-select-zoom"
					trigger="manually"
					onScroll={()=>{
						if (selfOpen.value) {
							handleCancel()
						}
					}}
					isOpen={selfOpen.value}
					showArrow={false}
					placement={props.placement as any}
					class="m-select-window"
				>
					{{
						default: () => defaultDom(),
						content: () => popup()
					}}
				</Popover>
			)
		}
	}
})

export default Select
