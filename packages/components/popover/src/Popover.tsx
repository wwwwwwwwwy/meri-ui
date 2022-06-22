/*
 * @Author: Devin
 * @Date: 2022-06-20 17:58:43
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-22 14:18:57
 */
/*
 * @Author: Devin
 * @Date: 2022-06-20 11:20:15
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-22 14:13:51
 */
import { useEventListener } from "@vueuse/core";
import {
  defineComponent,
  h,
  onMounted,
  ref,
} from "vue";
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
      const trigger = TriggerRef.value.children[0];
      if (!getPopoverDisabled()) {
        if (props.trigger === "click") {
          useEventListener(trigger, "click", handleClick);
        } else if (props.trigger === "hover") {
          useEventListener(trigger, "mouseenter", handleMouseEnter);
          useEventListener(trigger, "mouseleave", handleMouseLeave);
        }
      }
    });
    function handleMouseEnter(e: MouseEvent) {
      console.log('handleMouseEnter');
    }
    function handleMouseLeave(e: MouseEvent) {
      console.log('handleMouseLeave');
    }
    const handleClick = (e: MouseEvent) => {
      console.log(e);
    };
    return {
      TriggerRef,
      popoverShow,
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
