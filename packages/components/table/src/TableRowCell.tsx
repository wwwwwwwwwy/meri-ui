import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { cell } from "./TableProps"
import { GetStyleOfRect } from './utils';


const TableRow = defineComponent({
    name: "TableRowCell",
    props: {
        cell
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {
            const style = GetStyleOfRect(props.cell!);

            console.log(style);
            return (
                // 单元格
                <div class="m-table-rows-group-row-column">
                    <span class="m-table-rows-group-row-column-cell" style={style}>{props.cell?.text}</span>
                </div>
            )
        }
    }
})
export default TableRow;