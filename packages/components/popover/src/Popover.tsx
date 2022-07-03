/*
 * @Author: Devin
 * @Date: 2022-06-20 17:58:43
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-03 23:20:03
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
  ComputedRef,
  nextTick,
  Fragment,
} from "vue";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import { getRelativePosition } from "../../utils/tools";
import { commonProps } from "./props";
import { PopPositionType, PosiType } from "./type";

export default defineComponent({
  name: "Popover",
  props: commonProps,
  emits: ["update:visible", "show", "close"],
  setup(props, { slots, emit }) {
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
    const selfElement = ref<any>(null);
    const BodyElement = ref<HTMLElement | null>(null);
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
      trigger.value = TriggerRef.value?.nextElementSibling;
      // 获取trigger插槽元素的宽度
      triggerAttribute.value.width = trigger.value?.offsetWidth;
      triggerAttribute.value.height = trigger.value?.offsetHeight;
      const triggterType = props.visible !== null ? "manual" : props.trigger;
      if (!getPopoverDisabled()) {
        if (triggterType === "click") {
          useEventListener(trigger.value, "click", handleClick);
          BodyElement.value = document.querySelector("body");
        } else if (triggterType === "hover") {
          trigger.value?.addEventListener(
            "mouseenter",
            debounce(handleMouseEnter, 300)
          );
          trigger.value?.addEventListener(
            "mouseleave",
            debounce(handleMouseLeave, 300)
          );
        } else if (triggterType === "manual") {
          // document.addEventListener("click", (e: any) => {
          //   emit("update:visible", false);
          // });
        }
      }
    });
    function showPopover() {
      if (props.beforeShow) {
        popoverShow.value = props.beforeShow();
      } else {
        popoverShow.value = true;
      }
      if (popoverShow.value) {
        emit("show", popoverPosition.value);
      }
      nextTick(() => {
        update();
      });
    }
    function closePopover() {
      if (props.beforeClose) {
        popoverShow.value = !props.beforeClose();
      } else {
        popoverShow.value = false;
      }
      if (!popoverShow.value) {
        emit("close");
      }
      selfElement.value = null;
    }
    function handleMouseEnter(e: MouseEvent) {
      if (!getPopoverShow()) {
        showPopover();
      }
    }
    function handleMouseLeave(e: MouseEvent) {
      if (getPopoverShow() && isRemoveElement.value) {
        closePopover();
      }
    }
    const handleClick = (event?: MouseEvent) => {
      if (event) {
        selfElement.value = event;
      }
      if (getPopoverShow()) {
        closePopover();
      } else {
        showPopover();
      }
      if (getPopoverShow()) {
        nextTick(() => {
          document
            .querySelector("body")
            ?.addEventListener("click", (e: any) => {
              if (e !== selfElement.value) {
                closePopover();
              }
              return;
              let offsetElement = e.target;
              const nodeName = ["#document"];
              let DataIds = [];
              while (offsetElement) {
                let dataId = "";
                if (nodeName.indexOf(offsetElement.nodeName) === -1) {
                  dataId = offsetElement.getAttribute("data-id");
                  DataIds.push(dataId);
                }
                offsetElement = offsetElement?.parentNode;
              }
              if (DataIds.indexOf(markerID.value) === -1) {
                closePopover();
              }
            });
          wrapperRef.value.addEventListener("click", (e: MouseEvent) => {
            e.stopPropagation();
          });
        });
      }
    };
    const getPopoverPosition = () => {
      if (props.isAlignment && !props.width) {
        style.value["min-width"] = triggerAttribute.value.width + "px";
      }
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
        transform: `translateX(${
          contentAttribute.value.width / 2 - 5
        }px) rotate(45deg)`,
        top: "-5px",
      };
      popoverPosition.value.top =
        y - (contentAttribute.value.height + getArrowPx()) + "px";
      popoverPosition.value.left =
        x +
        (triggerAttribute.value.width / 2 - contentAttribute.value.width / 2) +
        "px";
    };
    // 设置bottom居中位置
    const setBottomPosition = ({ x, y }: PosiType) => {
      style.value["margin-top"] = "var(--m-space-arrow)";
      arrowStyle.value = {
        transform: `translate(${contentAttribute.value.width / 2 - 5}px, -${
          contentAttribute.value.height + getArrowPx() - 7
        }px) rotate(45deg)`,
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
      closePopover();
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
      content.style.display = "block";
      let width = 0;
      let height = 0;
      if (props.isAlignment && !props.width) {
        width =
          content?.offsetWidth > triggerAttribute.value.width
            ? content?.offsetWidth
            : triggerAttribute.value.width < 92
            ? 92
            : triggerAttribute.value.width;
        height = content?.offsetHeight;
        contentAttribute.value = { width, height };
      } else {
        width = props.width?.split("px")[0] || content?.offsetWidth;
        height = content?.offsetHeight;
        contentAttribute.value = { width, height };
      }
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
    const getArrowPx = () => {
      return props.showArrow ? props.spaceArrow : 3;
    };
    const cssVars: any = computed(() => {
      const display = popoverShow.value ? "block" : "none";
      return {
        display,
        position: "fixed",
        "z-index": "2006",
        "--m-padding": props.padding,
        "--m-space-arrow": getArrowPx() + "px",
        "--m-radius": props.radius,
        "--m-popover-max-width": (props.isAlignment ? 320 : 420) + "px",
        ...style.value,
        ...popoverPosition.value,
      };
    });
    watch(
      () => props.visible,
      () => {
        handleClick();
      }
    );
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
      closePopover,
      showPopover,
    };
  },
  render() {
    const showWrapper = () => {
      return (
        <Teleport to="body">
          <div
            class="m-popover m-popover-wrapper"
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
            {this.showArrow ? (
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
            ) : null}
          </div>
        </Teleport>
      );
    };
    return (
      <Fragment>
        {this.displayDirective === "if"
          ? this.popoverShow
            ? showWrapper()
            : null
          : showWrapper()}
        <Fragment ref="TriggerRef">
          {resolveWrappedSlot(this.$slots.trigger, (children) => children)}
        </Fragment>
      </Fragment>
    );
  },
});
