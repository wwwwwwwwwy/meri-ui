import { defineComponent, PropType, ref, Teleport } from "vue";
import DropdownMenu from "./DropdownMenu";

export default defineComponent({
  name: "m-dropdown-popover",
  props: {
    options: {
      type: Array as PropType<any[]>,
      default: () => [],
    },
    showDropdown: Boolean,
  },
  setup() {
    const activeItem = ref<string>("");
  },
  render() {
    return (
      <Teleport to="body">
        <div class="m-dropdown-popover"></div>
      </Teleport>
    );
  },
});
