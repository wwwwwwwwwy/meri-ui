/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-13 15:16:23
 */
import { Directive, ref, watch } from "vue";
import { getMouseCoordinate } from "./tools";

let EllipsisID: string = "EllipsisID";
let isRemoveElement = true;
let scrollNode: HTMLElement[] = [];
let isOut = false; // 是否再延迟时间内移出元素
let overTime = 0;
let outTime = 0;
let overTimer: string | number | NodeJS.Timeout | undefined = undefined;
let outTimer: string | number | NodeJS.Timeout | undefined = undefined;
function clearTime() {
  outTime = 0;
  overTime = 0;
  clearTimeout(overTimer);
  clearTimeout(outTimer);
}
function clearEllipsis() {
  let box = document.querySelector("#" + EllipsisID);
  box?.remove();
}
const EllipsisOverFun: (...arg: any) => any = (e: MouseEvent, el: HTMLElement, binding: any) => {
  isOut = false;
  clearEllipsis();
  clearTime();
  isRemoveElement = true;
  // 获取鼠标进入元素的时间
  overTime = new Date().getTime();
  overTimer = setTimeout(() => {
    // 如果鼠标未离开，或者
    if (isOut) {
      return;
    }
    if (document.querySelector("#" + EllipsisID)) {
      document.querySelector("#" + EllipsisID)?.remove();
    }
    const Ellipsis: HTMLDivElement = document.createElement("div");
    Ellipsis.classList.add("ellipsis-title");
    Ellipsis.id = EllipsisID;
    const maxWidth = 500;
    const EllipsisWidth = el.scrollWidth > maxWidth ? maxWidth : el.scrollWidth;
    if (EllipsisWidth === 0) {
      return;
    }

    // 设置元素位置
    // 根据鼠标移入位置判断浮层位于左侧还是右侧，避免遮挡
    if (window.innerWidth - e.clientX < maxWidth) {
      Ellipsis.style.right = `${window.innerWidth - e.clientX}px`;
    } else {
      Ellipsis.style.left = `${e.clientX + 20}px`;
    }
    // 根据鼠标移入位置判断浮层位于上方还是下方，避免遮挡
    if (window.innerHeight - e.clientY < 600) {
      Ellipsis.style.bottom = `${window.innerHeight - e.clientY}px`;
    } else {
      Ellipsis.style.top = `${e.clientY}px`;
    }
    // setEllipsisPosX(e, EllipsisWidth, Ellipsis);
    // setEllipsisPosY(e, EllipsisWidth, Ellipsis);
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
    clearTime();
  }, binding.value?.time || 300);
};
const EllipsisOutFun: (...arg: any) => any = (e: MouseEvent, binding) => {
  // 获取离开元素的时间
  outTime = new Date().getTime();
  if (outTime - overTime < 300) {
    clearTime();
  } else {
    outTimer = setTimeout(() => {
      if (isRemoveElement) {
        clearEllipsis();
        clearTime();
      }
    }, binding.value?.time || 300);
  }
};
// 当滚动事件触发后移除元素
function onScrollEvent() {
  clearEllipsis();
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
function setEllipsisPosX(e: MouseEvent, EllipsisWidth: number, Ellipsis: HTMLDivElement) {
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
function setEllipsisPosY(e: any, EllipsisWidth: number, Ellipsis: HTMLDivElement) {
  const mousePos = getMouseCoordinate(e);
  let winHeight: number = 0;
  if (window.innerHeight) {
    winHeight = window.innerHeight;
  } else if (document.body && document.body.clientHeight) {
    winHeight = document.body.clientHeight;
  }
  if (mousePos.y * 2 >= winHeight) {
    Ellipsis.style.top = mousePos.y + "px";
  } else {
    Ellipsis.style.top = mousePos.y + 10 + "px";
  }
}
export const vEllipsis: Directive = {
  mounted(el, binding) {
    if (el.scrollWidth > el.offsetWidth) {
      el.addEventListener("mouseover", (e: MouseEvent) => {
        EllipsisOverFun(e, el, binding);
      });
      el.addEventListener("mouseout", (e: MouseEvent) => {
        EllipsisOutFun(e, binding);
      });
    }
  },
};
