import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties, inject, Ref } from 'vue';
import { row, checkbox, fixed, checkChange } from "./TableProps"
import TableRowCell from "./TableRowCell"
import CheckBox from "../../checkbox/index";
import { initFixedValue } from './utils';
import { lineNumberOn } from './Hover';


const TableRow = defineComponent({
    name: "TableRow",
    props: {
        row,
        checkbox,
        fixed,
        checkChange
    },
    emits: ['CheckChange'],
    setup(props, { slots, attrs, emit }) {

        const lineNumberOnId = inject<Ref<string>>("lineNumberOnId");

        const hover = () => {
            if(lineNumberOnId){
                lineNumberOnId.value = props.row.id;
            }
        }

        return () => {

            return (
                // 行分组
                <div class="m-table-rows-group">
                    {/* 单行信息 */}
                    <div class={ ["m-table-rows-group-row",props.row.id===lineNumberOnId?.value?"on":null]} onMousemove={hover}>
                        {/* 复选信息 */}
                        {
                            props.checkbox ? (<div class="m-table-rows-group-row-setting">
                                <CheckBox onChange={() => props.checkChange && props.checkChange(props.row)} modelValue={props.row.checked}></CheckBox>
                            </div>) : null
                        }
                        {/* 行中列信息 */}
                        {
                            props.row.cells.filter(item => initFixedValue(item.fixed) === initFixedValue(props.fixed)).map(cell => <TableRowCell cell={cell}></TableRowCell>)
                        }
                    </div>
                    {
                        Array.isArray(props.row.children) ? props.row.children.map(row => <TableRow {...props} row={row}></TableRow>) : null
                    }
                </div>
            )
        }
    }
})
export default TableRow;