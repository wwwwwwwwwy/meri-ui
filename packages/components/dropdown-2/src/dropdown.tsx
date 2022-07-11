/*
 * @Author: Devin
 * @Date: 2022-06-28 17:38:25
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-11 17:04:17
 */
import { computed, defineComponent, Fragment, h, ref } from "vue";
import Popover from "../../popover";
import { PopoverType } from "../../popover/src/props";
import { resolveWrappedSlot } from "../../utils/resolve-slot";
import DropdownMenu from "./DropdownMenu";
import props from "./props";
export default defineComponent({
  name: "Dropdown2",
  props,
  inheritAttrs: false,
  emits: ["show", "close", "btnClick"],
  setup(props, { emit, slots }) {
    const menuProps = computed(() => {
      return {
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
      trigger: "click",
      padding: "0px",
      radius: "4px",
      showArrow: false,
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
    return {
      menuProps,
      popoverAttr,
      showDropdown,
      activeItem,
      Popover,
      btnClick,
    };
  },
  render() {
    console.log(resolveWrappedSlot(this.$slots.empty, (children) => children));

    const arrow = () => {
      return <div class="m-dropdown-arrow iconfont cc-arrow-down-filling"></div>;
    };
    const text = () => {
      return (
        <Fragment>
          <div class="m-dropdown-text">{this.text}</div>
          {arrow()}
        </Fragment>
      );
    };
    const button = () => {
      return (
        <Fragment>
          <button class="m-dropdown-button m-button" onClick={this.btnClick}>
            {this.text}
          </button>

          <button class="m-dropdown-button m-button">{arrow()}</button>
        </Fragment>
      );
    };
    const empty = () =>{
      return 
    }
    const content = this.type === "text" ? text() : button();
    return (
      <Popover {...(this.popoverAttr as unknown as PopoverType)} ref="Popover">
        {{
          content: () => (
            <DropdownMenu {...(this.menuProps as any)} showDropdown={this.showDropdown} activeItem={this.activeItem}>
              {{
                ...this.$slots
              }}
            </DropdownMenu>
          ),
          trigger: () => {
            return (
              <div class={["m-dropdown", this.showDropdown ? "open" : ""]}>
                {resolveWrappedSlot(this.$slots.default, (children) => children) || content}
              </div>
            );
          },
        }}
      </Popover>
    );
  },
});
