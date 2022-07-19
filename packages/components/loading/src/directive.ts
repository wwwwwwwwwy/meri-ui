import {App, DirectiveBinding, VNode} from "vue";
import createLoadingComponent from "./service";

const elementLoading = {
    instance: null as any,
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
        console.log(binding);

        if (binding.value && !binding.oldValue) {
            elementLoading.instance = createLoadingComponent(elementLoading.options, true);
        }

        if (!binding.value && binding.oldValue) {
            elementLoading?.instance?.destroy();
        }
    },
    unmounted() {
        if (elementLoading) elementLoading.instance?.destroy();
    }
}
