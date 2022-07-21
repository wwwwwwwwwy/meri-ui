import { defineComponent, h, ref, PropType, computed } from 'vue';
import { columns, checkbox } from "./TableProps"



/**
 * 基础行组件
 */
const BaseRow = defineComponent({
  name:"BaseRow",
  props: {
    columns,
    checkbox,
  },
  emits: [],
  setup(props, { slots, attrs, emit }) {

    return () => {

      return (

        <div class='m-table-header' {...attrs}>
          {
            props.checkbox ? (<div class="m-table-header-setting">
              复选
            </div>) : null
          }
        </div>
      )
    }
  }
})
export default BaseRow;