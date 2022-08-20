import { defineComponent, h, ref, PropType, computed, provide, InjectionKey, Ref, toRefs, watch, reactive, VNode, Teleport, CSSProperties } from 'vue';
import tableProps, { Column, Fixed, Row, SortOrder } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { computedCheckStateByRows, DeepChildren, getChangeCheckState, getGroupColumns, getGroupRows, GetStyleVarsBySize, linkageChangeCheckState, computedAvgWidth, setColsWidth, setColsFixed, GetStyleOfCol, setRowSpan, setColSpan } from './utils';
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { intersection } from "lodash";
import { useElementBounding, useElementSize, useScroll, useVirtualList } from '@vueuse/core';
import TableHeaderColumn from './TableHeaderColumn';
import TableRowCell from './TableRowCell';
import { RecycleScroller } from 'vue-virtual-scroller'
import CheckBox from "../../checkbox/index";
import TableSetting from './TableSetting';

// 当前高亮的行数
export const lineNumberOn: InjectionKey<string> = Symbol()


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: ["update:defaultCheckeds", "update:columns", "orderChange"],
    setup(props, { slots, attrs, emit }) {

        let {
            columns,
            dataSource,
            colunmMinWidth,
            checkbox,
            setting,
            dragColumn
        } = toRefs(props);

        // 表格容器
        const refTable = ref<HTMLDivElement>();
        // 头部视图
        const refHeader = ref<HTMLDivElement>();
        // 头部容器
        const refHeaderContainer = ref<HTMLDivElement>();
        // 排序的Key
        const sortKey = ref("");
        // 计算有左边的固定列 （因为单靠样式无法根据后面判断前面的样式）
        const hasFixedLeft = ref(false);
        // 内容容器
        const refBody = ref<HTMLDivElement>();
        // 虚拟表格
        const refVirtualScroll = ref<HTMLDivElement>();
        // 当前表格的尺寸
        const tableSize = useElementBounding(refTable)
        // 获取公用的变量
        const cssVars = GetStyleVarsBySize(props);

        const lienHeight = computed(() => {
            return props.size === "small" ? 28 : 38;
        })

        // 对列进行扁平化处理
        const dataColumnMap = reactive(new Map<string, Column>());
        // 取最末级的列集合
        const lastLevelColumns = ref<Column[]>([]);
        // 表格状的结合
        const levelGroupColumns = ref<Column[][]>([]);
        // 完善列信息
        const groupColumns = ref<Column[]>([]);
        // 当前的表格数据(对树形数据进行扁平化)
        const dataSourceMap = ref<Map<string, Row>>(new Map());
        // 当前的表格数据
        const tableDataSource = ref<Row[]>([]);
        // 当前表格中已经被选中的对象
        const checkeds = computed(() => {

            const total = [];
            for (const [id, row] of dataSourceMap.value.entries()) {

                if (row.checked === CheckboxState.checked) {
                    total.push(row)
                }
            }
            return total;
        })
        // 监听传入的表头信息进行格式划分
        watch(
            [columns, tableSize.width, colunmMinWidth, checkbox, lienHeight],
            ([columns, tableWidth, colunmMinWidth, checkbox, lienHeight]) => {
   
                if (!tableWidth) return;
                let result = getGroupColumns(
                    columns,
                    dataColumnMap
                );
                // 计算单个单元格的宽度
                const avg = computedAvgWidth(result.lastLevelColumns, tableWidth, checkbox ? 48 : 0);
                // 计算所有列的宽度
                setColsWidth(result.lastLevelColumns, avg, colunmMinWidth);
                // 计算所有固定列的定位
                setColsFixed(result.levelGroupColumns, checkbox ? 48 : 0);
                // 计算所有的纵向合并
                setRowSpan(result.levelGroupColumns);
                // 计算所有的横向合并
                setColSpan(result.levelGroupColumns);

                lastLevelColumns.value = result.lastLevelColumns;
                groupColumns.value = result.groupColumns;
                levelGroupColumns.value = result.levelGroupColumns;

                // 根据最后一级计算是否有左边的锁定列
                if (result.lastLevelColumns.find(item => item.fixed === "left" && item.show)) {
                    hasFixedLeft.value = true;
                } else {
                    hasFixedLeft.value = false;
                }

            },
            { immediate: true, deep: true }
        );

        // 监听外部传入的表格数据对数据类型进行处理
        watch([dataSource, lienHeight], ([dataSource, lienHeight]) => {
            tableDataSource.value = Array.from(getGroupRows(dataSource, dataSourceMap.value, lienHeight));
        }, { immediate: true, deep: true })

        // 重新计算表头
        const reInitTableHeaderColumns = (columns: Column[]) => {
            /**
             * 获取对应的列
             * 因为表格中所有的列进行都是通过props.colums 计算后克隆后得到的值，width 已经被修改过，不能当成计算的依据
             * 只能通过修改外部的props 重新进行计算， 涉及到部分列的显隐，所以整体表格的宽度都要重新进行计算
             */
            let result = getGroupColumns(
                columns,
                dataColumnMap
            );
            // 计算单个单元格的宽度
            const avg = computedAvgWidth(result.lastLevelColumns, tableSize.width.value, checkbox.value ? 48 : 0);
            // 计算所有列的宽度
            setColsWidth(result.lastLevelColumns, avg, colunmMinWidth.value);
            // 计算所有固定列的定位
            setColsFixed(result.levelGroupColumns, checkbox.value ? lienHeight.value : 0);

            lastLevelColumns.value = result.lastLevelColumns;
            groupColumns.value = result.groupColumns;
            levelGroupColumns.value = result.levelGroupColumns;

            // 根据最后一级计算是否有左边的锁定列
            if (result.lastLevelColumns.find(item => item.fixed === "left" && item.show)) {
                hasFixedLeft.value = true;
            } else {
                hasFixedLeft.value = false;
            }

        }

        provide("reInitTableHeader", reInitTableHeaderColumns)

        // 计算当前表头是否为选中状态
        const headerCheckState = computed(() => {
            // 根据子集计算全部的选中状态
            const state = computedCheckStateByRows(tableDataSource.value);

            return state;
        })

        // 表头复选框改变
        const headerCheckChange = (checkState: CheckboxState) => {
            // 计算新的状态
            const state = checkState || getChangeCheckState(headerCheckState.value);
            // 改变所有子集的状态
            DeepChildren((item: Row) => {
                item.checked = state;
            }, tableDataSource.value)
        }

        // 表格体复选框改变
        const RowCheckChange = (row: Row) => {
            // 上下级联动
            linkageChangeCheckState(row);
            // 点击当前行
            // changeCheckState(row);
        }

        // 表格的排序改变
        const tableSortChange = (col: Column, state: SortOrder) => {

            // 无改变时不进行触发
            if (col.sortOrder === state) return;

            // 如果有传入对应得回调则进行对应得回调
            if (col.sortCallBack) {
                tableDataSource.value = col.sortCallBack(col, state, tableDataSource.value);
            } else {
                // 默认排序恢复当前的排序
                if (state === SortOrder.default) {
                    tableDataSource.value = Array.from(getGroupRows(dataSource.value, dataSourceMap.value, lienHeight.value));
                } else {

                    const deepSort = (rows: Row[]) => {
                        return rows.sort((a, b) => {
                            if (state === SortOrder.ascend) {
                                return a[col.dataIndex] - b[col.dataIndex];
                            } else {
                                return b[col.dataIndex] - a[col.dataIndex];
                            }
                        });
                    }

                    const deepMap = (rows: Row[]) => {

                        for (const row of rows) {
                            if (row.children) {
                                row.children = deepMap(row.children);
                            }
                        }

                        return deepSort(rows)
                    }

                    // 进行排序
                    tableDataSource.value = deepMap(tableDataSource.value)
                }
            }

            // 强制更新对应得虚拟列表
            sortKey.value = col?.dataIndex + state;

            // 修改当前的排序状态
            col.sortOrder = state;
            // 清空其他的排序
            lastLevelColumns.value.forEach(column => {
                if (col !== column) {
                    if (column.sortOrder === SortOrder.default) return;
                    column.sortOrder = SortOrder.default;
                }
            })
        }


        const arrivedState = toRefs(useScroll(refVirtualScroll).arrivedState);

        const scrollX = (e: Event) => {

            if (e.target) {

                const { scrollLeft } = e.target as HTMLInputElement;

                // 清空阴影
                const left = lastLevelColumns.value.filter(col => col.fixed === "left").at(-1);
                const right = lastLevelColumns.value.filter(col => col.fixed === "right").at(0);

                if (left) {
                    left.scrollLeft = !arrivedState.left.value;
                }
                if (right) {
                    right.scrollRight = !arrivedState.right.value;
                }
                // 同步滚动条
                if (refHeader.value) {
                    refHeader.value.scrollLeft = scrollLeft;
                }

                if (refVirtualScroll.value) {
                    refVirtualScroll.value.scrollLeft = scrollLeft;
                }
            }
        }

        // 复现的弹窗
        const tooltips = () => {

            const click = () => {
                headerCheckChange(CheckboxState.uncheck);
            }

            const style: CSSProperties = {
                top: `${tableSize.top.value - 4}px`,
                left: `${tableSize.left.value}px`,
                width: `${tableSize.width.value}px`
            }

            return (<Teleport to="body" key={checkeds.value.length}>
                <div style={style} class="m-table-tooltips">
                    <span>
                        {slots.tooltip ? slots.tooltip({ checkeds: checkeds.value }) : null}
                    </span>
                    <span class="m-table-tooltips—cancel" onClick={click}>取消选择</span>
                </div>
            </Teleport>)
        }

        // 表格头部的复选框
        const headerCheckbox = () => {

            const style: CSSProperties = {}
            if (hasFixedLeft.value) {
                style.left = 0;
            }

            return props.checkbox ? (<div style={style} class="m-table-header-check">
                <CheckBox onClick={headerCheckChange} modelValue={headerCheckState.value}></CheckBox>
            </div>) : null
        }

        // 表头的设置列
        const headerSetting = () => {
            return props.setting ? (<TableSetting columns={lastLevelColumns.value}></TableSetting>) : null;
        }


        // 渲染每行的宽度
        const colgroup = () => {
            // 获取对应得矩形
            return (
                <colgroup>
                    {
                        lastLevelColumns.value.map(col => <col style={GetStyleOfCol(col)}></col>)
                    }
                </colgroup>
            )
        }

        // 渲染表头
        const header = () => {
            return (<div class="meri-table-header">
                <table class="meri-table-element" cellpadding="0" cellspacing="0">
                    {/* 渲染每行的宽 */}
                    {colgroup()}
                    <thead style="position: sticky; top: 0">
                        {
                            levelGroupColumns.value.map((rows, index) => <tr class="meri-table-element-tr" key={index}>
                                {
                                    rows.map(col => <th class="meri-table-element-th" rowspan={col.rowspan} colspan={col.colspan} key={col.dataIndex}>  {col.title}</th>)
                                }
                            </tr>)
                        }
                    </thead>
                </table>
            </div>)
        }

        const body = () => {
            return (<div class="meri-table-body">
                <table cellpadding="0" cellspacing="0">
                    {/* 渲染每行的宽 */}
                    {colgroup()}
                    <tbody>
                        {
                            tableDataSource.value.map((row) => <tr key={row.id}>
                                {
                                    lastLevelColumns.value.map(col => <td key={col.dataIndex}>
                                        123
                                    </td>)
                                }
                            </tr>)
                        }
                    </tbody>
                </table>
            </div>)
        }

        console.log(levelGroupColumns.value);

        return () => {
            return (
                <div class="meri-table" ref={refTable}>
                    {/* 渲染表头 */}
                    {
                        header()
                    }
                    {
                        body()
                    }
                </div>
            )
        }


        // return () => {

        //     return (
        //         <table class='m-table' style={cssVars} ref={refTable}>
        //             {/* 复现的弹窗 */}
        //             {(checkeds.value.length && slots.tooltip) ? tooltips() : null}

        //             {/* 渲染列宽信息 */}
        //             {
        //                 renderColGroup()
        //             }
        //             {/* 表头 */}
        //             <div class='m-table-header'>
        //                 {/* 表头窗口 */}
        //                 <div class='m-table-viewport m-table-header-viewport' ref={refHeader} onScroll={scrollX}>
        //                     {
        //                         // 表头的复选框
        //                         headerCheckbox()
        //                     }
        //                     {/* 整体宽度 */}
        //                     <div class="m-table-viewport-container" ref={refHeaderContainer}>
        //                         {/* 循环切割的部分 levelGroupColumns */}
        //                         {
        //                             levelGroupColumns.value.map((columns, index) => (<TableHeader tableSortChange={tableSortChange} index={index} setting={setting.value} dragColumn={dragColumn.value} columns={columns}></TableHeader>))
        //                         }
        //                     </div>
        //                     {
        //                         headerSetting()
        //                     }
        //                 </div>
        //             </div>

        //             {/* 表体 */}
        //             <tbody class="m-table-body" ref={refBody} >
        //                 {
        //                     tableDataSource.value.map(item => <TableRow key={item.id} RowCheckChange={RowCheckChange} checkbox={props.checkbox} columns={lastLevelColumns.value} fixed={hasFixedLeft.value} row={item}>
        //                         {{ ...slots }}
        //                     </TableRow>)
        //                 }
        //             </tbody>
        //         </ table>
        //     )
        // }
    }
})
export default Table;