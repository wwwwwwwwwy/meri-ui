/*
 * @Author: Devin
 * @Date: 2022-06-16 17:57:03
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-17 11:02:18
 */
import { Directive } from "vue";
import lodash from "lodash";
import { getMouseCoordinate } from "./tools";

let EllipsisID: string = "EllipsisID";
let isRemoveElement = true;
export const vEllipsis: Directive = {
  mounted(el, binding) {
    if (el.scrollWidth > el.offsetWidth) {
      const EllipsisOverFun = (e: MouseEvent) => {
        if (document.querySelector("#" + EllipsisID)) {
          document.querySelector("#" + EllipsisID)?.remove();
        }
        const Ellipsis: HTMLDivElement = document.createElement("div");
        Ellipsis.classList.add("ellipsis-title");
        Ellipsis.id = EllipsisID;
        const EllipsisWidth = el.scrollWidth > 500 ? 500 : el.scrollWidth;
        setEllipsisPosX(e, EllipsisWidth, Ellipsis);
        setEllipsisPosY(e, EllipsisWidth, Ellipsis);
        Ellipsis.innerHTML = binding.value?.title || el.innerHTML;
        if (binding.value?.enterable == undefined || binding.value?.enterable) {
          Ellipsis.addEventListener("mouseover", () => {
            isRemoveElement = false;
          });
          Ellipsis.addEventListener("mouseout", () => {
            Ellipsis.remove();
          });
        }
        document.querySelector("body")?.append(Ellipsis);
      };
      const EllipsisOutFun = (e: MouseEvent) => {
        let box = document.querySelector("#" + EllipsisID);
        if (isRemoveElement) {
          box?.remove();
        }
      };
      el.addEventListener("mouseover", lodash.debounce(EllipsisOverFun, 300));
      el.addEventListener("mouseout", lodash.debounce(EllipsisOutFun, 300));
    }
  },
};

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
