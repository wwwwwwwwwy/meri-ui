import { defineComponent, h } from "vue";
import Popover from "../../popover";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import DropdownMenu from "./dropdown-menu";
import props from "./props";
export default defineComponent({
  name: "Dropdown2",
  props,
  inheritAttrs: false,
  setup(props) {},
  render() {
    return (
      <Popover class="m-dropdown2" trigger="click">
        {{
          content: () => <DropdownMenu></DropdownMenu>,
          trigger: () => (<button class="m-dropdown2-content">Default</button>)
        }}
      </Popover>
    );
  },
});
