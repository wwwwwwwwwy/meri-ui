import {
	defineComponent,
	h,
	ref,
	computed,
	provide,
	toRefs,
	watch,
	reactive,
	VNode,
	Fragment,
	CSSProperties,
	withModifiers,
	nextTick,
	Teleport,
	resolveDynamicComponent
} from 'vue'
import tableProps, { Column, index, Row, SortOrder } from './TableProps'
import {
	computedCheckStateByRows,
	DeepChildren,
	getChangeCheckState,
	getGroupColumns,
	getGroupRows,
	GetStyleVarsBySize,
	linkageChangeCheckState,
	computedAvgWidth,
	setColsWidth,
	setColsFixed,
	GetStyleOfCol,
	setRowSpan,
	setColSpan,
	GetStyleOfColWidth,
	getSortState,
	GetPositionStyle,
	GetTextStyle,
	GetScrollClass,
	DeepParent,
	GetTreePaddingLeftStyle,
	GetMergeAttrs,
	setChecked,
	GetShowOfColumn,
	changeCheckState,
	isNotEmpty
} from './utils'
import { State as CheckboxState } from '../../checkbox/src/CheckboxProps'
import { useElementBounding, useVirtualList } from '@vueuse/core'
import CheckBox from '../../checkbox/index'
import TableSetting from './TableSetting'
import * as meriIcon from 'meri-icon'
import Popover from '../../popover/src/Popover'
import TableHeaderColumnDrag from './TableHeaderColumnDrag'
import loading from './Loading'
import Scrollbar, { ScrollbarInstance } from '../../scrollbar'
import { isFunction,cloneDeep } from 'lodash'
import { useZIndex } from '../../utils/z-index'
import { Size } from '../../utils/types'
import { getTeleportScopeClass } from '../../utils/teleportScope'

const { IconMeriComponentArrowUp, IconMeriComponentArrowDown, IconMeriComponentArrowRight } = meriIcon

