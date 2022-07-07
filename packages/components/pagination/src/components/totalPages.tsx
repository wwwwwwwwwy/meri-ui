/*
 * @Author: Devin
 * @Date: 2022-07-07 15:55:49
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-07 16:12:30
 */
import { defineComponent, PropType, ref, watchEffect } from "vue";

export default defineComponent({
  name: "bp-page-totalPages",
  props: {
    value: { type: [Number, String] as PropType<string>, default: 0 },
    tmpString: { type: String, default: "" },
  },
  setup(props) {
    const paramsStr = "{totalPages}";
    const text = ref("");
    watchEffect(() => {
      text.value = props.tmpString.replace(paramsStr, props.value);
    });
    return {
      text,
    };
  },
  render() {
    return (
      <div class="bp-page-totalPages">
        <p class="page-text">{this.text}</p>
      </div>
    );
  },
});
