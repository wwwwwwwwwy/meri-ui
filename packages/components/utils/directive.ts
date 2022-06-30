/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-30 18:05:14
 */
import { Directive, ref, watch } from "vue";
import lodash from "lodash";
import { getMouseCoordinate } from "./tools";

let EllipsisID: string = "EllipsisID";
let isRemoveElement = true;
let scrollNode: HTMLElement[] = [];
export const vEllipsis: Directive = {
  mounted(el, binding) {
    const aa = ref(binding.value?.showDropdown);
    watch(aa, () => {
      console.log(333333333);
    });
    if (el.scrollWidth > el.offsetWidth) {
      const EllipsisOverFun = (e: MouseEvent) => {
        isRemoveElement = true;
        if (document.querySelector("#" + EllipsisID)) {
          document.querySelector("#" + EllipsisID)?.remove();
        }
        const Ellipsis: HTMLDivElement = document.createElement("div");
        Ellipsis.classList.add("ellipsis-title");
        Ellipsis.id = EllipsisID;
        const EllipsisWidth = el.scrollWidth > 500 ? 500 : el.scrollWidth;
        // 设置元素位置
        setEllipsisPosX(e, EllipsisWidth, Ellipsis);
        setEllipsisPosY(e, EllipsisWidth, Ellipsis);
        // 设置元素内容
        Ellipsis.innerHTML = binding.value?.title || el.innerHTML;
        if (binding.value?.enterable == undefined || binding.value?.enterable) {
          Ellipsis.addEventListener("mouseover", () => {
            isRemoveElement = false;
          });
          Ellipsis.addEventListener("mouseout", () => {
            Ellipsis.remove();
          });
        }
        scrollNode = [];
        // 滚动时清除元素
        bindScrollEvent(el);
        document.querySelector("body")?.append(Ellipsis);
      };
      const EllipsisOutFun = (e: MouseEvent) => {
        let box = document.querySelector("#" + EllipsisID);

        if (isRemoveElement) {
          box?.remove();
        }
      };
      el.addEventListener(
        "mouseover",
        lodash.debounce(EllipsisOverFun, binding.value?.time || 300)
      );
      el.addEventListener(
        "mouseout",
        lodash.debounce(EllipsisOutFun, binding.value?.time || 300)
      );
    }
  },
  updated() {
    
    console.log('updated');
  },
};
// 当滚动事件触发后移除元素
function onScrollEvent() {
  let box = document.querySelector("#" + EllipsisID);
  box?.remove();
  unbindScrollEvent();
}
// 获取绑定元素的父级元素的滚动事件
function bindScrollEvent(e: HTMLElement) {
  if (scrollNode.length) return;
  let node = e;
  while (node.parentElement) {
    node = node.parentElement;
    node.addEventListener("scroll", onScrollEvent);
    scrollNode.push(node);
  }
}
function unbindScrollEvent() {
  for (const node of scrollNode) {
    node.removeEventListener("scroll", onScrollEvent);
  }
  scrollNode = [];
}
function setEllipsisPosX(
  e: MouseEvent,
  EllipsisWidth: number,
  Ellipsis: HTMLDivElement
) {
  Ellipsis.style.maxWidth = EllipsisWidth + "px";
  const mousePos = getMouseCoordinate(e);
  let winWidth: number = 0;
  if (window.innerWidth) {
    winWidth = window.innerWidth;
  } else if (document.body && document.body.clientWidth) {
    winWidth = document.body.clientWidth;
  }
  // 当窗口大小小于文本大小是设置Ellipsis宽度
  if (EllipsisWidth >= winWidth) {
    Ellipsis.style.width = winWidth - 40 + "px";
  } else if (mousePos.x + EllipsisWidth >= winWidth - 20) {
    Ellipsis.style.left = winWidth - EllipsisWidth - 20 + "px";
  } else {
    Ellipsis.style.left = mousePos.x + "px";
  }
}
function setEllipsisPosY(
  e: any,
  EllipsisWidth: number,
  Ellipsis: HTMLDivElement
) {
  const mousePos = getMouseCoordinate(e);
  let winHeight: number = 0;
  if (window.innerHeight) {
    winHeight = window.innerHeight;
  } else if (document.body && document.body.clientHeight) {
    winHeight = document.body.clientHeight;
  }
  if (mousePos.y * 2 >= winHeight) {
    Ellipsis.style.top = mousePos.y + "px";
    // Ellipsis.style.marginBottom =  40 + "px";
  } else {
    Ellipsis.style.top = mousePos.y + 10 + "px";
    // Ellipsis.style.marginTop =  10 + "px";
  }
}
