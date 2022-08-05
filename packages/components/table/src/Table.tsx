import { defineComponent, h, ref, PropType, computed, provide, InjectionKey, Ref, toRefs, watch, reactive } from 'vue';
import tableProps, { Column, Fixed, Row } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { changeCheckState, DataSrouceItem2Row, getGroupColumns, getGroupRows, GetLastLevelColumns, GetStyleVarsBySize, initFixedValue, linkageChangeCheckState } from './utils';
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { intersection } from "lodash";
import { useElementSize } from '@vueuse/core';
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
            dataSource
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
        const dataSourceMap = ref<Map<string, Row>>(new Map())
        // 监听传入的表头信息进行格式划分
        watch(
            [columns, tableSize.width],
            ([columns, tableWidth]) => {
                if (!tableWidth) return;
                console.log("columnsChange")
                const result = getGroupColumns(
                    columns,
                    dataColumnMap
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
            getGroupRows(dataSource, dataSourceMap.value);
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

        // 将树形数据扁平化
        const rows = computed(() => {
            // 所有行
            const rows: Row[] = [];

            return rows;
        })

        // 计算当前表头是否为选中状态
        const headerCheckState = computed(() => {

            // 获取当前选中ID和传入ID 的交集
            const arr = intersection(props.defaultCheckeds, rows.value.map(item => item.id));
            //  交集与传入数组相同则判断为全选
            if (arr.length === rows.value.length) {
                return CheckboxState.checked;
            } else if (arr.length) {
                // 有交集则判断为部分选中
                return CheckboxState.notNull;
            } else {
                return CheckboxState.uncheck;
            }
        })

        // 表头复选框改变
        const headerCheckChange = (e: CheckboxState) => {

            // 全部选中
            if (e === CheckboxState.checked) {
                // 全选
                emit('update:defaultCheckeds', rows.value.map(item => item.id));
            } else {
                // 全部取消
                emit('update:defaultCheckeds', []);
            }
        }

        // 表格体复选框改变
        const RowCheckChange = (row: Row) => {
            // 上下级联动
            linkageChangeCheckState(row);
            // 点击当前行
            // changeCheckState(row);
        }

        // 表格的排序改变
        const tableSortChange = (col: Column, state?: 'ascend' | 'descend') => {

            const list = GetLastLevelColumns(props.columns);
            // 找到当前列
            const item = list.find(item => item.dataIndex === col.dataIndex);

            if (item) {
                item.defaultSortOrder = state;
            }

            emit("orderChange", col, state);

            emit("update:columns");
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


        return () => {

            console.log(dataSource.value)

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
                                            <TableHeader setting={props.setting && index === content.length - 1} checkbox={props.checkbox && !index} checkboxStateValue={headerCheckState.value} columns={groupColumns.value.filter(item => initFixedValue(item.fixed) === float)}></TableHeader>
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
                                                dataSource.value.map(row =>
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