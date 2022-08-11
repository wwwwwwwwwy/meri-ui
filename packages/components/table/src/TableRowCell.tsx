import { defineComponent, h, toRefs, PropType, computed, reactive, CSSProperties, inject, Ref, watch } from 'vue';
import { cell, Column, row } from "./TableProps"
import { GetStyleOfRect } from './utils';


const TableRowCell = defineComponent({
    name: "TableRowCell",
    props: {
        row,
        column: {
            type: Object as PropType<Column>
        },
        dataIndex: {
            type: String as PropType<string>
        }
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        let {
            row,
            column
        } = toRefs(props);

        const renderTitle = () => {

            if (column.value?.render) {
                return column.value?.render(column.value, row.value);
            } else if (column.value?.dataIndex && row.value[column.value?.dataIndex]) {
                return row.value[column.value?.dataIndex];
            }

            return '--';
        }

        return () => {
            const style = GetStyleOfRect(column.value!);
            return (
                // 单元格
                <div class={["m-table-rows-group-row-column",[`m-table-rows-group-row-column-${column.value?.fixed}`]]} style={style}>
                    <span class="m-table-rows-group-row-column-cell">{renderTitle()}</span>
                </div>
            )
        }
    }
})
export default TableRowCell;