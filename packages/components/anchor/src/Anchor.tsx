/*
 * @Author: Devin
 * @Date: 2022-06-16 14:41:36
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-16 14:59:37
 */
import {
  computed,
  defineComponent,
  onBeforeUnmount,
  onMounted,
  reactive,
  toRefs,
  nextTick,
  ref,
  h,
} from "vue";
import props from "./props";
import lodash from "lodash";
import { useRouter } from "vue-router";
export default defineComponent({
  name: "Anchor",
  inheritAttrs: false,
  props,
  setup(props, { emit }) {
    const state = reactive<any>({
      active: "",
      markerID: lodash.uniqueId("anchor_"),
      scrollDom: null,
      anchorIDs: [],
      markerShow: false,
      fixeStyle: {},
      offsetTop: 0,
      isHashWeb: useRouter().options.history.base !== "",
    });
    const CcAnchor = ref();
    const activeLink = (data: any, $event: any) => {
      state.markerShow = true;
      emit("click", data);
      if (state.isHashWeb) {
        scrollTo(data.id || data.label);
      }
      nextTick(() => {
        const canScrollHeight =
          state.scrollDom.scrollHeight - state.scrollDom.offsetHeight;
        const dom = state.scrollDom.querySelector(
          "#" + (data.id || data.label)
        );
        if (!dom) return;
        if (dom.offsetTop <= canScrollHeight) {
          state.active = "#" + (data.id || data.label);

          if (props.showRail) {
            const marker: any = document.querySelector(
              `#${state.markerID}.cc-anchor-marker`
            );
            marker.style.top = $event.target.offsetTop + "px";
          }
        }
      });
    };
    const handlePageScroll = (e: any) => {
      e.stopPropagation();
      setFixe(props.offset && state.offsetTop <= e.target.scrollTop);
      let currentID = getCurrentID(e);
      if (currentID) {
        if (state.active !== "#" + currentID) {
          emit(
            "changeAhchor",
            props.sections.find((item: any) => {
              return currentID === (item.id || item.label);
            })
          );
        }
        state.active = "#" + currentID;
        state.markerShow = true;

        nextTick(() => {
          let activeDomCss = `.cc-anchor-item-label[href="#${currentID}"]`;
          if (state.isHashWeb) {
            activeDomCss = `.cc-anchor-item-label[hash-href="#${currentID}"]`;
          }
          const activeDom: any = document.querySelector(activeDomCss);

          if (props.showRail) {
            const marker: any = document.querySelector(
              `#${state.markerID}.cc-anchor-marker`
            );
            marker.style.top = activeDom.offsetTop + "px";
          }
        });
      } else {
        state.markerShow = false;
      }
    };
    const getCurrentID = (e: any) => {
      // 当前表单的的scrollTop
      const scrollTop = e.target.scrollTop + props.bound;
      const length = state.anchorIDs.length;
      let currentID;
      // 滚动距离只要大于或等于当前节点位置加上自身高度及显示下一个
      for (let i = 0; i < length; i++) {
        if (
          scrollTop === state.anchorIDs[i].offsetTop ||
          (i < length - 1 &&
            scrollTop > state.anchorIDs[i].offsetTop &&
            scrollTop < state.anchorIDs[i + 1].offsetTop)
        ) {
          currentID = state.anchorIDs[i].id;
          break;
        } else if (i === length - 1) {
          // 如果判断到一个节点，只要 scrollTop大于节点的offsetTop即可
          if (scrollTop > state.anchorIDs[i].offsetTop) {
            currentID = state.anchorIDs[i].id;
            break;
          }
        }
      }

      return currentID;
    };
    const scrollTo = (id: string) => {
      const section = state.scrollDom.querySelector("#" + id);
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    };
    const setFixe = (type: any = false) => {
      if (type) {
        state.fixeStyle[props.position] = props.offset + "px";
        state.fixeStyle.position = "fixed";
        state.fixeStyle["z-index"] = props.zIndex;
      } else {
        state.fixeStyle = {};
      }
    };
    // 增加防抖函数
    const debouncedPageScrollHandler = lodash.debounce(
      handlePageScroll,
      props.duration
    );
    onMounted(() => {
      state.offsetTop = CcAnchor.value.offsetTop;
      state.scrollDom = document.querySelector(props.target);
      props.sections.forEach((item: any) => {
        const dom = state.scrollDom.querySelector(
          "#" + (item.id || item.label)
        );
        if (dom) state.anchorIDs.push(dom);
        if (item.children && item.children.length > 0) {
          item.children.forEach((val: { id: any; label: any }) => {
            const domC = state.scrollDom.querySelector(
              "#" + (val.id || val.label)
            );
            if (domC) state.anchorIDs.push(domC);
          });
        }
        // console.log(dom.id);
      });

      state.scrollDom.addEventListener("scroll", debouncedPageScrollHandler);
    });
    onBeforeUnmount(() => {
      state.scrollDom.removeEventListener("scroll", debouncedPageScrollHandler);
    });
    const linkHref = computed(() => {
      return (node: { id: any; label: string }) => {
        return "#" + (node.id || node.label);
      };
    });
    const isHashWebFun = computed(() => {
      return (node: { id: any; label: string }) => {
        return state.isHashWeb
          ? { "hash-href": linkHref.value(node) }
          : { href: linkHref.value(node) };
      };
    });
    return {
      ...toRefs(state),
      activeLink,
      linkHref,
      isHashWebFun,
      scrollTo,
      CcAnchor,
    };
  },
  render() {
    let { showBackground, markerShow, width, fixeStyle } = this;
    const classes = [
      "m-anchor",
      showBackground && this.markerShow ? "showBackground" : "",
    ];
    const style = { width, ...fixeStyle };
    return <div></div>;
  },
});
