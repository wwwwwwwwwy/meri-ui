/*
 * @Author: Devin
 * @Date: 2022-06-20 11:20:15
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-20 18:18:47
 */
import { defineComponent, h, onMounted, Ref, ref } from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import { commonProps } from "./props";

export default defineComponent({
  name: "Popover",
  props: commonProps,
  setup(props, { slots }) {
    // 获取trigger里面插槽的元素
    const TriggerRef = ref<any>();
    const popoverShow = ref<boolean>(false);
    const getPopoverDisabled = (): boolean => {
      if (props.disabled) return true;
      return false;
    };
    const getPopoverShow = (): boolean => {
      if (getPopoverDisabled()) return false;
      return popoverShow.value;
    };
    onMounted(() => {
      console.log(TriggerRef.value.children);

      if (props.trigger === "click" && !getPopoverDisabled()) {
      }
    });
    return {
      TriggerRef,
      popoverShow
    };
  },
  render() {
    return (
      <div>
        <div class="m-popover-content">
          {resolveWrappedSlot(this.$slots.content, (children) => children) ||
            this.$props.content}
        </div>
        <div class="m-popover-trigger" ref="TriggerRef">
          {resolveWrappedSlot(this.$slots.trigger, (children) => children)}
        </div>
      </div>
    );
  },
});