const Table = defineComponent({
	name: 'Table',
	props: tableProps,
	emits: [
		'checkedChange',
		'sortChange',
		'rowClick',
		'expandChange',
		'tableSetChange',
		'tableSetSumit',
		'tableSetCancel',
		'tableSetReset'
	],
	setup(props, { slots, attrs, emit, expose }) {
		let { columns, dataSource, colunmMinWidth, checkbox, setting, disableSelectAll, disableSelectAllText } = toRefs(props)

		const checkboxWidth = 48

		// 表格容器
		const refTable = ref<HTMLDivElement>()
		// 头部视图
		const refHeader = ref<HTMLDivElement>()
		// 内容容器
		const refBody = ref<HTMLDivElement>()
		// 排序的Key
		const sortKey = ref('')
		// 计算有左边的固定列 （因为单靠样式无法根据后面判断前面的样式）
		const hasFixedLeft = ref(false)
		// 当前表格的尺寸
		const tableSize = useElementBounding(refTable)
		// 获取公用的变量
		const cssVars = GetStyleVarsBySize(props)
		// 表格的样式类
		const tableClassList = ['meri-table']
		// 记录合并复选框的关系
		const mergeRelation = new Map<Row, Row[]>()
		// 是否需要显示头部复选框
		const showHeaderCheckbox = props.checkbox && props.showHeaderCheckbox
		// 表头设置切换
		const tableSetChange = () => {
			emit('tableSetChange', groupColumns.value)
		}

		tableClassList.push(`meri-table-${props.size}`)
		//
		const refScrollbar = ref<ScrollbarInstance>()
		// 增加横线分割线
		if (props.columnLine) {
			tableClassList.push('x-line')
		}

		const lineHeight = computed(() => {
			return props.size === 'small' ? 36 : 48
		})

		// 对列进行扁平化处理
		const dataColumnMap = reactive(new Map<string, Column>())
		// 取最末级的列集合
		const lastLevelColumns = ref<Column[]>([])
		// 展示的最后一行的列
		const showlastLevelColumns = ref<Column[]>([])
		// 表格状的结合
		const levelGroupColumns = ref<Column[][]>([])
		// 完善列信息
		const groupColumns = ref<Column[]>([])
		// 当前的表格数据(对树形数据进行扁平化)
		const dataSourceMap = ref<Map<string, Row>>(new Map())
		// 记录当前的全局各级菜单是否有子级（需要根据全局的同层级来计算的是否需要预留展开收起的宽度）
		const dataSrouceLevelFoldingMap = ref<Map<number, boolean>>(new Map())
		// 记录当前的全局各级是否有复选框（需要根据全局的同层级来计算的是否需要预留展开收起的宽度）
		const dataSrouceLevelCheckMap = ref<Map<number, boolean>>(new Map())
		// 每级的偏移距离
		const dataSrouceLevelPaddingLeft = ref<Map<number, number>>(new Map())
		// 当前的表格数据de
		const tableDataSource = ref<Row[]>([])
		// 每次计算完成时候的表格数据进行备份（用于还原默认排序）
		const tableDataSourceBak = ref<Row[]>([])
		// 当前表格中已经被选中的对象
		const checkeds = computed(() => {
			const total = []
			for (const [id, row] of dataSourceMap.value.entries()) {
				if (row.checked === CheckboxState.checked) {
					total.push(row)
				}
			}
			return total
		})

		// 当前渲染tbody 的 key
		const tbodyKey = ref(0)

		/**
		 *
		 * @param dataSrouceLevelFoldingMap 每级展开收起的状态
		 * @param dataSrouceLevelCheckMap 每级复选框的状态
		 * @returns
		 */
		const getLevelPaddingLeft = (
			dataSrouceLevelFoldingMap: Map<number, boolean>,
			dataSrouceLevelCheckMap: Map<number, boolean>
		) => {
			// 每次计算前清空
			dataSrouceLevelPaddingLeft.value.clear()

			for (const [level, value] of dataSrouceLevelFoldingMap) {
				// 初始偏移量为 0
				let left = 0

				// 从第二级开始计算（第一级不需要偏移）
				if (level) {
					// 默认每级的偏移量为24px
					left += 24 * level
					// 获取父级的层级
					const parentLevel = level - 1

					// 如果父级的展开收起状态和当前状态不一致
					if (dataSrouceLevelFoldingMap.get(parentLevel) != dataSrouceLevelFoldingMap.get(level)) {
						left += 24
					}

					if (dataSrouceLevelCheckMap.get(parentLevel) != dataSrouceLevelCheckMap.get(level)) {
						left += 24
					}
				}

				dataSrouceLevelPaddingLeft.value.set(level, left)
			}

			// const padding = []
			// for (const [id, row] of dataSourceMap.value.entries()) {
			// 	if (row.level === 0) {
			// 		padding.push(0)
			// 	} else {
			// 		const parent = dataSourceMap.value.get(row.parent)
			// 		if (parent) {
			// 			padding.push(parent.paddingLeft + 24)
			// 		} else {
			// 			padding.push(0)
			// 		}
			// 	}
			// }
			// return padding
		}

		// 监听传入的表头信息进行格式划分
		watch(
			[columns, tableSize.width, colunmMinWidth, checkbox],
			([columns, tableWidth, colunmMinWidth, checkbox]) => {
				if (!tableWidth) return

				let result = getGroupColumns(columns, dataColumnMap)
				// 设置表头的显示选中状态
				setChecked(result.levelGroupColumns)
				// 计算单个单元格的宽度
				const avg = computedAvgWidth(result.lastLevelColumns, tableWidth, checkbox ? checkboxWidth : 0)
				// 计算所有列的宽度
				setColsWidth(result.lastLevelColumns, avg, colunmMinWidth)
				// 计算所有固定列的定位
				setColsFixed(result.levelGroupColumns, checkbox ? checkboxWidth : 0)
				// 计算所有的纵向合并
				setRowSpan(result.levelGroupColumns)
				// 计算所有的横向合并
				setColSpan(result.levelGroupColumns)

				lastLevelColumns.value = result.lastLevelColumns
				groupColumns.value = result.groupColumns
				levelGroupColumns.value = result.levelGroupColumns
				showlastLevelColumns.value = result.lastLevelColumns.filter(item => GetShowOfColumn(item))

				// 根据最后一级计算是否有左边的锁定列
				if (showlastLevelColumns.value.find(item => item.fixed === 'left' && GetShowOfColumn(item))) {
					hasFixedLeft.value = true
				} else {
					hasFixedLeft.value = false
				}
			},
			{ immediate: true, deep: true }
		)

		// 监听外部传入的表格数据对数据类型进行处理
		watch(
			[dataSource, lineHeight],
			([dataSource, lineHeight]) => {
				tableDataSource.value = Array.from(
					getGroupRows(
						dataSource,
						dataSourceMap.value,
						dataSrouceLevelFoldingMap.value,
						dataSrouceLevelCheckMap.value,
						lineHeight
					)
				)

				// 根据每级的复选状态和展开收起状态计算树形表格每个层级的间距
				getLevelPaddingLeft(dataSrouceLevelFoldingMap.value, dataSrouceLevelCheckMap.value)
				// 对计算完后的数据进行备份（用于还原默认排序）
				tableDataSourceBak.value = [...tableDataSource.value]
			},
			{ immediate: true, deep: true }
		)

		// 选中事件的触发
		const emitCheckedChange = (items: Row[]) => {
			const res = {
				// 当前操作的行
				items,
				// 已经选中的行
				selecteds: Array.from(dataSourceMap.value.values()).filter(
					item => item.checked === CheckboxState.checked
				),
				// 子集
				dataParent: Array.from(dataSourceMap.value.values()).filter(item => !item.parent)
			}

			emit('checkedChange', res)

			return res
		}

		// 重新计算表头
		const reInitTableHeaderColumns = () => {
			// 单行表格改变表头列排序的时候需要统一
			if (levelGroupColumns.value.length === 1) {
				lastLevelColumns.value = groupColumns.value
				levelGroupColumns.value[0] = lastLevelColumns.value
			}
			// 计算单个单元格的宽度
			const avg = computedAvgWidth(lastLevelColumns.value, tableSize.width.value, checkbox.value ? 48 : 0)
			// 计算所有列的宽度
			setColsWidth(lastLevelColumns.value, avg, colunmMinWidth.value)
			// 计算所有固定列的定位
			setColsFixed(levelGroupColumns.value, checkbox.value ? 48 : 0)
			// 计算所有的纵向合并
			setRowSpan(levelGroupColumns.value)
			// 计算所有的横向合并
			setColSpan(levelGroupColumns.value)

			showlastLevelColumns.value = lastLevelColumns.value.filter(item => GetShowOfColumn(item))

			// 根据最后一级计算是否有左边的锁定列
			if (showlastLevelColumns.value.find(item => item.fixed === 'left' && GetShowOfColumn(item))) {
				hasFixedLeft.value = true
			} else {
				hasFixedLeft.value = false
			}

			tbodyKey.value++
		}

		provide('reInitTableHeader', reInitTableHeaderColumns)

		// 计算当前表头是否为选中状态
		const headerCheckState = computed(() => {
			// 根据子集计算全部的选中状态
			const state = computedCheckStateByRows(tableDataSource.value)

			return state
		})

		// 恢复滚动条的位置
		const resetScrollbar = () => {
			scroll({ scrollLeft: 0 })
			refScrollbar?.value?.setScrollTop(0)
			refScrollbar?.value?.setScrollLeft(0)
		}

		// 表头复选框改变
		const headerCheckChange = (checkState?: CheckboxState) => {
			// 禁用复选的时候不做处理
			if (disableSelectAll.value) return
			// 计算新的状态
			const state = checkState || getChangeCheckState(headerCheckState.value)
			// 改变所有子集的状态
			DeepChildren((item: Row) => {
				// 禁用的行不进行处理
				if (!item.disable) {
					item.checked = state
				}
			}, tableDataSource.value)

			emitCheckedChange(Array.from(dataSourceMap.value.values()))
		}

		// 表格体复选框改变
		const RowCheckChange = (row: Row) => {

			let rows = []
			// 如果当前勾选的内容是多个合并则的对所有合并的行进行处理
			const merge = mergeRelation.get(row)
			// 如果是多个合并的则返回所有的内容
			if (merge && Array.isArray(merge) && merge.length) {
				rows = merge
			} else {
				rows.push(row)
			}

			const result = []

			for (const row of rows) {
				if (props.treeLinkage) {
					// 上下级联动取出所有的子级
					const items = linkageChangeCheckState(row, undefined, false)
					result.push(...items)
				} else {
					// 点击当前行
					changeCheckState(row)
					result.push(row)
				}
			}
			// 触发所有的返回回调
			emitCheckedChange(result as any)
		}

		// 表格的排序改变
		const tableSortChange = (col: Column, state: SortOrder) => {
			emit('sortChange', {
				col,
				state
			})

			// 无改变时不进行触发
			if (col.sortOrder === state) return

			// 如果有传入对应得回调则进行对应得回调
			if (col.sortCallBack) {
				tableDataSource.value = col.sortCallBack(col, state, tableDataSource.value)
			} else {
				// 默认排序恢复当前的排序
				if (state === SortOrder.default) {
					tableDataSource.value = [...tableDataSourceBak.value]
				} else {
					const deepSort = (rows: Row[]) => {
						return rows.sort((a, b) => {
							if (state === SortOrder.ascend) {
								return a[col.dataIndex] - b[col.dataIndex]
							} else {
								return b[col.dataIndex] - a[col.dataIndex]
							}
						})
					}

					const deepMap = (rows: Row[]) => {
						for (const row of rows) {
							if (row.children) {
								row.children = deepMap(row.children)
							}
						}

						return deepSort(rows)
					}

					// 进行排序
					tableDataSource.value = deepMap(tableDataSource.value)
				}
			}

			// 强制更新对应得虚拟列表
			sortKey.value = col?.dataIndex + state

			// 修改当前的排序状态
			col.sortOrder = state
			// 清空其他的排序
			showlastLevelColumns.value.forEach(column => {
				if (col !== column) {
					if (column.sortOrder === SortOrder.default) return
					column.sortOrder = SortOrder.default
				}
			})
		}

		// 计算两边是否显示阴影
		const computedSrollArrived = () => {
			if (refScrollbar.value) {
				const el = refScrollbar.value.boxRef
				if (el) {
					// 滚动至右边
					const arriveRight = (el.scrollWidth - el.scrollLeft - el.clientWidth) >>> 0

					const lastLeft = showlastLevelColumns.value.filter(col => col.fixed === 'left').at(-1)
					const firstRight = showlastLevelColumns.value.filter(col => col.fixed === 'right').at(0)
					if (lastLeft) {
						lastLeft.scrollLeft = el.scrollLeft > 0
					}

					if (firstRight) {
						firstRight.scrollRight = arriveRight > 0
					}
				}
			}
		}

		const scroll = ({ scrollLeft }: { scrollLeft: number }) => {
			if (typeof scrollLeft !== 'undefined') {
				// 同步滚动条
				if (refHeader.value) {
					refHeader.value.scrollLeft = scrollLeft
				}

				if (refBody.value) {
					refBody.value.scrollLeft = scrollLeft
				}

				computedSrollArrived()
			}
		}

		const zIndex = useZIndex().nextZIndex();

		// 复现的弹窗
		const renderTooltips = () => {
			const click = () => {
				headerCheckChange(CheckboxState.uncheck)
			}

			// const index = useZIndex().nextZIndex();

			// 弹窗对应的变量
			let tooltipStyle: CSSProperties | null = null

			if (props.tooltipPosition === 'absolute') {
				// 弹窗对应的变量
				tooltipStyle = {
					position: 'absolute',
					bottom: `cacl(-100% - 8px)`,
					left: 0,
					width: `${tableSize.width.value}px`,
					// zIndex: useZIndex().nextZIndex()
					zIndex
				}
			} else {
				if (refTable.value) {
					const rect = refTable.value.getBoundingClientRect()

					// 弹窗对应的变量
					tooltipStyle = {
						position: 'fixed',
						top: `${rect.top}px`,
						left: `${rect.left}px`,
						width: `${rect.width}px`,
						transform: 'translateY(calc(-100% - 8px))',
						zIndex
					}
				}
			}

			return props.tooltipPosition === 'absolute' ? (
				<div key={checkeds.value.length} style={tooltipStyle} class="meri-table-tooltips">
					<span>{slots.tooltip ? slots.tooltip({ checkeds: checkeds.value }) : null}</span>
					<span class="meri-table-tooltips—cancel" onClick={click}>
						取消选择
					</span>
				</div>
			) : (
				<Teleport to={'body'}>
					<div class={getTeleportScopeClass.value}>
						<div key={checkeds.value.length} style={tooltipStyle} class="meri-table-tooltips">
							<span>{slots.tooltip ? slots.tooltip({ checkeds: checkeds.value }) : null}</span>
							<span class="meri-table-tooltips—cancel" onClick={click}>
								取消选择
							</span>
						</div>
					</div>
				</Teleport>
			)
		}

		/**
		 * 渲染表格列的宽度
		 * @param columns 最后的一列
		 * @param checkbox 是否需要设置复选框
		 * @returns
		 */
		const colgroup = (isHeader = false) => {
			/**
			 *
			 * 表格允许复选的情况下,需要支持隐藏头部的复选框， 导致Table Header 和 Body 中渲染的 col 可能数量不一致
			 */
			let width = 0
			if (isHeader && checkbox.value && !showHeaderCheckbox) {
				width = 48
			}

			// 获取对应得矩形
			return (
				<colgroup>
					{/* 如果设置的复现需要额外渲染复选的格子 */}
					{(isHeader ? showHeaderCheckbox : checkbox.value) ? <col style={GetStyleOfColWidth()}></col> : null}
					{/* 正常渲染列 */}
					{showlastLevelColumns.value.map((col, index, content) => (
						<col style={GetStyleOfCol(col, index === content.length - 1, !index ? width : 0)}></col>
					))}
				</colgroup>
			)
		}

		// 渲染表头中的复选框
		const renderHeaderCheckBox = () => {
			const style: CSSProperties = {
				paddingLeft: 1,
				cursor: disableSelectAll.value ? 'not-allowed' : 'pointer'
			}
			if (hasFixedLeft.value) {
				style.left = 0
			}

			// 为了跟下面列中的复选框对其
			const CheckBoxStlye = {
				paddingLeft: '11px',
				display: 'flex',
				justifyContent: 'center',
				alignItems: 'center'
			}

			// 全部是是否可选(默认取外部传入)
			let disabled = disableSelectAll.value
			// 再通过计算当前表格内容是否包含能选择的行
			const canSelectRows = tableDataSource.value.filter(row => !row.disable)
			// 如果没有能选择的项则强制表头不能选中
			if (!canSelectRows.length) {
				disabled = true
			}

			const checkbox = () => {

				const box = <CheckBox
					disabled={disabled}
					onClick={() => headerCheckChange()}
					modelValue={headerCheckState.value}
				></CheckBox>

				if (disableSelectAllText.value && disableSelectAll.value) {
					return <Popover content={disableSelectAllText.value} theme='dark' show-arrow={false} trigger="hover" placement="top">
						{box}
					</Popover>
				}
				return box;
			}

			return props.checkbox ? (
				<th
					onClick={() => headerCheckChange()}
					style={style}
					rowspan={levelGroupColumns.value.length}
					class="meri-table-element-th operate checkbox-cell"
				>
					<div style={CheckBoxStlye}>
						{checkbox()}
					</div>
				</th>
			) : null
		}

		/**
		 * 渲染表头列的内容
		 * @param col 当前列对象
		 * @param index 当前列的索引
		 * @param showHeaderCheckbox 是否要隐藏头部的复选框
		 * @returns 头部列的内容
		 */
		const renderColumn = (col: Column, index: number, showHeaderCheckbox: boolean) => {
			// 点击一列进行排序
			const sort = () => {
				if (!col.sorter) return

				const sortOrderState = getSortState(col.sortOrder)
				// 调用父级得回调
				tableSortChange(col, sortOrderState)
			}

			const classList: string[] = ["meri-table-header-cell-text"]

			const style: CSSProperties = {
				padding: props.size === 'small' ? '4px 0' : '9px 0'
			};


			if (col.ellipsis) classList.push('text-overflow')

			// 单元格上的样式
			const thClassList = GetScrollClass(col, ['meri-table-element-th', col.sorter ? 'operate' : ''])

			const bind = { theme: 'darkTransparent', 'mouse-leave-delay': 30000 }

			// 如果需要使用表格整体的复选框，并且需要隐藏表头的复选框则需要去掉对应得left值
			let leftValue = col.left
			if (props.checkbox && !props.showHeaderCheckbox && col.left) {
				leftValue = col.left - checkboxWidth
			}

			const headerFun = () => {
				return (
					<>
						{props.allExpand && !index ? allExpand() : null}
						<span class={classList} style={style} v-ellipsis={bind}>
							{col.title}
						</span>
						{/* 标题描述 */}
						{col.desc ? (
							<div class="meri-table-header-cell-icon">
								<Popover content={col.desc} popover-class={'meri-table-header-cell-icon-popover'} theme="darkTransparent" show-arrow={true}>
									{/* 修改动态组件 */}
									{h(
										resolveDynamicComponent(
											meriIcon[col.descIcon || 'IconMeriComponentDialogLinear']
										) as string,
										{
											size: 14
										}
									)}

									{/* <IconMeriComponentArrowRight></IconMeriComponentArrowRight> */}
								</Popover>
							</div>
						) : null}
					</>
				)
			}
			return (
				<th
					class={thClassList}
					style={GetPositionStyle(col, leftValue)}
					onClick={sort}
					rowspan={col.rowspan}
					colspan={col.colspan}
					key={col.dataIndex}
				>
					<div class="meri-table-header-cell" style={GetTextStyle(col)}>
						{col.headerSlot && slots[col.headerSlot] ? slots[col.headerSlot]?.({...col,parent:null,children:[]}) : headerFun()}
						{/* 排序 */}
						{col.sorter ? (
							<div class="meri-table-sort">
								<span
									onClick={withModifiers(() => tableSortChange(col, SortOrder.ascend), ['stop'])}
									class={['meri-table-sort-icon', col.sortOrder === 'ascend' ? 'on' : '']}
								>
									<IconMeriComponentArrowUp size={12} />
								</span>
								<span
									onClick={withModifiers(() => tableSortChange(col, SortOrder.descend), ['stop'])}
									class={['meri-table-sort-icon', col.sortOrder === 'descend' ? 'on' : '']}
								>
									<IconMeriComponentArrowDown size={12} />
								</span>
							</div>
						) : null}
					</div>
					{/* 拖拽 */}
					{col.resizable ? (
						<TableHeaderColumnDrag tableSetChange={tableSetChange} column={col}></TableHeaderColumnDrag>
					) : null}
				</th>
			)
		}

		// 渲染表头
		const renderHeader = () => {
			return (
				<div class="meri-table-header">
					<div class="meri-table-header-scroll" ref={refHeader} onScroll={scroll as any}>
						<table class="meri-table-element" cellpadding="0" cellspacing="0">
							{/* 渲染每行的宽 */}
							{colgroup(true)}
							<thead style="position: sticky; top: 0">
								{levelGroupColumns.value.map((rows, index) => (
									<tr class="meri-table-element-tr meri-table-header-tr" key={index}>
										{
											// 第一行渲染复选框
											showHeaderCheckbox && !index ? renderHeaderCheckBox() : null
										}
										{rows.map((col, index) =>
											GetShowOfColumn(col) ? renderColumn(col, index, showHeaderCheckbox) : null
										)}
									</tr>
								))}
							</thead>
						</table>
					</div>
					{setting.value ? (
						<TableSetting
							tableSetChange={tableSetChange}
							resizable={props.resizable}
							columns={groupColumns.value}
							tbody={refBody.value}
							allExpand={props.settingAllExpand}
							onCancel={(columns: Column[]) => emit('tableSetCancel', columns)}
							onSubmit={(columns: Column[]) => emit('tableSetSumit', columns)}
							onReset={(columns: Column[]) => emit('tableSetReset', columns)}
							confirmText={props.settingConfirmText}
							cancelText={props.settingCancelText}
						></TableSetting>
					) : null}
				</div>
			)
		}

		// 渲染表格中的复选框
		const renderBodyCheckBox = (row: Row, rowIndex: number) => {
			// 判断是否需要定位
			const style: CSSProperties = {
				// position: 'absolute',
				// top: 0,
				// bottom: 0,
				height: 'auto'
			}
			if (hasFixedLeft.value) {
				// style.position = 'sticky'
				style.left = 0
				delete style.top
				delete style.bottom
				delete style.height
			}

			let rowspan = 1
			if (lastLevelColumns.value[0]) {
				const merge = GetMergeAttrs(row, lastLevelColumns.value[0], rowIndex, 0, props.mergeMethod, true)

				rowspan = merge.rowspan
				// 如果要合并复现框则创建合并的关系用于勾选的时候选中所有的对象
				if (rowspan > 1) {
					const index = tableDataSource.value.indexOf(row)
					mergeRelation.set(row, tableDataSource.value.slice(index, index + rowspan))
				}

				if (!rowspan) {
					return null
				}
			}

			return props.checkbox ? (
				<td rowspan={rowspan} colspan={1} style={style} class="meri-table-element-td meri-table-checkbox">
					{row.disable && row.checkDisableTip ? (
						<Popover show-arrow={false} content={row.checkDisableTip} theme="darkTransparent">
							<CheckBox
								disabled={row.disable}
								onChange={() => RowCheckChange(row)}
								modelValue={row.checked}
							></CheckBox>
						</Popover>
					) : (
						<CheckBox
							disabled={row.disable}
							onChange={() => RowCheckChange(row)}
							modelValue={row.checked}
						></CheckBox>
					)}
				</td>
			) : null
		}

		/**
		 * 渲染表格体中的单元格
		 * @param row 当前行
		 * @param col 当前列
		 * @param index 当前第几列
		 * @returns 单元格Vnode
		 */
		const renderBodyRowCell = (row: Row, col: Column, rowIndex: number, colIndex: number) => {
			const textStyle = GetTextStyle(col)

			const paddingLeftStyle = colIndex
				? {}
				: GetTreePaddingLeftStyle(
					row,
					dataSrouceLevelPaddingLeft.value,
					dataSrouceLevelFoldingMap.value,
					dataSrouceLevelCheckMap.value
				)

			const merge = GetMergeAttrs(row, col, rowIndex, colIndex, props.mergeMethod)

			let { rowspan, colspan } = merge

			if (!rowspan || !colspan) {
				return null
			}
			// 当前表格的样式集合
			let classList = GetScrollClass(col, ['meri-table-element-td'])
			let id = undefined
			// 如果需要单独计算每个单元格的样式则添加对应单元格样式
			if (isFunction(props.cellClassNameFn)) {
				// 合并自定义的样式
				const customClassList = props.cellClassNameFn(row, col)

				if (Array.isArray(customClassList)) classList = classList.concat(customClassList)
			}
			if (isFunction(props.cellIdFn)) {
				id = props.cellIdFn(row, col)
			}
			// 当前表格的内联样式
			let style = Object.assign(textStyle, paddingLeftStyle, GetPositionStyle(col))
			// 当前td 标签的样式
			let tdStyle: CSSProperties = GetPositionStyle(col)

			if (isFunction(props.cellStyleFn)) {
				tdStyle = Object.assign({}, tdStyle, props.cellStyleFn(row, col))
			}

			// 最后展示的值
			const value = props.formatter ? props.formatter(row, col, rowIndex, colIndex) : row[col.dataIndex]

			return (
				<td rowspan={rowspan} colspan={colspan} class={classList} style={tdStyle} key={col.dataIndex} id={id}>
					<div class="meri-table-body-cell" style={style}>
						{/* 渲染对应的下拉 */}
						{!colIndex && Array.isArray(row.children) ? renderBodyRowCellArrow(row) : null}
						{/* 渲染当行数据的复现框 */}
						{!colIndex && row.checkbox ? (
							<div class="meri-table-body-cell-checkbox">
								<CheckBox onChange={() => RowCheckChange(row)} modelValue={row.checked}></CheckBox>
							</div>
						) : null}
						{
							// 每个列信息的渲染
							slots[col.dataIndex] ? (
								slots[col.dataIndex]!(row)
							) : (
								<div
									class={col.textNotEllipsis ? 'meri-table-body-cell-title-wrap' : 'meri-table-body-cell-title-ellipsis'}
									v-ellipsis={{
										theme: 'darkTransparent',
										class: 'meri-table-body-cell-title-tips-back',
									}}
									style={
										{
											padding: props.size === Size.small ? '7px 0' : '13px 0'
										}
									}
								>
									{isNotEmpty(value) ? value : props.emptyText}
								</div>
							)
						}
					</div>
					{col.resizable && props.columnLine ? (
						<TableHeaderColumnDrag tableSetChange={tableSetChange} column={col}></TableHeaderColumnDrag>
					) : null}
				</td>
			)
		}

		// 行点击事件
		const rowClick = (e: Event, row: Row) => {
			emit('rowClick', e, row)
		}

		// 展开收起事件
		const toggleOpen = (e: Event, row: Row) => {
			// 阻止冒泡
			e.stopPropagation()
			arrowChange(row)
			// 展开收起的回调
			emit('expandChange', e, row.open, row)
		}

		// 展开收起变化
		const arrowChange = (row: Row) => {
			row.open = !row.open

			const oldSize = row.size!
			// 通过子级控制当前行的高度
			DeepChildren(
				(item, parent) => {
					item.size = item.height

					if (parent && parent.size) {
						if (row.open) {
							parent.size += item.height!
						} else {
							parent.size -= item.height!
						}
					}
				},
				row.children,
				row,
				false
			)

			// 计算出变化的差距
			const changeLen = row.size! - oldSize
			// 修改父级对应得高度
			DeepParent(row, (parent, item) => {
				if (parent && parent.size) {
					// 减去之前的高度
					parent.size += changeLen
				}
			})
		}

		// 渲染展开收齐图标
		const renderBodyRowCellArrow = (row: Row) => {
			// 如果增在加载中则显示加载状态
			if (row.loading) {
				return loading(row.loading)
			}

			return (
				<div class="meri-table-body-arrow meri-table-body-arrow-hover" onClick={e => toggleOpen(e, row)}>
					{row.open ? <IconMeriComponentArrowDown size={24} /> : <IconMeriComponentArrowRight size={24} />}
				</div>
			)
		}

		const allExpandStateComputed = computed({
			get() {
				for (const [id, row] of dataSourceMap.value.entries()) {
					if (!row.open) {
						return false
					}
				}

				return true
			},
			set(bool: boolean) {
				// 修改所有行的展开收起状态
				for (const [id, row] of dataSourceMap.value.entries()) {
					row.open = bool
				}
			}
		})

		const allExpand = () => {
			return (
				<div
					class="meri-table-body-arrow meri-table-body-arrow-hover"
					onClick={() => (allExpandStateComputed.value = !allExpandStateComputed.value)}
				>
					{allExpandStateComputed.value ? (
						<IconMeriComponentArrowDown size={24} />
					) : (
						<IconMeriComponentArrowRight size={24} />
					)}
				</div>
			)
		}

		const renderBodyRow: (row: Row, rowIndex: number) => VNode = (row: Row, rowIndex: number) => {
			let rowClass = ['meri-table-element-tr', 'meri-table-body-tr']

			
			const isLastStage = !row.children || (row.children && row.children.length === 0)
			if(props.lastStageGray && isLastStage && row.level){
				rowClass.push('meri-table-body-tr-last-stage-gray')
			}

			// 如果有自定义样式则添加
			if (props.rowClassName) {
				const customRowClass = props.rowClassName(row, rowIndex)
				if (customRowClass) {
					rowClass.push(customRowClass)
				}
			}

			// 如果当前行高亮则添加对应得高亮样式
			if (props.activeRows?.includes(row.id)) {
				rowClass.push('meri-table-body-tr-active')
			}

			return (
				<>
					<tr class={rowClass} key={row.id} onClick={e => rowClick(e, row)}>
						{row.slot && slots.row ? (
							slots.row({ row, index: rowIndex })
						) : (
							<>
								{
									// 第一行渲染复选框
									checkbox.value ? renderBodyCheckBox(row, rowIndex) : null
								}
								{showlastLevelColumns.value.map((col, colIndex) =>
									renderBodyRowCell(row, col, rowIndex, colIndex)
								)}
							</>
						)}
					</tr>
					{Array.isArray(row.children) && row.open
						? row.children.map((row: Row, rowIndex) => renderBodyRow(row, rowIndex))
						: null}
				</>
			)
		}

		// 渲染表格体
		const renderBody = () => {
			const classList = ['meri-table-element']

			if (props.evenColor) {
				classList.push('table-even')
			}

			return (
				<div class="meri-table-body" ref={refBody}>
					<Scrollbar onScroll={scroll} ref={refScrollbar}>
						<table class={classList} cellpadding="0" cellspacing="0">
							{/* 渲染每行的宽 */}
							{colgroup(false)}
							<tbody key={tbodyKey.value}>
								{tableDataSource.value.map((row, rowIndex) => renderBodyRow(row, rowIndex))}
							</tbody>
						</table>
					</Scrollbar>
				</div>
			)
		}

		/**
		 * 将表格内容滚动到对应的行，支持树形表格
		 * @param id 对象ID
		 */
		const scrollToById = (id: string) => {
			let finded = false
			// 获取每行高度
			let line_height = lineHeight.value
			let TopHeight = 0
			const deep = (list: Row[]) => {
				// 没有找到之前才进行递归
				for (const item of list) {
					if (!finded) {
						if (item.id != id) {
							if (item.children && item.children.length && item.open) {
								deep(item.children)
							}
							TopHeight += line_height
						} else {
							// 找到之后停止递归
							finded = true
						}
					}
				}
			}
			// 在列表中进行查找
			deep(tableDataSource.value)
			if (refScrollbar.value) {
				refScrollbar.value.setScrollTop(TopHeight)
			}
		}

		// 对外暴露的对象
		expose({
			lastLevelColumns,
			showlastLevelColumns,
			levelGroupColumns,
			groupColumns,
			dataSourceMap,
			tableDataSource,
			checkeds,
			headerCheckState,
			headerCheckChange,
			RowCheckChange,
			tableSortChange,
			arrowChange,
			resetScrollbar,
			refScrollbar,
			scrollToById
		})

		return () => {
			nextTick(() => {
				computedSrollArrived()
			})

			return (
				<div class={tableClassList} style={cssVars} ref={refTable}>
					{/* 复现的弹窗 */}
					{checkeds.value.length && slots.tooltip ? renderTooltips() : null}

					{/* 渲染表头 */}
					{renderHeader()}
					{/* 表格体 */}
					{tableDataSource.value.length === 0 ? (
						<div class="meri-table-body-nodata" ref={refBody}>
							{slots.nodata ? (
								slots.nodata()
							) : (
								<m-illustration
									title="暂无数据"
									class="meri-table-nodata-icon"
									type="noContent"
								></m-illustration>
							)}
						</div>
					) : (
						renderBody()
					)}
				</div>
			)
		}
	}
})
export default Table
