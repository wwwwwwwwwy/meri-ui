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

        // 表头信息
        // const headerLeft = computed(() => {

        //     const left: Column[] = [];
        //     const center: Column[] = [];
        //     const right: Column[] = [];

        //     for (const item of props.columns) {
        //         if (item.fixed) {
        //             if ([true, 'left'].includes(item.fixed)) {
        //                 left.push(item);
        //             } else if (item.fixed === "right") {
        //                 right.push(item);
        //             } else {
        //                 center.push(item);
        //             }
        //         } else {
        //             center.push(item);
        //         }
        //     }

        //     return {
        //         left,
        //         center,
        //         right
        //     };
        // })

        // defineExpose({
        //     headerLeft
        // })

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