/*
 * @Author: Devin
 * @Date: 2022-06-28 17:53:11
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-01 17:15:20
 */
import { defineComponent, h, ref, watch } from "vue";
import DropdownDivider from "./DropdownDivider";
import DropdownItem from "./DropdownItem";
export default defineComponent({
  props: {
    options: {
      type: Array,
      default: () => [],
    },
    onSelect: {
      type: Function,
    },
    showDropdown: Boolean,
    activeItem: String,
  },
  emits: ["select", "active"],
  setup(props, { emit }) {
    const active = ref<string | undefined>(props.activeItem);
    watch(active, () => {
      emit(
        "select",
        active.value,
        props.options.find((item: any) => {
          return item.key === active.value;
        })
      );
      emit("active", active.value);
    });
    return { active };
  },
  render() {
    return (
      <div class="m-dropdown-menu">
        {this.options.map((dropdownitem: any) => {
          const classItem = {
            "is-active": this.active === dropdownitem.key,
          };
          if (dropdownitem.type === "divider") {
            return <DropdownDivider {...dropdownitem}></DropdownDivider>;
          } else {
            return (
              <DropdownItem
                {...dropdownitem}
                value={dropdownitem.key}
                class={classItem}
                v-model:active={this.active}
                onSelect={this.onSelect}
                showDropdown={this.showDropdown}
              ></DropdownItem>
            );
          }
        })}
      </div>
    );
  },
});
