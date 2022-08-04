import { defineComponent, h, ref, PropType, computed, provide, InjectionKey, Ref, toRefs, watch, reactive } from 'vue';
import tableProps, { Column, Fixed, Row } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { DataSrouceItem2Row, getGroupColumns, GetLastLevelColumns, GetStyleVarsBySize, initFixedValue } from './utils';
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

        const dataColumnMap = reactive(new Map<string, Column>());
        const lastLevelColumns = ref<Column[]>([]);
        const groupColumns = ref<Column[]>([]);

        watch(
            columns,
            (columns: Column[]) => {
                const result = getGroupColumns(
                    columns,
                    dataColumnMap
                );
                lastLevelColumns.value = result.lastLevelColumns;
                groupColumns.value = result.groupColumns;

                dataSource.value.forEach((item: Row) => item.cols = lastLevelColumns.value)
            },
            { immediate: true, deep: true }
        );

        provide("dataColumnMap", dataColumnMap)



        // 计算最小单元格的宽度
        const columnWidth = computed(() => {
            let totalFlexNumber = 0;
            let totalWidthNumber = 0;
            lastLevelColumns.value.forEach(item => {
                if (item.width) {
                    totalWidthNumber += item.width || 0;
                } else {
                    totalFlexNumber += item.flex || 1;
                }
            })

            // 用表格的总长度减去 固定的宽度 算出每个相对单元格的宽度
            return Math.max((tableSize.width.value - totalWidthNumber) / totalFlexNumber, props.colunmMinWidth);
        })

        // 计算补全表头的宽度信息
        // const columns = computed(() => {

        //     const deep = (column: Column) => {

        //         // 对原有数据进行结构避免修改传入的数据
        //         const col = { ...column };
        //         // 如果有子集先对子级进行计算
        //         if (Array.isArray(column.children) && column.children.length) {
        //             // 先对子级进行计算
        //             col.children = column.children.map(deep);
        //             // 子集计算完成之后根据子集获取数据
        //             col.width = col.children.reduce((total, item) => total + item.width!, 0)

        //         } else {
        //             // 如果最末级的宽度不存在则通过flex 进行计算
        //             if (!col.width) {
        //                 col.width = (col.flex || 1) * columnWidth.value;
        //             }
        //         }

        //         return col;
        //     }

        //     return props.columns.map(deep);
        // })

        // 表格主体需要的信息
        const groups = computed(() => {

            const groups: Row[] = [];

            for (const item of props.dataSource) {

                groups.push(DataSrouceItem2Row(columns.value, item, props.defaultCheckeds));
            }

            return groups;
        })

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

            // const deep = (row: Row) => {
            //     rows.push(row);
            //     if (Array.isArray(row.children) && row.children.length) {
            //         row.children.forEach(deep);
            //     }
            // }
            // groups.value.forEach(deep);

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
        const bodyCheckChange = (row: Row) => {
            const index = props.defaultCheckeds.indexOf(row.id);
            index == -1 ? props.defaultCheckeds.push(row.id) : props.defaultCheckeds.splice(index, 1);
            // 更改父级
            emit('update:defaultCheckeds', props.defaultCheckeds);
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
                                        <div class={[`m-table-fix-${float}`, shadows.value.includes(float) ? 'shadow' : null]}>
                                            <TableHeader setting={props.setting && index === content.length - 1} checkbox={props.checkbox && !index} checkboxStateValue={headerCheckState.value} columns={columns.value.filter(item => initFixedValue(item.fixed) === float)}></TableHeader>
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
                                    <div class={`m-table-fix-center`}>
                                        {
                                            dataSource.value.map(row =>
                                                <div class="m-table-rows-group" key={row.id}>
                                                    <div class="m-table-rows-group-row">
                                                        {
                                                            columns.value.map(col => (
                                                                <TableRowCell dataIndex={col.dataIndex.toString()} column={col}  row={row}></TableRowCell>
                                                            ))
                                                        }
                                                    </div>
                                                </div>
                                            )
                                        }
                                    </div>
                                }
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    }
})
export default Table;