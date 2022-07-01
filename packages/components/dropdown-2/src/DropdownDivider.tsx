/*
 * @Author: Devin
 * @Date: 2022-06-29 16:07:58
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-01 17:28:59
 */
import { h, defineComponent, Fragment } from "vue";

export default defineComponent({
  name: "DropdownDivider",
  render() {
    const left = () => {
      return <div class="m-dropdown-divider-left"></div>;
    };
    const text = () => {
      return <span class="m-dropdown-divider-text">{this.$attrs.label}</span>;
    };
    const right = () => {
      return <span class="m-dropdown-divider-right"></span>;
    };
    const content = () => {
      return (
        <Fragment>
          {this.$attrs.label ? (
            <Fragment>
              {left()}
              {text()}
              {right()}
            </Fragment>
          ) : (
            <div class="m-dropdown-divider-line"></div>
          )}
        </Fragment>
      );
    };

    return (
      <div
        class={[
          `m-dropdown-divider`,
          this.$attrs.label
            ? "m-dropdown-divider-text"
            : "m-dropdown-divider-notext",
        ]}
      >
        {content()}
      </div>
    );
  },
});
