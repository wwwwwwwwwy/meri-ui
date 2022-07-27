import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { row, checkbox } from "./TableProps"
import TableRowCell from "./TableRowCell"


const TableRow = defineComponent({
    name: "TableRow",
    props: {
        row,
        checkbox
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        console.log(props)

        return () => {

            return (
                // 行分组
                <div class="m-table-rows-group">
                    {/* 单行信息 */}
                    <div class="m-table-rows-group-row">
                        {/* 复选信息 */}
                        {
                            props.checkbox ? (<div class="m-table-rows-group-row-setting">复选</div>) : null
                        }
                        {/* 行中列信息 */}
                        {
                            props.row.cells.map(cell => <TableRowCell cell={cell}></TableRowCell>)
                        }
                    </div>
                    {
                        Array.isArray(props.row.children) ? props.row.children.map(row => <TableRow checkbox={props.checkbox} row={row}></TableRow>):null
                    }
                </div>
            )
        }
    }
})
export default TableRow;