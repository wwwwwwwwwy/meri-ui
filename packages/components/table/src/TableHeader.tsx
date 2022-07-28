import { defineComponent, h, ref, PropType, computed } from 'vue';
import { columns, setting, checkbox, Column } from "./TableProps"
import TableHeaderColumn from "./TableHeaderColumn";


const TableHeader = defineComponent({
    name: "TableHeader",
    props: {
        columns,
        setting,
        checkbox,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {

        const headerCenter = computed(() => {
            return props.columns.filter(item => !item.fixed);
        })



        return () => {

            return (

                <div class='m-table-viewport-container-group' {...attrs}>
                    {
                        props.checkbox ? (<div class="m-table-viewport-container-setting">
                            复选
                        </div>) : null
                    }
                    {
                        props.columns.map(column => <TableHeaderColumn column={column}></TableHeaderColumn>)
                    }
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