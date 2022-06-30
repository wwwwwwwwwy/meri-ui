/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:25
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-30 17:56:11
 */
import { computed, defineComponent, h, ref } from "vue";
import Popover from "../../popover";
import { PopoverType } from "../../popover/src/props";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import DropdownMenu from "./DropdownMenu";
import props from "./props";
export default defineComponent({
  name: "Dropdown2",
  props,
  inheritAttrs: false,
  emits: ["show", "close"],
  setup(props, { emit }) {
    const menuProps = computed(() => {
      return {
        options: props.options,
        onSelect: props.onSelect,
      };
    });
    const showDropdown = ref<boolean>(false);
    const showDropdownHandle = () => {
      showDropdown.value = true;
      emit("show");
    };
    const closeDropdownHandle = () => {
      showDropdown.value = false;
      emit("close");
    };
    const popoverAttr = ref({
      trigger: "click",
      padding: "0px",
      radius: "4px",
      showArrow: false,
      class: "m-dropdown",
      isAlignment: true,
      onShow: showDropdownHandle,
      onClose: closeDropdownHandle,
      beforeShow: props.beforeShow,
      beforeClose: props.beforeClose,
    });

    return {
      menuProps,
      popoverAttr,
      showDropdown,
    };
  },
  render() {
    return (
      <Popover
        {...(this.popoverAttr as unknown as PopoverType)}
        width={"120px"}
      >
        {{
          content: () => (
            <DropdownMenu
              {...(this.menuProps as any)}
              showDropdown={this.showDropdown}
            ></DropdownMenu>
          ),
          trigger: () =>
            resolveWrappedSlot(this.$slots.default, (children) => children),
        }}
      </Popover>
    );
  },
});
