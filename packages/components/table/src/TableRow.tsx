import { defineComponent, h, ref, toRefs, computed, reactive, CSSProperties, inject, Ref } from 'vue';
import { row, checkbox, fixed, RowCheckChange, columns, Row, Column } from "./TableProps"
import TableRowCell from "./TableRowCell"
import CheckBox from "../../checkbox/index";
import { GetStyleOfRect, initFixedValue } from './utils';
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

        return () => {

            return (
                // 行分组
                <div class="m-table-rows-group">
                    {/* 单行信息 */}
                    <div class={["m-table-rows-group-row"]} >
                        {/* 复选信息 */}
                        {
                            props.checkbox ? (<div class="m-table-rows-group-row-check">
                                <CheckBox onChange={() => props.RowCheckChange && props.RowCheckChange(props.row)} modelValue={props.row.checked}></CheckBox>
                            </div>) : null
                        }
                        {/* 行中列信息 */}
                        {/* {
                            // columns.value.map(column => <TableRowCell {...{ column, row: row.value }} ></TableRowCell>)
                            columns.value.map(column => <TableRowCell column={column} row={row.value} ></TableRowCell>)
                        } */}
                        {
                            columns.value.map((column: Column) => <div class={[
                                "m-table-rows-group-row-column",
                                `m-table-rows-group-row-column-${column.fixed}`,
                                (column.scrollLeft ? "m-table-scroll-left" : null),
                                (column.scrollRight ? "m-table-scroll-right" : null),
                                column?.onReSize ? "m-table-resize" : null
                            ]
                            } style={GetStyleOfRect(column)}>
                                <span class="m-table-rows-group-row-column-cell">{row.value[column.dataIndex]}</span>
                            </div>)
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