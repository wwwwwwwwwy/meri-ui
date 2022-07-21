import {App, DirectiveBinding, VNode} from "vue";
import createLoadingComponent, {LoadingReturn} from "./service";

const elementLoading = {
    instance: <LoadingReturn>{},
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
    async updated(el: Element, binding: DirectiveBinding) {

        if (binding.value && !binding.oldValue) {
            elementLoading.instance = createLoadingComponent(elementLoading.options, true);
        }

        if (!binding.value && binding.oldValue) {
            await elementLoading?.instance?.destroy();
        }
    },
    unmounted() {
        // if (elementLoading) elementLoading.instance?.destroy();
    }
}
