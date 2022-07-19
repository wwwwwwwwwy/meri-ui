import { defineComponent, h, ref, PropType, computed } from 'vue';
import { columns } from "./TableProps"
import TableHeaderColumn from "./TableHeaderColumn";


const TableHeader = defineComponent({
    props: {
        columns
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {
        console.log(props)
        return () => {

            const column = { title: 'leo11111112dddddddddd', dataIndex: 'leo', ellipsis: true };

            return (

                <div class='m-table-header' {...attrs}>
                    {
                        props.columns.map(column => <TableHeaderColumn column={column}></TableHeaderColumn>)
                    }
                </div>
            )
        }
    }
})
export default TableHeader;