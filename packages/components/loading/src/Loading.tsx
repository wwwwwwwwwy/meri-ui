/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Loading
 */
import {defineComponent, h, PropType, ref, watch, onMounted, nextTick, watchEffect} from 'vue';

import {templateRef} from "@vueuse/core";

export default defineComponent({
    name: "Loading",
    emits: ["update:modelValue", "change"],
    render() {
        return (<div>11111111111</div>)
    },
    setup(props, {slots, attrs, emit}) {

    }
})
