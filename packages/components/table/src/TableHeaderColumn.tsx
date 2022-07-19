import { defineComponent, h, ref, PropType, computed, reactive, CSSProperties } from 'vue';
import { Column } from "./TableProps"


const TableHeaderColumn = defineComponent({
    name: "TableHeaderColumn",
    props: {
        column: Object as PropType<Column>,
    },
    emits: [],
    setup(props, { slots, attrs, emit }) {


        const style = reactive({
            align: props.column?.align || 'left'

        })

        return () => {



            const { width, minWidth, maxWidth } = props.column!;

            const style: CSSProperties = {
                textAlign: props.column?.align || 'left',
                width,
                minWidth,
                maxWidth
            };

            // 如果文字需要超出...
            if (props.column?.ellipsis) {
                style.whiteSpace = "normal";
                style.overflow = "hidden";
                style.textOverflow = "ellipsis";
            }

            console.log(style)

            return (
                <div class='m-table-header-column' style={style} {...attrs}>
                    {props.column?.title}
                </div>
            )
        }
    }
})
export default TableHeaderColumn;