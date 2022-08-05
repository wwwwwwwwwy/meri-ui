import { defineComponent, h, ref, toRefs, computed, reactive, CSSProperties, inject, Ref } from 'vue';
import { row, checkbox, fixed, RowCheckChange, columns, Row } from "./TableProps"
import TableRowCell from "./TableRowCell"
import CheckBox from "../../checkbox/index";
import { initFixedValue } from './utils';
import { lineNumberOn } from './Hover';


const TableRow = defineComponent({
    name: "TableRow",
    props: {
        checkbox,
        fixed,
        RowCheckChange,
        columns,
        row
    },
    emits: ['CheckChange'],
    setup(props, { slots, attrs, emit }) {

        let {
            row,
            columns,
        } = toRefs(props);

        const lineNumberOnId = inject<Ref<string>>("lineNumberOnId");

        const hover = () => {
            if (lineNumberOnId) {
                lineNumberOnId.value = props.row.id;
            }
        }

        return () => {

            return (
                // 行分组
                <div class="m-table-rows-group">
                    {/* 单行信息 */}
                    <div class={["m-table-rows-group-row", props.row.id === lineNumberOnId?.value ? "on" : null]} onMousemove={hover}>
                        {/* 复选信息 */}
                        {
                            props.checkbox ? (<div class="m-table-rows-group-row-setting">
                                <CheckBox onChange={() => props.RowCheckChange && props.RowCheckChange(props.row)} modelValue={props.row.checked}></CheckBox>
                            </div>) : null
                        }
                        {/* 行中列信息 */}
                        {
                            columns.value.map(column => <TableRowCell {...{ column, row:row.value }}></TableRowCell>)
                        }
                    </div>
                    {
                        Array.isArray(props.row.children) ? props.row.children.map((row: Row) => <TableRow key={row.id} {...props} row={row}></TableRow>) : null
                    }
                </div>
            )
        }
    }
})
export default TableRow;