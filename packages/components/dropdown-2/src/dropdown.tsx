/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:25
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-29 18:26:15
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
  setup(props) {
    const menuProps = computed(() => {
      return {
        options: props.options,
        onSelect: props.onSelect,
      };
    });
    const popoverAttr = ref({
      trigger: "click",
      padding: "0px",
      radius: "4px",
      showArrow: false,
      class: "m-dropdown",
      isAlignment: true,
    });
    return {
      menuProps,
      popoverAttr,
    };
  },
  render() {
    return (
      <Popover {...(this.popoverAttr as unknown as PopoverType)}>
        {{
          content: () => (
            <DropdownMenu {...(this.menuProps as any)}></DropdownMenu>
          ),
          trigger: () =>
            resolveWrappedSlot(this.$slots.default, (children) => children),
        }}
      </Popover>
    );
  },
});
