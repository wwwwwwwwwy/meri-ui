/*
 * @Author: Devin
 * @Date: 2022-06-20 11:20:15
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-20 11:49:08
 */
import { defineComponent, h, onMounted } from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import { commonProps } from "./props";

export default defineComponent({
  name: "Popover",
  props: commonProps,
  setup(props, { slots }) {
    // 获取trigger里面插槽的元素
    console.log(slots.trigger?.());

    onMounted(() => {
      if (props.trigger === "click") {
      }
    });
  },
  render() {
    return (
      <div>
        <div class="m-popover-content">
          {resolveWrappedSlot(this.$slots.content, (children) => children) ||
            this.$props.content}
        </div>
        <div class="m-popover-trigger">
          {resolveWrappedSlot(this.$slots.trigger, (children) => children)}
        </div>
      </div>
    );
  },
});
