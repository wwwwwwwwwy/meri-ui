/*
 * @Author: Devin
 * @Date: 2022-07-13 11:25:02
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-13 14:46:38
 */
// directives/ellipsis.ts
import { App, Directive, DirectiveBinding, ref, watch } from "vue";

const tooltipDom = ref<HTMLElement>();
const isRemoveElement = ref(false);
const ellipsisDirective: Directive = {
  mounted(el: HTMLElement, bindings: DirectiveBinding) {
    bindEvent(el, bindings);
    watch(tooltipDom, () => {
      if (tooltipDom.value) {
        if (bindings.value?.enterable == undefined || bindings.value?.enterable) {
          tooltipDom.value?.addEventListener("mouseover", () => {
            isRemoveElement.value = false;
          });
          tooltipDom.value?.addEventListener("mouseout", () => {
            if (tooltipDom.value) {
              tooltipDom.value.style.display = "none";
            }
          });
        }
      }
    });
  },
  updated(el: HTMLElement, bindings: DirectiveBinding) {
    bindEvent(el, bindings);
  },
  unmounted() {
    removeTooltip();
  },
};

function bindEvent(el: HTMLElement, bindings: DirectiveBinding) {
  // 先移除上一次绑定的事件
  el.removeEventListener("mouseenter", handleMouseEnter);
  el.removeEventListener("mouseleave", removeTooltip);

  if (bindings.value === false) {
    return;
  }
  // 给当前元素设置超出隐藏
  el.style.overflow = "hidden";
  el.style.textOverflow = "ellipsis";
  el.style.whiteSpace = "nowrap";

  // 如果超出，绑定鼠标移入移出事件
  if (el.scrollWidth > el.offsetWidth) {
    el.addEventListener("mouseenter", handleMouseEnter);
    // 鼠标移出 将提示信息移除
    el.addEventListener("mouseleave", removeTooltip);
  }
}

/** 鼠标移入事件 */
function handleMouseEnter(e: any) {
  if (!tooltipDom.value) {
    // 创建浮层元素
    tooltipDom.value = document.createElement("div");
    // 将浮层插入到body中
    document.body.appendChild(tooltipDom.value);
  }
  const maxWidth = 600;
  let cssText = `
          max-width: ${maxWidth}px;
          overflow: auto;
          position: fixed;
          background: #262627;
          color: #fff;
          border-radius: 4px;
          line-height: 20px;
          padding: 10px;
          display: block;
          font-size: 12px;
          z-index: 99999;
          word-break: break-all;
        `;
  // 根据鼠标移入位置判断浮层位于左侧还是右侧，避免遮挡
  if (window.innerWidth - e.clientX < maxWidth) {
    cssText += `right:${window.innerWidth - e.clientX}px;`;
  } else {
    cssText += `left:${e.clientX + 20}px;`;
  }
  // 根据鼠标移入位置判断浮层位于上方还是下方，避免遮挡
  if (window.innerHeight - e.clientY < 600) {
    cssText += `bottom:${window.innerHeight - e.clientY}px;`;
  } else {
    cssText += `top:${e.clientY}px;`;
  }

  tooltipDom.value.style.cssText = cssText;
  // 浮层中的文字
  tooltipDom.value.innerHTML = e?.currentTarget?.innerText;
}

function removeTooltip() {
  // 隐藏浮层
  if (tooltipDom.value && !isRemoveElement.value) {
    tooltipDom.value.style.display = "none";
  }
}

export function setupEllipsisDirective(app: App) {
  app.directive("ellipsis", ellipsisDirective);
}
