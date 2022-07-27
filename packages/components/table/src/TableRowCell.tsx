import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { cell } from "./TableProps"


const TableRow = defineComponent({
    name: "TableRowCell",
    props: {
        cell
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {

            return (
                // 单元格
                <div class="m-table-rows-group-row-column">{props.cell?.text}</div>
            )
        }
    }
})
export default TableRow;