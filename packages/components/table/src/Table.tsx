import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import tableProps from "./TableProps"
import TableHeader from "./TableHeader"


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        console.log(TableHeader)

        return () => {

            return (
                <div class='m-table' >
                    <TableHeader>123</TableHeader>
                    12312312
                </div>
            )
        }
    }
})
export default Table;