/**
 * @Description:
 * @author: 邓红军
 * @date: 2022/7/4
 * @fileName: Tabs
 */
import {defineComponent, h, PropType} from 'vue';
import {Item, Size} from '../../utils/types';


export const tabsProps = {
    type: {
        default: "line",
        type: String as PropType<'line' | 'segment' | 'border'>,
    },
    tip: {
        default: false,
        type: Boolean as PropType<boolean>,
    },
    size: {
        default: "medium",
        type: String as PropType<Size>,
    }
};

const Tabs = defineComponent({
    name: "Tabs",
    props: tabsProps,
    emits: ["update:modelValue"],
    setup(props, {slots, attrs, emit}) {
        return () => {
            return (
                <div class="m-tabs m-tabs--line m-tabs--line-medium">
                    <div class="m-tab m-tab__active">页签一哈哈哈哈</div>
                    <div class="m-tab">页签二</div>
                    <div class="m-tab">页签三</div>
                    <div class="m-tab">页签四</div>
                </div>
            )
        }
    }
})
export default Tabs;
