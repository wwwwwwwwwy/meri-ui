/*
 * @Author: Devin
 * @Date: 2022-06-20 11:20:15
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-27 20:45:20
 */
import { useEventListener } from "@vueuse/core";
import { debounce, uniqueId } from "lodash";
import {
  computed,
  defineComponent,
  h,
  onMounted,
  ref,
  reactive,
  toRefs,
  CSSProperties,
  watch,
} from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import { commonProps } from "./props";

export default defineComponent({
  name: "Popover",
  props: commonProps,
  setup(props, { slots }) {
    // 获取trigger里面插槽的元素
    const TriggerRef = ref<any>();
    const wrapperRef = ref<any>();
    const popoverShow = ref<boolean>(false);
    const state = reactive({
      triggerAttribute: { width: 0, height: 0 },
      contentAttribute: { width: 0, height: 0 },
      markerID: uniqueId("PopoverID_"),
      isRemoveElement: true,
    });
    const getPopoverDisabled = (): boolean => {
      if (props.disabled) return true;
      return false;
    };

    const getPopoverShow = (): boolean => {
      if (getPopoverDisabled()) return false;
      return popoverShow.value;
    };
    slots.trigger?.()?.[0];

    onMounted(() => {
      const trigger = TriggerRef.value?.children?.[0];
      // 获取trigger插槽元素的宽度
      state.triggerAttribute.width = trigger?.offsetWidth;
      state.triggerAttribute.height = trigger?.offsetHeight;
      if (!getPopoverDisabled()) {
        if (props.trigger === "click") {
          useEventListener(trigger, "click", handleClick);
          document.addEventListener("click", (e: any) => {
            popoverShow.value = false;
          });
        } else if (props.trigger === "hover") {
          trigger?.addEventListener(
            "mouseenter",
            debounce(handleMouseEnter, 300)
          );
          trigger?.addEventListener(
            "mouseleave",
            debounce(handleMouseLeave, 300)
          );
        }
      }
    });
    function handleMouseEnter(e: MouseEvent) {
      if (!getPopoverShow()) {
        update();
        popoverShow.value = true;
      }
    }
    function handleMouseLeave(e: MouseEvent) {
      if (getPopoverShow() && state.isRemoveElement) {
        popoverShow.value = false;
      }
    }
    const handleClick = (event: MouseEvent) => {
      event.stopPropagation();
      // if (!getPopoverShow()) {
      update();
      popoverShow.value = !popoverShow.value;
      wrapperRef.value.addEventListener("click", (e: MouseEvent) => {
        e.stopPropagation();
      });
      // }
    };
    const update = () => {
      const content = wrapperRef.value;
      const display = content?.style.display;
      content.style.display = "inline-block";
      state.contentAttribute = {
        width: content?.offsetWidth,
        height: content?.offsetHeight,
      };

      content.style.display = display;
    };
    const onMouseleave = (e: MouseEvent) => {
      if (props.trigger === "hover") {
        state.isRemoveElement = true;
        handleMouseLeave(e);
      }
    };
    const cssVars = computed(() => {
      const left =
        state.triggerAttribute.width / 2 -
        state.contentAttribute.width / 2 +
        "px";
      const top = -(state.contentAttribute.height + 5) + "px";
      const display = popoverShow.value ? "block" : "none";
      let style: any = {};
      if (props.width) {
        style.width = props.width;
      }
      return {
        top,
        left,
        display,
        position: "absolute",
        "z-index": "2006",
        "--m-padding": "8px 12px",
        "--m-space-arrow": "10px",
        "--m-radius": "8px",
        ...style,
      };
    });
    return {
      ...toRefs(state),
      TriggerRef,
      cssVars,
      popoverShow,
      wrapperRef,
      handleMouseLeave,
      onMouseleave,
    };
  },
  render() {
    return (
      // <section class="m-popover" style={{}}>
      <div
        class="m-popover"
        data-popper-placement={this.placement}
        data-id={this.markerID}
      >
        <div
          class="m-popover-wrapper"
          ref="wrapperRef"
          data-id={this.markerID}
          style={this.cssVars as CSSProperties}
          onMouseenter={() => {
            this.isRemoveElement = false;
          }}
          onMouseleave={this.onMouseleave}
        >
          <div class="m-popover-wrapper-content" data-id={this.markerID}>
            {resolveWrappedSlot(this.$slots.content, (children) => children) ||
              this.$props.content}
          </div>
          <div
            class="m-popover-arrow-wrapper"
            style={{ width: this.contentAttribute.width + "px" }}
            data-id={this.markerID}
          >
            <div class="m-popover-arrow"></div>
          </div>
        </div>

        <div class="m-popover-trigger" ref="TriggerRef" data-id={this.markerID}>
          {resolveWrappedSlot(this.$slots.trigger, (children) => children)}
        </div>
      </div>
      // </section>
    );
  },
});
