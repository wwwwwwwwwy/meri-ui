/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-12 15:54:07
 * @Description: 
 */
import { assertClassBody } from '@babel/types';
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { timelineProps } from './TimelineProps'
const Timeline = defineComponent({
    name: "Timeline",
    props: timelineProps,
    emits: ["update:modelValue", "change"],
    setup(props, { slots, attrs, emit }) {
        // 点击事件
        function click(item: any, index: any, e: any) {
            if (props.readonly) return

            emit("update:modelValue", item.id);
            emit("change", item, e);
        }
        return () => {
            let { modelValue, sort, source, direction, size, lineType, defaultColor } = props;
            function getStyle(item: any, index: any) {
                const classItemNodeContents = [`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`, modelValue === item.id && "m-timeline-item-node-number-content-active", index < modelValue && "m-timeline-item-node-number-content-success"]

                // 如果是选中的
                console.log(props.modelValue, item.id)
                if (props.modelValue === item.id) {
                    classItemNodeContents.push("m-timeline-item-node-number-content-active");
                } else {
                    classItemNodeContents.push("m-timeline-item-node-number-content-success");
                }
                return classItemNodeContents
            }
            const classNames = ['m-timeline', `m-timeline-${direction}`]
            const classItemNames = ['m-timeline-item-tail', `m-timeline-item-tail-${sort}`, `m-timeline-item-tail-${lineType}`]
            const classItemNodeNames = ['m-timeline-item-node', `m-timeline-item-node-${sort}`, `m-timeline-item-node-${direction}-${sort}`]
            const classItemContentNames = ['m-timeline-item-wrapper', `m-timeline-${direction}-${sort}`, `m-timeline-${size}`]
            const timelineProps = {
                ...attrs,
                class: classNames
            }

            // 
            // let sortIcon
            // if ({ sort == 'icon') {
            //     sortIcon = <i class={item.icon}>~</i>
            // }

            // 



            return (
                // {...timelineProps}
                <div class={classNames}>
                    {source && source.map((item: any, index: number) => {
                        return <div key={index} class={[`m-timeline-item-${direction}`]} onClick={(e) => click(item, index, e?.target)}>
                            {index != source.length - 1 ? <div class={classItemNames}></div> : null}
                            <div class={classItemNodeNames}>
                                {
                                    sort == 'icon' ? <i class={item.icon}>~</i> :
                                        (!defaultColor && sort == 'default'
                                            ? <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`]} style={{ backgroundColor: item.color }}></div>
                                            : <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`, modelValue == index + 1 && "m-timeline-item-node-number-content-active", index + 1 < modelValue && "m-timeline-item-node-number-content-success"]}>
                                                {sort == 'number'
                                                    ? (index + 1 < modelValue ? <m-icon type="IconTick"></m-icon> : <span class={'m-timeline-index'}>{index + 1}</span>)
                                                    : null}</div>)
                                }
                            </div>
                            <div class={classItemContentNames}>
                                <div class='m-timeline-item-content'>{item.timestamp}</div>
                                <div class='m-timeline-item-prompt'>{item.content}</div>
                            </div>
                        </div>
                    })}
                </div >
            )
        }
    }
})

export default Timeline;