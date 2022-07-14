/*
 * @Author: Devin
 * @Date: 2022-07-06 10:09:28
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-14 20:11:53
 */
import { computed, defineComponent,h } from "vue";
export default defineComponent({
  props: {
    text: { type: String, default: "" },
    disabled: { type: Boolean, default: false },
  },
  name: "m-pagination-prev",
  emits: ["click"],
  setup(props, { emit }) {
    const className = computed(() => {
      let name = ["m-page-item", "m-prev-page", { "page-item-disabled": props.disabled }];
      return name;
    });

    const onClick = () => {
      if (props.disabled) return;
      emit("click", "prev");
    };
    return () => (
      <li class={className.value} onClick={onClick}>
        {props.text ? (
          <span class="page-text">{props.text}</span>
        ) : (
          <i class="page-icon iconfont cc-arrow-left-filling"></i>
        )}
      </li>
    );
  },
});
