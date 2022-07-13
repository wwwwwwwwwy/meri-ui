/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-13 19:48:34
 * @Description: 
 */
import { assertClassBody } from '@babel/types';
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { timelineProps } from './TimelineProps'
// import { IconMeriActionAdd } from 'meri-icon'
// import "meri-icon/lib/style.css"
const Timeline = defineComponent({
    name: "Timeline",
    props: timelineProps,
    // components: { IconMeriActionAdd },
    emits: ["update:modelValue", "change", 'onChange'],
    setup(props, { slots, attrs, emit }) {
        let curIndex: Number
        // item点击事件
        function itemChange(item: any, index: any, e: any) {
            // 将当前index赋值
            curIndex = index
            console.log(curIndex)
            if (props.readonly) return
            emit("update:modelValue", item.id);
            emit('onChange', item, e)
        }
        return () => {
            let { modelValue, sort, source, direction, size, lineType, defaultColor } = props;
            const timelineProps = {
                ...attrs,
                // class: classNames
            }
            return (
                // {...timelineProps}
                <div class={['m-timeline', `m-timeline-${direction}`]} >
                    {source && source.map((item: any, index: number) => {
                        return <div key={index} class={[`m-timeline-item-${direction}`]} onClick={(e) => itemChange(item, index, e?.target)}>
                            {index != source.length - 1 ? <div class={['m-timeline-item-tail', `m-timeline-item-tail-${sort}`, `m-timeline-item-tail-${lineType}`]}></div> : null}
                            <div class={['m-timeline-item-node', `m-timeline-item-node-${sort}`, `m-timeline-item-node-${direction}-${sort}`]}>
                                {
                                    // <m-icon type="IconTick" size={size} style='background:red;font-size:12px'>
                                    // IconTick     <IconMeriActionAdd size={38} color={'red'} hoverColor={'blue'} />
                                    sort == 'icon' ? <m-icon type={item.icon}></m-icon> :
                                        (!defaultColor && sort == 'default'
                                            ? <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`]} style={{ backgroundColor: item.color }}></div>
                                            : <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`, modelValue == item.id && "m-timeline-item-node-number-content-active", index < curIndex && "m-timeline-item-node-number-content-success"]}>
                                                {sort == 'number'
                                                    ? (index < modelValue ? <m-icon type="IconTick"></m-icon> : <span class={'m-timeline-index'}>{index + 1}</span>)
                                                    : null}</div>)
                                }
                            </div>
                            <div class={['m-timeline-item-wrapper', `m-timeline-${direction}-${sort}`, `m-timeline-${size}`]}>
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