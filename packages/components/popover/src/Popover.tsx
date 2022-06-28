/*
 * @Author: Devin
 * @Date: 2022-06-20 17:58:43
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-28 20:06:08
 */
import { templateRef, useEventListener } from "@vueuse/core";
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
  Teleport,
} from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import { getRelativePosition } from "../../utils/tools";
import { commonProps } from "./props";
import { PopPositionType, PosiType } from "./type";

export default defineComponent({
  name: "Popover",
  props: commonProps,
  setup(props, { slots }) {
    console.log(slots.trigger?.());
    // 获取trigger里面插槽的元素
    const TriggerRef = ref<any>();
    const wrapperRef = ref<any>();
    const popoverShow = ref<boolean>(false);
    const isRemoveElement = ref<boolean>(true);
    const markerID = ref<string>(uniqueId("PopoverID_"));
    const trigger = ref<any>(null);
    const contentAttribute = ref<{ width: number; height: number }>({
      width: 0,
      height: 0,
    });
    const triggerAttribute = ref<{ width: number; height: number }>({
      width: 0,
      height: 0,
    });
    const popoverPosition = ref<PopPositionType>({});
    const style = ref<any>({});
    const arrowStyle = ref<any>({});
    const scrollNode = ref<HTMLElement[]>([]);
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
      trigger.value = TriggerRef.value?.children?.[0];
      // 获取trigger插槽元素的宽度
      triggerAttribute.value.width = trigger.value?.offsetWidth;
      triggerAttribute.value.height = trigger.value?.offsetHeight;

      if (!getPopoverDisabled()) {
        if (props.trigger === "click") {
          useEventListener(trigger.value, "click", handleClick);
          document.addEventListener("click", (e: any) => {
            popoverShow.value = false;
          });
        } else if (props.trigger === "hover") {
          trigger.value?.addEventListener(
            "mouseenter",
            debounce(handleMouseEnter, 300)
          );
          trigger.value?.addEventListener(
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
      if (getPopoverShow() && isRemoveElement.value) {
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
    const getPopoverPosition = () => {
      if (props.width) {
        style.value.width = props.width;
      } else {
        style.value.width = "";
      }
      const { x, y } = getRelativePosition(trigger.value);
      switch (props.placement) {
        case "top":
          setTopPosition({ x, y });
          break;
        case "bottom":
          setBottomPosition({ x, y });
          break;
        default:
          break;
      }
    };
    // 设置top居中位置
    const setTopPosition = ({ x, y }: PosiType) => {
      style.value["margin-bottom"] = "var(--m-space-arrow)";
      arrowStyle.value = {
        transform:`translateX(${contentAttribute.value.width / 2 - 5}px) rotate(45deg)`,
        top: "-5px",
      };
      popoverPosition.value.top =
        y - (contentAttribute.value.height + 10) + "px";
      popoverPosition.value.left =
        x +
        (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) +
        "px";
    };
    // 设置bottom居中位置
    const setBottomPosition = ({ x, y }: PosiType) => {
      style.value["margin-top"] = "var(--m-space-arrow)";
      arrowStyle.value = {
        transform:`translate(${contentAttribute.value.width / 2 - 5}px, -${contentAttribute.value.height + 10 - 7}px) rotate(45deg)`,
        // top: `-${contentAttribute.value.height + 3}px`,
      };
      popoverPosition.value.left =
        x +
        (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) +
        "px";
      popoverPosition.value.top = y + triggerAttribute.value.height + "px";
    };
    // 当滚动事件触发后移除元素
    function onScrollEvent() {
      popoverShow.value = false;
      unbindScrollEvent();
    }
    // 获取绑定元素的父级元素的滚动事件
    function bindScrollEvent(e: HTMLElement) {
      if (scrollNode.value.length) return;
      let node = e;
      while (node.parentElement) {
        node = node.parentElement;
        node.addEventListener("scroll", onScrollEvent);
        scrollNode.value.push(node);
      }
    }
    function unbindScrollEvent() {
      for (const node of scrollNode.value) {
        node.removeEventListener("scroll", onScrollEvent);
      }
      scrollNode.value = [];
    }
    const update = () => {
      const content = wrapperRef.value;
      const display = content?.style.display;
      content.style.display = "inline-block";
      contentAttribute.value = {
        width: content?.offsetWidth,
        height: content?.offsetHeight,
      };

      content.style.display = display;
      getPopoverPosition();
      bindScrollEvent(trigger.value);
    };
    const onMouseleave = (e: MouseEvent) => {
      if (props.trigger === "hover") {
        isRemoveElement.value = true;
        handleMouseLeave(e);
      }
    };
    const cssVars = computed(() => {
      const display = popoverShow.value ? "block" : "none";
      return {
        display,
        position: "fixed",
        "z-index": "2006",
        "--m-padding": "8px 12px",
        "--m-space-arrow": "10px",
        "--m-radius": "8px",
        ...style.value,
        ...popoverPosition.value,
      };
    });
    return {
      TriggerRef,
      cssVars,
      popoverShow,
      wrapperRef,
      handleMouseLeave,
      onMouseleave,
      isRemoveElement,
      markerID,
      contentAttribute,
      triggerAttribute,
      arrowStyle,
      style,
    };
  },
  render() {
    return (
      <div class="m-popover" data-id={this.markerID}>
        <Teleport to="body">
          <div
            class="m-popover-wrapper"
            ref="wrapperRef"
            data-id={this.markerID}
            id={this.markerID}
            style={this.cssVars as CSSProperties}
            onMouseenter={() => {
              this.isRemoveElement = false;
            }}
            onMouseleave={this.onMouseleave}
            data-popper-placement={this.placement}
          >
            <div class="m-popover-wrapper-content" data-id={this.markerID}>
              {resolveWrappedSlot(
                this.$slots.content,
                (children) => children
              ) || this.$props.content}
            </div>
            <div
              class="m-popover-arrow-wrapper"
              style={{ width: this.contentAttribute.width + "px" }}
              data-id={this.markerID}
            >
              <div
                class="m-popover-arrow"
                style={this.arrowStyle as CSSProperties}
              ></div>
            </div>
          </div>
        </Teleport>
        <div class="m-popover-trigger" ref="TriggerRef" data-id={this.markerID}>
          {resolveWrappedSlot(this.$slots.trigger, (children) => children)}
        </div>
      </div>
    );
  },
});
