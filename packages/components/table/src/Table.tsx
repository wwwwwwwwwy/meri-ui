import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import tableProps from "./TableProps"
import TableHeader from "./TableHeader"


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        return () => {

            return (
                <div class='m-table' >
                    <div class="container-left boxshow">
                        <TableHeader checkbox={props.checkbox} columns={props.columns}></TableHeader>
                    </div>
                    <div class="container">
                        <div class="container-center">
                            <TableHeader columns={props.columns}></TableHeader>
                        </div>
                    </div>
                    <div class="container-right boxshow">
                        <TableHeader setting={props.setting} columns={props.columns}></TableHeader>
                    </div>
                </div>
            )
        }
    }
})
export default Table;