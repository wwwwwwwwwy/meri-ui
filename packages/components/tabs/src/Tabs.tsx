import { defineComponent, h } from 'vue';
import { Item } from '../../utils/types';
import tabsProps from "./TabsProps"

const Tabs = defineComponent({
    name: "Tabs",
    props: tabsProps,
    emits: ["update:modelValue"],
    setup(props, { slots, attrs, emit }) {

        const click = (item: Item, e: Event) => {
            if (item.disabled) return;
            emit("update:modelValue", item.id);
        }


        return () => {
            const disabled = props.disabled;
            // 获取按钮是Icon 合适对应得Button
            const classNames = ['m-tabs'];

            if (disabled) classNames.push("disabled")

            const DomProps = {
                ...attrs,
                class: classNames,
            };

            // 获取当前对象是否是选中的对象
            const hasOn = (item: Item) => {
                return props.modelValue === item.id;
            }

            // 获取当前的样式
            const getStyle = (item: Item) => {
                const classNames = ["item"];
                if (hasOn(item)) classNames.push("on");
                if (item.disabled) classNames.push("disabled");
                return classNames;
            }

            return (
                <div {...DomProps}>
                    {
                        props.items.map((item) => {
                            return <div class={getStyle(item)} onClick={(e) => click(item, e)}>
                                {item.name}
                            </div>
                        })
                    }
                </div>
            )
        }
    }
})
export default Tabs;