import {
	defineComponent,
	h,
	toRefs,
	computed,
	CSSProperties,
	inject,
	ref,
	Teleport,
	VNode,
	Fragment,
	PropType,
	withModifiers
} from 'vue'
import { Column, columns, resizable, settingAllExpand as allExpand, settingConfirmText as confirmText, settingCancelText as cancelText } from './TableProps'
import { IconMeriActionSetting, IconMeriComponentArrowDown, IconMeriComponentArrowRight } from 'meri-icon'
import { onClickOutside, useElementBounding } from '@vueuse/core'
import CheckBox from '../../checkbox/index'
import { State as CheckboxState } from '../../checkbox/src/CheckboxProps'
import { groupBy } from 'lodash'
import { moveItem, linkageChangeCheckState, getDragScope } from './utils'
import dots from '../../../static/img/drag.png'
import { useZIndex } from '../../utils/z-index'
import draggableComponent from 'vuedraggable'

const TableSetting = defineComponent({
	name: 'TableSetting',
	props: {
		resizable,
		// 当前表头
		columns,
		tbody: {
			type: Object as PropType<HTMLDivElement | undefined>
		},
		tableSetChange: {
			type: Function as PropType<() => void>
		},
		allExpand,
		confirmText,
		cancelText,
	},
	components: {
		draggableComponent,
	},
	emits: ['submit', 'cancel', 'reset'],
	setup(props, { slots, attrs, emit }) {
		// 当前弹窗显示
		const open = ref(false)

		// 当前列表
		const list = ref<HTMLDivElement>()

		let { columns, tbody } = toRefs(props)

		// 是否是树形的设置
		const isTree = computed(() => {
			const item = columns.value.find(item => item.children && item.children.length)
			return item ? true : false
		})

		// 拖拽过程中计算预判占位（拖拽的过程中需要动态显示最后落下的位置）（-1时不进行显示，0以上则需要显示对应得蓝线）
		// const future_placeholder_index = ref(-1)

		/**
		 * 关闭弹窗
		 */
		const close = () => {
			if (open.value) open.value = false
		}

		/**
		 * 点击图标切换
		 */
		const onClick = () => {
			open.value = !open.value
		}
		/**
		 * 点击区域外取消弹窗
		 */
		onClickOutside(list, (event: any) => {
			// 过滤掉触发按钮的点击事件
			if (refIcon.value) {
				if (refIcon.value.contains(event.srcElement)) return
			}

			cancel()
		})

		//
		// const dragover = (e: any, item: Column) => {
		// 	e.preventDefault()

		// 	// 当前鼠标的位置以及每个对象的高
		// 	let { layerY, srcElement } = e
		// 	// 计算移动的个位数
		// 	const len = round(layerY / srcElement.offsetHeight)
		// 	// 获取原有的位置
		// 	const oldIndex = columns.value.indexOf(item)
		// 	// 获取目标的索引
		// 	let targetIndex = oldIndex + len

		// 	let { minIndex, maxIndex } = getDragScope(columns.value)

		// 	if (targetIndex < minIndex) {
		// 		targetIndex = minIndex
		// 	} else if (targetIndex > maxIndex) {
		// 		targetIndex = maxIndex
		// 	}

		// 	// future_placeholder_index.value = targetIndex
		// }

		/**
		 * 拖拽结束的事件
		 * @param item 当前选中的对象
		 * @param e 拖拽事件
		 * @returns
		 */
		// const dragend = (item: Column, e: any): void => {
		// 	// 当前鼠标的位置以及每个对象的高
		// 	let { layerY, srcElement } = e
		// 	// 计算移动的个位数
		// 	const len = round(layerY / srcElement.offsetHeight)
		// 	// 获取原有的位置
		// 	const oldIndex = columns.value.indexOf(item)
		// 	// 获取目标的索引
		// 	const targetIndex = oldIndex + len

		// 	// 如果与之前位置相同不进行移位
		// 	if (oldIndex === targetIndex) return

		// 	// 处理对应的移动(只修改 selSort 的值不进行排序)
		// 	arrMoveTo(item, targetIndex, columns.value)
		// 	// 阻止拖拽后回落
		// 	e.preventDefault()
		// 	// 重新计算表头
		// 	// if (reInitTableHeader) {
		// 	// 	reInitTableHeader(columns.value)

		// 	// 	props.tableSetChange && props.tableSetChange()
		// 	// }
		// 	// 清空预选的位置
		// 	// future_placeholder_index.value = -1
		// }

		const dragend = (e: any) => {

			moveItem(dragList.value, e.oldIndex, e.newIndex)
		}

		// 计算弹窗的定位信息
		const refIcon = ref<HTMLDivElement>()
		const { right, bottom } = useElementBounding(refIcon)

		const position = computed<CSSProperties>(() => {
			const o: CSSProperties = {
				top: `${bottom.value}px`,
				left: `${right.value}px`,
				'z-index': useZIndex().nextZIndex()
			}
			// 设置弹窗的高度
			/**
			 * 表头设置的弹窗高度根据列表数量适配，默认最大高度不能超过表格高度；若下拉列表数据超过表格高度时，下拉列表需要将最末item截断展示，
			 */
			if (tbody.value) {
				const clientHeight = tbody.value.clientHeight
				const height = Math.floor(clientHeight / 44) * 44
				o.maxHeight = `${height}px`
			}

			return o
		})

		const reInitTableHeader = inject<(items: Column[]) => void>('reInitTableHeader')

		/**
		 * 回滚所有列的选中状态
		 */
		const cancel = () => {
			const deep = (items: Column[]) => {
				for (const item of items) {
					item.selChecked = item.checked
					item.selSort = item.currntSort

					if (item.children && item.children.length) {
						deep(item.children)
					}
				}
			}

			deep(columns.value)

			close()

			emit('cancel', columns.value)
		}

		const reset = () => {
			const deep = (items: Column[]) => {
				for (const item of items) {
					item.selChecked = item.initChecked
					item.selSort = item.initSort

					if (item.children && item.children.length) {
						deep(item.children)
					}
				}
			}

			deep(columns.value)

			emit('reset', columns.value)
		}

		/**
		 * 提交
		 */
		const submit = () => {
			const deep = (items: Column[]) => {
				for (const item of items) {
					item.checked = item.selChecked
					// 保存当前的排序
					item.currntSort = item.selSort

					if (item.children && item.children.length) {
						deep(item.children)
					}
				}

				items.sort((a, b) => a.currntSort - b.currntSort)
			}

			deep(columns.value)

			if (reInitTableHeader) {
				reInitTableHeader(columns.value)
			}

			props.tableSetChange && props.tableSetChange()

			close()

			emit('submit', columns.value)
		}


		const onItemChange = (item: Column, state: CheckboxState) => {
			if (item.onlyShow) return

			// 变更父级与子级
			linkageChangeCheckState(item, state, true)
		}

		// const renderColums: (col: Column, index: number) => VNode = (col: Column, index: number) => {


		// 	const style: CSSProperties = {}

		// 	if (col.level) {
		// 		style.paddingLeft = `${col.level * 20 + 16}px`
		// 	}

		// 	const classList = ['column-item']

		// 	if (future_placeholder_index.value === index) classList.push('insert')

		// 	return (
		// 		<>
		// 			{/* 每行设置的信息 */}
		// 			<div
		// 				key={col.dataIndex}
		// 				style={style}
		// 				onDragend={e => dragend(col, e)}
		// 				onDragover={e => dragover(e, col)}
		// 				draggable={props.resizable && draggable.value}
		// 				onClick={withModifiers(
		// 					() =>
		// 						onItemChange(
		// 							col,
		// 							col.selChecked === CheckboxState.uncheck
		// 								? CheckboxState.checked
		// 								: CheckboxState.uncheck
		// 						),
		// 					['stop']
		// 				)}
		// 				class={classList}
		// 			>
		// 				{props.resizable && col.fixed == 'center' ? (
		// 					<img
		// 						draggable="false"
		// 						onMouseenter={() => (draggable.value = true)}
		// 						onMouseout={() => (draggable.value = false)}
		// 						class="column-item-img"
		// 						src={dots}
		// 					/>
		// 				) : null}
		// 				{/* 展开收起 */}
		// 				{col.children && col.children.length ? (
		// 					<div
		// 						class="meri-table-body-arrow meri-table-body-arrow-hover"
		// 						onClick={withModifiers(() => (col.setViewOpen = !col.setViewOpen), ['stop'])}
		// 					>
		// 						{col.setViewOpen ? (
		// 							<IconMeriComponentArrowDown size={24} />
		// 						) : (
		// 							<IconMeriComponentArrowRight size={24} />
		// 						)}
		// 					</div>
		// 				) : isTree.value ? (
		// 					<div class="meri-table-body-arrow"></div>
		// 				) : null}
		// 				{/* 复选框操作显隐 */}
		// 				<CheckBox
		// 					onClick={() =>
		// 						onItemChange(
		// 							col,
		// 							col.selChecked === CheckboxState.uncheck
		// 								? CheckboxState.checked
		// 								: CheckboxState.uncheck
		// 						)
		// 					}
		// 					disabled={col.onlyShow}
		// 					modelValue={col.selChecked || CheckboxState.uncheck}
		// 				>
		// 					<span class="column-item-title" v-ellipsis>{col.title}</span>
		// 				</CheckBox>
		// 			</div>
		// 			{col.children && col.children.length && col.setViewOpen
		// 				? col.children.map((col, index) => renderColums(col, index))
		// 				: null}
		// 		</>
		// 	)
		// }


		const renderColums: (col: Column, index: number) => VNode = (col: Column, index: number) => {


			const style: CSSProperties = {}

			if (col.level) {
				style.paddingLeft = `${col.level * 20 + 16}px`
			}

			if (isTree.value) {
				const level = col.level || 0;
				style.paddingLeft = `${level * 20 + 16}px`
			}

			const classList = ['column-item']

			const canDrag = isTree.value ? false : props.resizable && col.fixed == 'center';



			if (!canDrag) {
				classList.push('drag-ignore');
			}

			return (
				<div
					key={col.dataIndex}
					style={style}
					onClick={withModifiers(
						() =>
							onItemChange(
								col,
								col.selChecked === CheckboxState.uncheck
									? CheckboxState.checked
									: CheckboxState.uncheck
							),
						['stop']
					)}
					class={classList}
				>
					{canDrag ? (
						<img
							class="column-item-img"
							src={dots}
						/>
					) : !isTree.value ? <div class="column-item-img"></div> : null}
					{/* 展开收起 */}
					{col.children && col.children.length ? (
						<div
							class="meri-table-body-arrow meri-table-body-arrow-hover"
							onClick={withModifiers(() => (col.setViewOpen = !col.setViewOpen), ['stop'])}
						>
							{col.setViewOpen ? (
								<IconMeriComponentArrowDown size={24} />
							) : (
								<IconMeriComponentArrowRight size={24} />
							)}
						</div>
					) : isTree.value ? (
						<div class="meri-table-body-arrow"></div>
					) : null}
					{/* 复选框操作显隐 */}
					<CheckBox
						onClick={() =>
							onItemChange(
								col,
								col.selChecked === CheckboxState.uncheck
									? CheckboxState.checked
									: CheckboxState.uncheck
							)
						}
						disabled={col.onlyShow}
						modelValue={col.selChecked || CheckboxState.uncheck}
					>
						<span class="column-item-title" v-ellipsis>{col.title}</span>
					</CheckBox>
				</div>
			)
		}

		const renderColumsTree: (col: Column, index: number) => VNode = (col: Column, index: number) => {


			const style: CSSProperties = {}

			const level = col.level || 0;
			style.paddingLeft = `${level * 24 + 12}px`

			const classList = ['column-item']

			return (
				<>
					<div
						key={col.dataIndex}
						style={style}
						onClick={withModifiers(
							() =>
								onItemChange(
									col,
									col.selChecked === CheckboxState.uncheck
										? CheckboxState.checked
										: CheckboxState.uncheck
								),
							['stop']
						)}
						class={classList}
					>

						{/* 展开收起 */}
						{col.children && col.children.length ? (
							<div
								class="meri-table-body-arrow meri-table-body-arrow-hover"
								onClick={withModifiers(() => (col.setViewOpen = !col.setViewOpen), ['stop'])}
							>
								{col.setViewOpen ? (
									<IconMeriComponentArrowDown size={24} />
								) : (
									<IconMeriComponentArrowRight size={24} />
								)}
							</div>
						) : isTree.value ? (
							<div class="meri-table-body-arrow"></div>
						) : null}
						{/* 复选框操作显隐 */}
						<CheckBox
							onClick={() =>
								onItemChange(
									col,
									col.selChecked === CheckboxState.uncheck
										? CheckboxState.checked
										: CheckboxState.uncheck
								)
							}
							disabled={col.onlyShow}
							modelValue={col.selChecked || CheckboxState.uncheck}
						>
							<span class="column-item-title" v-ellipsis>{col.title}</span>
						</CheckBox>
					</div>
					{
						col.children && col.children.length && col.setViewOpen
							? col.children.map((col, index) => renderColumsTree(col, index))
							: null
					}
				</>
			)
		}

		const dragList = computed(() => {
			const result: Column[] = [];

			const deep = (cols: Column[]) => {

				for (const col of cols) {
					result.push(col);

					if (col.children) {
						deep(col.children);
					}
				}
			}

			deep([...columns.value].sort((a, b) => a.selSort - b.selSort));

			return result;
		})

		const allExpandState = computed(() => {

			let result = "uncheck";
			const len = columns.value.length

			if (len) {
				const group = groupBy(columns.value, item => item.selChecked);
				if (group[CheckboxState.checked]?.length === len) {
					result = CheckboxState.checked;
				} else if (group[CheckboxState.uncheck]?.length === len) {
					result = CheckboxState.uncheck;
				} else {
					result = CheckboxState.notNull
				}
			}

			return result;
		})

		/**
		 * 全选
		 */
		const allExpandClick = () => {

			const state = allExpandState.value === CheckboxState.checked ? CheckboxState.uncheck : CheckboxState.checked;

			const deep = (items: Column[]) => {
				for (const item of items) {
					item.selChecked = state
					if (item.children && item.children.length) {
						deep(item.children)
					}
				}
			}

			deep(columns.value)
		}

		const drag = ref(false);

		return () => {
			/**
			 * 是否有固定右边的列（如果有的话设置按钮需要显示分割线而不是阴影）
			 */
			const hasFixedRight = columns.value.some(item => item.fixed === 'right')

			const settingClassList = ['meri-table-header-setting']

			if (hasFixedRight) settingClassList.push('meri-table-header-setting-right')

			const listClass = ["meri-table-setting-view"]

			if (props.allExpand) listClass.push('meri-table-setting-view-all-expand')

			return (
				// 单元格
				<div class={settingClassList} onClick={onClick} ref={refIcon}>
					<IconMeriActionSetting></IconMeriActionSetting>
					{open.value ? (
						<Teleport to="body">
							<div style={position.value} ref={list} class={listClass}>
								<div class="meri-table-setting-view-list">
									{isTree.value ? (
										columns.value.map((col, index) => renderColumsTree(col, index))
									) : <draggableComponent {...{
										animation: 200,
										group: "description",
										disabled: false,
										dragClass: "column-item-ghost",
										fallbackClass: true,
										forceFallback: true,
									}}
										filter=".drag-ignore"
										onEnd={dragend}
										modelValue={dragList.value}
										item-key="dataIndex">
										{{
											item: ({ element: col, index }: any) => renderColums(col, index)
										}}
									</draggableComponent>}
								</div>
								<div class="meri-table-setting-view-footer">
									<span class="meri-table-setting-view-footer-group">
										{props.allExpand ? <m-checkbox modelValue={allExpandState.value} onClick={allExpandClick}>全选</m-checkbox> : null}

										<m-button onClick={reset} type="link" size="small">
											重置
										</m-button>
									</span>

									<span class="meri-table-setting-view-footer-group">
										<m-button
											class="meri-table-setting-view-footer-padding"
											type="default"
											size="small"
											onClick={cancel}
										>
											{props.cancelText || "取消"}
										</m-button>
										<m-button onClick={submit} type="primary" size="small">
											{props.confirmText || "确定"}
										</m-button>
									</span>
								</div>
							</div>
						</Teleport>
					) : null}
				</div>
			)
		}
	}
})
export default TableSetting
