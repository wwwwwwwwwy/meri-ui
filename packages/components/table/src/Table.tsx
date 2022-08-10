import { defineComponent, h, ref, PropType, computed, provide, InjectionKey, Ref, toRefs, watch, reactive, VNode } from 'vue';
import tableProps, { Column, Fixed, Row, SortOrder } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { changeCheckState, computedCheckStateByRows, DataSrouceItem2Row, DeepChildren, getChangeCheckState, getGroupColumns, getGroupRows, GetLastLevelColumns, GetStyleVarsBySize, initFixedValue, linkageChangeCheckState } from './utils';
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { intersection } from "lodash";
import { useElementSize, useVirtualList } from '@vueuse/core';
import TableHeaderColumn from './TableHeaderColumn';
import TableRowCell from './TableRowCell';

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
            colunmMinWidth
        } = toRefs(props);

        // 表格容器
        const refTable = ref<HTMLDivElement>();
        // 头部容器
        const refHeader = ref<HTMLDivElement>();
        // 内容容器
        const refBody = ref<HTMLDivElement>();
        // 当前表格的尺寸
        const tableSize = useElementSize(refTable)
        // 获取公用的变量
        const cssVars = GetStyleVarsBySize(props.size);
        // 当前实现固定的阴影
        const shadows = ref<(string | boolean)[]>([]);
        // 当前高亮的行
        const lineNumberOnId = ref<string>("");
        provide<Ref<string>>("lineNumberOnId", lineNumberOnId);
        // 对列进行扁平化处理
        const dataColumnMap = reactive(new Map<string, Column>());
        // 取最末级的列集合
        const lastLevelColumns = ref<Column[]>([]);
        // 完善列信息
        const groupColumns = ref<Column[]>([]);
        // 需要动态计算的单元格数量
        const flexWidthNumber = ref(0);
        // 当前的表格数据(对树形数据进行扁平化)
        const dataSourceMap = ref<Map<string, Row>>(new Map());
        // 当前的表格数据
        const tableDataSource = ref<Row[]>([]);
        // 监听传入的表头信息进行格式划分
        watch(
            [columns, tableSize.width, colunmMinWidth],
            ([columns, tableWidth, colunmMinWidth]) => {
                if (!tableWidth) return;
                console.log("columnsChange")
                const result = getGroupColumns(
                    columns,
                    dataColumnMap,
                    tableWidth,
                    colunmMinWidth
                );

                let usedWidth = 0;
                let usedFlex = 0;
                for (const col of result.lastLevelColumns) {
                    if (col.width) {
                        usedWidth += col.width;
                    } else if (col.weight) {
                        usedFlex += col.weight || 1;
                    }
                }

                const avg = (tableWidth - usedWidth) / usedFlex;

                for (const col of result.lastLevelColumns) {
                    if (!col.width) {
                        // 给出默认的最小值
                        col.width = Math.max(props.colunmMinWidth, (col.weight || 1) * avg);
                    }
                }

                lastLevelColumns.value = result.lastLevelColumns;
                groupColumns.value = result.groupColumns;
                flexWidthNumber.value = result.flexWidthNumber;


            },
            { immediate: true, deep: true }
        );

        // 监听外部传入的表格数据对数据类型进行处理
        watch(dataSource, (dataSource) => {
            console.log("getGroupRows");
            tableDataSource.value = Array.from(getGroupRows(dataSource, dataSourceMap.value));
        }, { immediate: true, deep: true })

        // 表格按照固定列进行切分
        const segmentations = computed(() => {
            // 保存切分的部分
            const segmentations: Fixed[] = [];
            const s = new Set(groupColumns.value.map(item => initFixedValue(item.fixed)));
            if (s.has("left")) segmentations.push('left');
            if (s.has("center")) segmentations.push('center');
            if (s.has("right")) segmentations.push('right');

            return segmentations;
        })

        // 计算当前表头是否为选中状态
        const headerCheckState = computed(() => {
            // 根据子集计算全部的选中状态
            const state = computedCheckStateByRows(tableDataSource.value);

            return state;
        })

        // 表头复选框改变
        const headerCheckChange = (e: CheckboxState) => {
            // 计算新的状态
            const state = getChangeCheckState(headerCheckState.value);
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
                    tableDataSource.value = Array.from(dataSource.value);
                } else {
                    // 进行排序
                    tableDataSource.value = tableDataSource.value.sort((a, b) => {
                        if (state === SortOrder.ascend) {
                            return a[col.dataIndex] - b[col.dataIndex];
                        } else {
                            return b[col.dataIndex] - a[col.dataIndex];
                        }
                    });
                }
            }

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

        // 表格宽度改变
        const tableDragChange = (col: Column, size: number) => {

            console.log("tableDragChange");

            const list = GetLastLevelColumns(props.columns);
            // 找到当前列
            const item = list.find(item => item.dataIndex === col.dataIndex);

            if (item) {
                if (col.width) {
                    item.width = col.width + size;
                }

                emit("update:columns");
            }
        }

        const scrollX = (e: Event) => {

            if (e.target) {
                const { scrollLeft, scrollWidth, offsetWidth } = e.target as HTMLInputElement;



                // 清空阴影
                shadows.value = [];
                if (scrollLeft) {
                    shadows.value.push("left")
                }
                if ((scrollLeft + offsetWidth) % scrollWidth > 2) {
                    shadows.value.push("right")
                }

                if (refHeader.value) {
                    refHeader.value.scrollLeft = scrollLeft;
                }

                if (refBody.value) {
                    refBody.value.scrollLeft = scrollLeft;
                }
            }
        }

        const { list, containerProps, wrapperProps } = useVirtualList(
            tableDataSource,
            {
                itemHeight: 38,
            },
        )


        return () => {

            return (
                <div class='m-table' style={cssVars} ref={refTable}>
                    {/* 表头 */}
                    <div class='m-table-header'>
                        {/* 表头窗口 */}
                        <div class='m-table-viewport hiddenXScrollBar' ref={refHeader} onScroll={scrollX}>
                            {/* 整体宽度 */}
                            <div class="m-table-viewport-container">
                                {/* 循环切割的部分 */}
                                {
                                    segmentations.value.map((float, index, content) => (
                                        <div key={`m-table-fix-${float}`} class={[`m-table-fix-${float}`, 'shadow']}>
                                            <TableHeader tableSortChange={tableSortChange} onCheckChange={headerCheckChange} setting={props.setting && index === content.length - 1} checkbox={props.checkbox && !index} checkboxStateValue={headerCheckState.value} columns={groupColumns.value.filter(item => initFixedValue(item.fixed) === float)}></TableHeader>
                                        </div>
                                    ))
                                }
                            </div>

                        </div>
                    </div>

                    {/* 表体 */}
                    <div class="m-table-body" >
                        <div class='m-table-viewport' ref={refBody} onScroll={scrollX}>
                            <div class="m-table-viewport-container">
                                {/* 循环切割的部分 */}
                                {
                                    segmentations.value.map((float, index, content) => (
                                        <div key={`m-table-fix-${float}`} class={[`m-table-fix-${float}`, 'shadow']}>
                                            {
                                                tableDataSource.value.map(row =>
                                                    <TableRow RowCheckChange={RowCheckChange} checkbox={props.checkbox && !index} fixed={float} key={row.id} columns={groupColumns.value.filter(item => initFixedValue(item.fixed) === float)} row={row}></TableRow>
                                                )
                                            }
                                        </div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                </div >
            )
        }
    }
})
export default Table;