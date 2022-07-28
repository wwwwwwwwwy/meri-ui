import { defineComponent, h, ref, PropType, computed } from 'vue';
import tableProps, { Column } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { DataSrouceItem2Row, GetStyleVarsBySize } from './utils';



const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        // 头部容器
        const ref_header = ref<HTMLDivElement>();
        // 内容容器
        const ref_body = ref<HTMLDivElement>();

        // 获取公用的变量
        const cssVars = GetStyleVarsBySize(props.size);

        // 头部需要的信息
        const headers = computed(() => {
            const left = [];
            const right = [];
            const center = [];

            for (const item of props.columns) {

                if (item.fixed === "left" || item.fixed === true) {
                    left.push(item);
                } else if (item.fixed === "right") {
                    right.push(item);
                } else {
                    center.push(item);
                }
            }

            return {
                left,
                right,
                center
            }
        })

        // 表格体需要的信息

        const bodys = computed(() => {
            const left = [];
            const right = [];
            const center = [];

            for (const item of props.dataSource) {

                const {
                    left: headerLeft,
                    right: headerRight,
                    center: headerCenter
                } = headers.value;

                if (headerLeft) {
                    left.push(DataSrouceItem2Row(headerLeft, item))
                }
                if (headerRight) {
                    right.push(DataSrouceItem2Row(headerRight, item))
                }
                if (headerCenter) {
                    center.push(DataSrouceItem2Row(headerCenter, item))
                }
            }

            return {
                left,
                right,
                center
            }
        })

        console.log(headers);

        console.log(bodys);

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
                <div class='m-table' style={cssVars} >
                    {/* 表头 */}
                    <div class='m-table-header'>
                        {/* 表头窗口 */}
                        <div class='m-table-viewport hiddenXScrollBar' ref={ref_header} onScroll={scrollX}>
                            {/* 整体宽度 */}
                            <div class="m-table-viewport-container">
                                {/* 锁定左边 */}
                                <div class="m-table-fix-left">
                                    <TableHeader checkbox={props.checkbox} columns={headers.value.left}></TableHeader>
                                </div>

                                {/* 中间内容 */}
                                <div class="m-table-center">
                                    <TableHeader columns={headers.value.center}></TableHeader>
                                </div>

                                {/* 锁定右边 */}
                                <div class="m-table-fix-rigth">
                                    <TableHeader setting={props.setting} columns={headers.value.right}></TableHeader>
                                </div>
                            </div>

                        </div>
                    </div>

                    {/* 表体 */}
                    <div class="m-table-body" >
                        <div class='m-table-viewport' ref={ref_body} onScroll={scrollX}>
                            <div class="m-table-viewport-container">
                                {/* 锁定左边 */}
                                <div class="m-table-fix-left">
                                    {
                                        bodys.value.left.map(item => <TableRow checkbox={props.checkbox} row={item}></TableRow>)
                                    }
                                </div>
                                {/* 中间内容 */}
                                <div class="m-table-center">
                                    {
                                        bodys.value.center.map(item => <TableRow row={item}></TableRow>)
                                    }
                                </div>

                                {/* 锁定右边 */}
                                <div class="m-table-fix-rigth">
                                    {
                                        bodys.value.right.map(item => <TableRow row={item}></TableRow>)
                                    }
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