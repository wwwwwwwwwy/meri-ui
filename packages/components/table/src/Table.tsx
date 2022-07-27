import { defineComponent, h, ref, PropType, computed } from 'vue';
import { Disabled, Size } from '../../utils/types';
import tableProps, { Column, Row } from "./TableProps"
import TableHeader from "./TableHeader"
import TableRow from './TableRow';
import { get } from "lodash"




/**
 * 将每行数据转换成为符合表格的行数据
 * @param columns 当前表头
 * @param data 当前数据
 */
const DataSrouceItem2Row = (columns: Column[], data: any) => {
    let row: Row = {
        // 当前行的单元格
        cells: [],
        // 当前的子行
        children: [],
        // 当前对象信息
        obj: null
    }

    // 获取最低级的列信息
    const cols: Column[] = [];

    // 递归获取最末级的列信息
    function deep(item: Column) {
        if (Array.isArray(item.children) && item.children.length) {
            item.children.forEach(deep);
        } else {
            cols.push(item);
        }
    };

    columns.forEach(deep);

    /**
     * 递归获取所有的行信息 
     * @param cols 列信息
     * @param data 单行信息
     */
    function deepRow(cols: Column[], data: any) {
        // 创建单行的对象
        let row: Row = {
            // 当前行的单元格
            cells: [],
            // 当前的子行
            children: [],
            // 当前对象信息
            obj: null
        }
        // 循环表头的列获取每行的列信息
        for (const item of cols) {

            const key = Array.isArray(item.dataIndex) ? item.dataIndex.join(".") : item.dataIndex;

            const cell = {
                text: get(data, key)
            }

            // 保存当前行的列信息
            row.cells.push(cell);
            // 保存当前行的对象信息
            row.obj = data;
            // 如果还有子行
            if (Array.isArray(data.children)) {

                row.children = data.children.map((item: any) => {
                    return deepRow(cols, item);
                })
            }
        }

        return row;
    }

    return deepRow(cols,data);
}


const Table = defineComponent({
    name: "Table",
    props: tableProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {

        // 头部容器
        const ref_header = ref<HTMLDivElement>();
        // 内容容器
        const ref_body = ref<HTMLDivElement>();

        const cssVars = {
            "--line-height": "50px",
        }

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
                        <div class='m-table-viewport' ref={ref_header} onScroll={scrollX}>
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