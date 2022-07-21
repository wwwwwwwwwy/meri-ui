import { defineComponent, h, ref, PropType, computed } from 'vue';
import { columns, setting, checkbox } from "./TableProps"
import TableHeaderColumn from "./TableHeaderColumn";


const TableHeader = defineComponent({
    props: {
        columns,
        setting,
        checkbox,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {
     
        return () => {

            const column = { title: 'leo11111112dddddddddd', dataIndex: 'leo', ellipsis: true };

            return (

                <div class='m-table-header' {...attrs}>
                    {
                        props.checkbox ? (<div class="m-table-header-setting">
                            复选
                        </div>) : null
                    }
                    {
                        props.columns.map(column => <TableHeaderColumn column={column}></TableHeaderColumn>)
                    }
                    {
                        props.setting ? (<div class="m-table-header-setting">
                            设置
                        </div>):null
                    }
                </div>
            )
        }
    }
})
export default TableHeader;