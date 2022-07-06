/*
 * @Author: Devin
 * @Date: 2022-07-05 16:11:48
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-06 11:26:51
 */
import { upperFirst } from "lodash";
import { computed, defineComponent, h, Component, resolveComponent } from "vue";
import { usePagination } from "./pagination-tool";
import props from "./Props";

export default defineComponent({
  name: "Pagination",
  props,
  emits: ["page-change", "size-change"],
  setup(props, { emit }) {
    const { componentsList, hidePagination } = usePagination(props, emit);
    const className = computed(() => {
      const name = [
        "bp-page-container",
        { "container-background": props.background && !props.simple },
        { "container-simple": props.simple },
      ];
      return name;
    });
    return { componentsList, hidePagination, className };
  },
  render() {
    if (this.hidePagination) {
    }
    return (
      <div
        class="bp-pagination"
        style={{ display: this.hidePagination ? "none" : "flex" }}
      >
        <ul class={this.className}>
          {this.componentsList.map((item: any) => {
            let event = {};
            if (item.event) {
              event = {
                ["on" + upperFirst(item.event)]: item.eventName,
              };
            }

            return h(item.component, {
              disabled: this.disabled,
              ...item.bind,
              ...event,
            });
          })}
        </ul>
      </div>
    );
  },
});
