/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:38
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-30 17:58:49
 */
import { defineComponent, h, HTMLAttributes, PropType, ref } from "vue";
import { DropdownOption } from "./type";

export default defineComponent({
  props: {
    label: String,
    key: String,
    disabled: Boolean,
    icon: {
      type: Object,
    },
    props: Object as PropType<HTMLAttributes>,
    children: {
      type: Array<DropdownOption>,
      default: () => [],
    },
    active: String,
    value: String,
    showDropdown: Boolean,
  },
  emits: ["update:active", "select"],
  setup(props, { emit }) {
    const handleClick = () => {
      emit("update:active", props.value);
    };
    return {
      handleClick,
    };
  },
  render() {
    return (
      <div
        class="m-dropdown-item m-ellipsis"
        onClick={this.handleClick}
        v-ellipsis={{ time: 500, showDropdown: this.showDropdown }}
      >
        {this.label}
      </div>
    );
  },
});
