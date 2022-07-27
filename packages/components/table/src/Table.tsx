import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import tableProps from "./TableProps"
import TableHeader from "./TableHeader"


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        // 头部容器
        const ref_header = ref<HTMLDivElement>();
        // 内容容器
        const ref_body = ref<HTMLDivElement>();

        return () => {

            const scrollX = (e: Event) => {
               
                if (e.target) {
                    const { scrollLeft } = e.target as HTMLInputElement;
                    if (ref_header.value) {
                        ref_header.value.scrollLeft = scrollLeft;
                    }
                    if (ref_body.value) {
                        ref_body.value.scrollLeft = scrollLeft;
                    }
                }
            }

            return (
                <div class='m-table' >
                    {/* 表头 */}
                    <div class='m-table-header'>
                        {/* 表头窗口 */}
                        <div class='m-table-viewport' ref={ref_header} onScroll={scrollX}>
                            {/* 整体宽度 */}
                            <div class="m-table-viewport-container"> 
                                {/* 锁定左边 */}
                                <div class="m-table-fix-left">
                                    <TableHeader checkbox={props.checkbox} columns={props.columns}></TableHeader>
                                </div>

                                {/* 中间内容 */}
                                <div class="m-table-center">
                                    <TableHeader columns={props.columns}></TableHeader>
                                </div>

                                {/* 锁定右边 */}
                                <div class="m-table-fix-rigth">
                                    <TableHeader setting={props.setting} columns={props.columns}></TableHeader>
                                </div>
                            </div>

                        </div>

                    </div>

                    {/* 表体 */}
                    <div class="m-table-body" ref={ref_body} onScroll={scrollX}>

                        <div class="m-table-viewport-container">
                            {/* 锁定左边 */}
                            <div class="m-table-fix-left">
                                <div style="height:3000px;">
                                    <TableHeader checkbox={props.checkbox} columns={props.columns}></TableHeader>
                                </div>
                            </div>
                            {/* 中间内容 */}
                            <div class="m-table-center">
                                <div style="height:3000px;">
                                    <TableHeader columns={props.columns}></TableHeader>
                                </div>
                            </div>

                            {/* 锁定右边 */}
                            <div class="m-table-fix-rigth">
                                <div style="height:3000px;">
                                    <TableHeader setting={props.setting} columns={props.columns}></TableHeader>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    }
})
export default Table;