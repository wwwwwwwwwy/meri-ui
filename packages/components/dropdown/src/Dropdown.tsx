/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:25
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-14 20:12:39
 */
import { computed, defineComponent, Fragment, h, ref } from "vue";
import Popover from "../../popover";
import { PopoverType } from "../../popover/src/props";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import DropdownMenu from "./DropdownMenu";
import props from "./props";
import { IconMeriComponentArrowDown } from "meri-icon";

export default defineComponent({
  name: "Dropdown",
  props,
  inheritAttrs: false,
  emits: ["show", "close", "btnClick"],
  setup(props, { emit, slots }) {
    const menuProps = computed(() => {
      return {
        ...props,
        options: props.options,
        onSelect: props.onSelect,
        onActive: onActive,
      };
    });
    const showDropdown = ref<boolean>(false);
    const showDropdownHandle = () => {
      showDropdown.value = true;
      emit("show");
    };
    const closeDropdownHandle = () => {
      showDropdown.value = false;
      emit("close");
    };
    const activeItem = ref("");
    const Popover = ref<any>(null);
    const onActive = (data: string) => {
      activeItem.value = data;
      Popover.value?.closePopover();
    };
    const popoverAttr = ref({
      trigger: props.trigger,
      padding: "0px",
      radius: "4px",
      showArrow: props.showArrow,
      displayDirective: "if",
      placement: "bottom",
      isAlignment: true,
      onShow: showDropdownHandle,
      onClose: closeDropdownHandle,
      beforeShow: props.beforeShow,
      beforeClose: props.beforeClose,
    });
    const btnClick = (event: MouseEvent) => {
      event?.stopPropagation();
      emit("btnClick");
    };
    const isHover = ref<boolean>(false);
    const iconAttrs = computed(() => {
      return {
        color: showDropdown.value ? "var(--primary-color)" : isHover.value ? "var(--primary-color)" : "var(--gray-600)",
      };
    });
    return {
      menuProps,
      popoverAttr,
      showDropdown,
      activeItem,
      Popover,
      btnClick,
      iconAttrs,
      isHover,
    };
  },
  render() {
    const arrow = () => {
      return (
        <div class="m-dropdown-arrow">
          <IconMeriComponentArrowDown {...this.iconAttrs}></IconMeriComponentArrowDown>
        </div>
      );
    };
    const text = () => {
      return (
        <>
          <div class="m-dropdown-text">{this.text}</div>
          {arrow()}
        </>
      );
    };
    const button = () => {
      return (
        <>
          <button class="m-dropdown-button m-button" onClick={this.btnClick}>
            {this.text}
          </button>
          <button class="m-dropdown-button m-button">{arrow()}</button>
        </>
      );
    };
    const content = this.type === "text" ? text() : button();
    const tirggerAttrs = {
      ...this.$attrs,
      class: ["m-dropdown", this.showDropdown ? "open" : ""],
      onMouseenter: () => {
        this.isHover = true;
      },
      onMouseleave: () => {
        this.isHover = false;
      },
    };
    return (
      <Popover {...(this.popoverAttr as unknown as PopoverType)} ref="Popover">
        {{
          content: () => (
            <DropdownMenu {...(this.menuProps as any)} showDropdown={this.showDropdown} activeItem={this.activeItem}>
              {{
                ...this.$slots,
              }}
            </DropdownMenu>
          ),
          trigger: () => {
            return (
              <div {...tirggerAttrs}>{resolveWrappedSlot(this.$slots.default, (children) => children) || content}</div>
            );
          },
        }}
      </Popover>
    );
  },
});
