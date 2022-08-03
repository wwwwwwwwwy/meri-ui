import { defineComponent, h, ref, PropType, computed, provide, InjectionKey, Ref } from 'vue';
import tableProps, { Column, Fixed, Row } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { DataSrouceItem2Row, GetLastLevelColumns, GetStyleVarsBySize, initFixedValue } from './utils';
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { intersection } from "lodash";
import { useElementSize } from '@vueuse/core';

// 当前高亮的行数
export const lineNumberOn: InjectionKey<string> = Symbol()


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: ["update:defaultCheckeds", "update:columns", "orderChange"],
    setup(props, { slots, attrs, emit }) {

        // 表格容器
        const refTable = ref<HTMLDivElement>();
        // 头部容器
        const ref_header = ref<HTMLDivElement>();
        // 内容容器
        const ref_body = ref<HTMLDivElement>();
        // 当前表格的尺寸
        const tableSize = useElementSize(refTable)
        // 获取公用的变量
        const cssVars = GetStyleVarsBySize(props.size);

        // 当前实现固定的阴影
        const shadows = ref<(string | boolean)[]>([]);

        // 当前高亮的行
        const lineNumberOnId = ref<string>("");

        provide<Ref<string>>("lineNumberOnId", lineNumberOnId);

        // 获取最末级的表头 (计算宽度需要从子集进行)
        const lastLevelColumns = computed(() => {
            return GetLastLevelColumns(props.columns);
        })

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
        const columns = computed(() => {

            const deep = (column: Column) => {

                // 对原有数据进行结构避免修改传入的数据
                const col = { ...column };
                // 如果有子集先对子级进行计算
                if (Array.isArray(column.children) && column.children.length) {
                    // 先对子级进行计算
                    col.children = column.children.map(deep);
                    // 子集计算完成之后根据子集获取数据
                    col.width = col.children.reduce((total, item) => total + item.width!, 0)

                } else {
                    // 如果最末级的宽度不存在则通过flex 进行计算
                    if (!col.width) {
                        col.width = (col.flex || 1) * columnWidth.value;
                    }
                }

                return col;
            }

            return props.columns.map(deep);
        })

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
            const s = new Set(columns.value.map(item => initFixedValue(item.fixed)));
            if (s.has("left")) segmentations.push('left');
            if (s.has("center")) segmentations.push('center');
            if (s.has("right")) segmentations.push('right');

            return segmentations;
        })

        // 将树形数据扁平化
        const rows = computed(() => {
            // 所有行
            const rows: Row[] = [];

            const deep = (row: Row) => {
                rows.push(row);
                if (Array.isArray(row.children) && row.children.length) {
                    row.children.forEach(deep);
                }
            }
            groups.value.forEach(deep);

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

                if (ref_header.value) {
                    ref_header.value.scrollLeft = scrollLeft;
                }

                if (ref_body.value) {
                    ref_body.value.scrollLeft = scrollLeft;
                }
            }
        }

        return () => {

            return (
                <div class='m-table' style={cssVars} ref={refTable}>
                    {/* 表头 */}
                    <div class='m-table-header'>
                        {/* 表头窗口 */}
                        <div class='m-table-viewport hiddenXScrollBar' ref={ref_header} onScroll={scrollX}>
                            {/* 整体宽度 */}
                            <div class="m-table-viewport-container">
                                {/* 循环切割的部分 */}
                                {
                                    segmentations.value.map((float, index, content) => (
                                        <div class={[`m-table-fix-${float}`, shadows.value.includes(float) ? 'shadow' : null]}>
                                            <TableHeader tableDragChange={tableDragChange} tableSortChange={tableSortChange} onCheckChange={headerCheckChange} setting={props.setting && index === content.length - 1} checkbox={props.checkbox && !index} checkboxStateValue={headerCheckState.value} columns={columns.value.filter(item => initFixedValue(item.fixed) === float)}></TableHeader>
                                        </div>
                                    ))
                                }
                            </div>

                        </div>
                    </div>

                    {/* 表体 */}
                    <div class="m-table-body" >
                        <div class='m-table-viewport' ref={ref_body} onScroll={scrollX}>
                            <div class="m-table-viewport-container">
                                {/* 循环切割的部分 */}
                                {
                                    segmentations.value.map((float, index) => (
                                        <div class={[`m-table-fix-${float}`, shadows.value.includes(float) ? 'shadow' : null]}>
                                            {
                                                groups.value.map(item => <TableRow fixed={float} checkbox={props.checkbox && !index} checkChange={bodyCheckChange} row={item}></TableRow>)
                                            }
                                        </div>
                                    ))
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