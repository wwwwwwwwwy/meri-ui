import { CSSProperties, defineComponent, h, PropType, ref, watch } from "vue";
import DropdownItem from "./DropdownItem";
import { DropdownOption } from "./type";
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
  },
  emits: ["select"],
  setup(props, { emit }) {
    const active = ref<string>("");
    watch(active, () => {
      emit(
        "select",
        active.value,
        props.options.find((item: any) => {
          return item.key === active.value;
        })
      );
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
        })}
      </div>
    );
  },
});
