import { defineComponent, h, computed, inject } from 'vue';
import { columns, setting, checkbox, checkboxStateValue, tableSortChange, tableDragChange } from "./TableProps"
import TableHeaderColumn from "./TableHeaderColumn";
import CheckBox from "../../checkbox/index";
import { State as CheckboxState } from "../../checkbox/src/CheckboxProps";
import { lineNumberOn } from "./Table";



const TableHeader = defineComponent({
    name: "TableHeader",
    props: {
        // 当前表头
        columns,
        // 是否允许设置
        setting,
        // 是否允许勾选
        checkbox,
        // 当前的勾选状态
        checkboxStateValue,
        // 排序的回调
        tableSortChange,
        // 表格拖拽的回调
        tableDragChange
    },
    emits: ['CheckChange'],
    setup(props, { slots, attrs, emit }) {

        return () => {


            return (

                <div class='m-table-viewport-container-group'>
                    {
                        props.checkbox ? (<div class="m-table-viewport-container-check">
                            <CheckBox onClick={e => emit('CheckChange', e)} modelValue={props.checkboxStateValue}></CheckBox>
                        </div>) : null
                    }
                    <div class='m-table-viewport-container-group-rows'>
                        {
                            props.columns.map(column => <TableHeaderColumn key={column.dataIndex + column.title} tableDragChange={props.tableDragChange} tableSortChange={props.tableSortChange} column={column}></TableHeaderColumn>)
                        }
                    </div>
                    {
                        props.setting ? (<div class="m-table-viewport-container-setting">
                            设置
                        </div>) : null
                    }
                </div>
            )
        }
    }
})
export default TableHeader;