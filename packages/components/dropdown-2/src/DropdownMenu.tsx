/*
 * @Author: Devin
 * @Date: 2022-06-28 17:53:11
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-13 15:27:13
 */
import { computed, defineComponent, h, ref, watch } from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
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
    search: String,
    emptyText: String,
  },
  emits: ["select", "active", "update:modelValue"],
  setup(props, { emit, slots }) {
    console.log(slots);
    const active: any = ref<string | undefined>(props.activeItem);
    const search = ref<string>("");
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
    const searchFun = computed(() => {
      return (label: string) => {
        if (search.value) {
          return label.indexOf(search.value) !== -1;
        } else {
          return true;
        }
      };
    });
    const optionList = computed(() => {
      let list = props.options.filter((item: any) => {
        return searchFun.value(item.label);
      });
      return list;
    });
    return { active, search, searchFun, optionList };
  },
  render() {
    return (
      <div class="m-dropdown-menu">
        <input v-model={this.search}></input>
        {this.optionList.length !== 0 ? (
          this.optionList.map((dropdownitem: any) => {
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
          })
        ) : (
          <div class="m-dropdown-empty">{resolveWrappedSlot(this.$slots.empty, (empty) => empty) || this.emptyText}</div>
        )}
      </div>
    );
  },
});
