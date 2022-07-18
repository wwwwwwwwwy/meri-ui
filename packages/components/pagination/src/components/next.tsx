/*
 * @Author: Devin
 * @Date: 2022-07-06 10:09:28
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-07 16:30:28
 */
import { defineComponent, computed,h } from "vue";
export default defineComponent({
  name: "m-pagination-next",
  props: { text: { type: String, default: "" }, disabled: { type: Boolean, default: false } },
  emits: ["click"],
  setup(props, { emit }) {
    const className = computed(() => {
      let name = ["m-page-item", "m-next-page", { "page-item-disabled": props.disabled }];
      return name;
    });

    const onClick = () => {
      if (props.disabled) return;
      emit("click", "next");
    };
    return () => (
      <li class={className.value} onClick={onClick}>
        {props.text ? (
          <span class="page-text">{props.text}</span>
        ) : (
          <i class="page-icon iconfont cc-arrow-right-filling"></i>
        )}
      </li>
    );
  },
});
