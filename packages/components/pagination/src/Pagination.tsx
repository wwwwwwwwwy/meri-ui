import { defineComponent } from "vue";
import { usePagination } from "./pagination";
import props from "./Props";

export default defineComponent({
  name: "Pagination",
  props,
  emits: ["page-change", "size-change"],
  setup(props, { emit }) {
    const { componentsList, hidePagination } = usePagination(props, emit);
  },
});
