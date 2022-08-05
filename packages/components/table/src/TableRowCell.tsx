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
            return (
                <span>row.value?[column.value?.dataIndex]</span>
            )
        }

        return () => {
            const style = GetStyleOfRect(column.value!);
            return (
                // 单元格
                <div class="m-table-rows-group-row-column">
                    <span class="m-table-rows-group-row-column-cell" style={style}>{row.value[column.value?.dataIndex!]}</span>
                </div>
            )
        }
    }
})
export default TableRowCell;