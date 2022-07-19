import {App, DirectiveBinding, VNode} from "vue";
import createLoadingComponent from "./service";

const elementLoading = {
    instance: {} as any,
    options: {},
};


export default {
    mounted(el: Element, binding: DirectiveBinding) {
        elementLoading.options = {
            target: el,
            ...binding.modifiers,
        };
        //创建实例
        if (binding.value) {
            elementLoading.instance = createLoadingComponent(elementLoading.options, true);
        }
    },
    updated(el: Element, binding: DirectiveBinding) {
        if (!binding.value) {
            elementLoading?.instance?.destroy();
        }
    },
    unmounted() {
        elementLoading?.instance?.destroy();
    }
}
