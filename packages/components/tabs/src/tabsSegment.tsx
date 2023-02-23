/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, nextTick, computed, ref, watch} from 'vue';
import {useCurrentElement, useResizeObserver} from "@vueuse/core";
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from 'meri-icon';
import {tabsProps} from "./tabsProps";

export default defineComponent({
    name: "tabsSegment",
    props: tabsProps,
    emits: ["update:modelValue", "change"],

    setup(props, {slots, attrs, emit}) {

        // 当前组件
        const el = useCurrentElement();


        watch(() => props.modelValue, async (cb) => {
            await nextTick()

        })

        void nextTick(() => {

        })


        return () => {


            return (
                <div>
                    1324646
                </div>
            )
        }
    }
})
