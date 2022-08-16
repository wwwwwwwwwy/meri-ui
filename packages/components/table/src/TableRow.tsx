import { defineComponent, h, ref, toRefs, computed, reactive, CSSProperties, inject, Ref } from 'vue';
import { row, checkbox, fixed, RowCheckChange, columns, Row, Column } from "./TableProps"
import TableRowCell from "./TableRowCell"
import CheckBox from "../../checkbox/index";
import { DeepChildren, GetStyleOfRect, initFixedValue } from './utils';
import { IconMeriComponentArrowRight, IconMeriComponentArrowDown } from "meri-icon";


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



        // 角标变化
        const arrowChange = () => {
            row.value.open = !row.value.open;
            debugger;
            DeepChildren((item, parent) => {

                item.size = item.height;

                if (parent && parent.size) {
                    if (row.value.open) {
                        parent.size += item.height!;
                    } else {
                        parent.size -= item.height!;
                    }
                }

            }, row.value.children, row.value, false);
        }

        const arrow = () => {
            return (
                <div class="m-table-rows-group-row-column-arrow" onClick={arrowChange}>{row.value.open ? <IconMeriComponentArrowDown size={24} /> : <IconMeriComponentArrowRight size={24} />}</div>
            )
        }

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
                        {
                            columns.value.map((column: Column, index) => column.show ? <div class={[
                                "m-table-rows-group-row-column",
                                `m-table-rows-group-row-column-${column.fixed}`,
                                (column.scrollLeft ? "m-table-scroll-left" : null),
                                (column.scrollRight ? "m-table-scroll-right" : null),
                                column?.onReSize ? "m-table-resize" : null
                            ]
                            } style={GetStyleOfRect(column)}>
                                {
                                    !index && row.value.children?.length ? arrow() : null
                                }
                                {
                                    slots[column.dataIndex] ? slots[column.dataIndex]!(row.value) : <span class="m-table-rows-group-row-column-cell">{row.value[column.dataIndex]}</span>
                                }
                            </div> : null)
                        }
                    </div>
                    {
                        Array.isArray(row.value.children) && row.value.open ? row.value.children.map((row: Row) => <TableRow key={row.id} {...props} row={row}></TableRow>) : null
                    }
                </div>
            )
        }
    }
})
export default TableRow;