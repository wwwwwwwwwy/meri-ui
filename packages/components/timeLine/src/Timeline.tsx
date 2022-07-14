/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-14 11:37:20
 * @Description: 
 */
import { assertClassBody } from '@babel/types';
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { timelineProps } from './TimelineProps'
import { IconMeriActionAdd } from 'meri-icon'
import "meri-icon/lib/style.css"
const Timeline = defineComponent({
    name: "Timeline",
    props: timelineProps,
    emits: ["update:modelValue", "change", 'onChange'],
    setup(props, { slots, attrs, emit }) {
        let curIndex: Number
        // item点击事件
        function itemChange(item: any, index: any, e: any) {
            // 将当前index赋值
            curIndex = index
            if (props.readonly) return
            emit("update:modelValue", item.id);
            emit('onChange', item, e)
        }
        return () => {
            let { modelValue, sort, source, direction, size, lineType, defaultColor, readonly } = props;
            const timelineProps = {
                ...attrs,
                // class: classNames
            }
            return (
                // {...timelineProps}
                <div class={['m-timeline', `m-timeline-${direction}`]} >
                    {source && source.map((item: any, index: number) => {
                        return <div key={index} class={[`item-${direction}`]} onClick={(e) => itemChange(item, index, e?.target)}>
                            {index != source.length - 1 ? <div class={['item-tail', `item-tail-${sort}`, `item-tail-${lineType}`]}></div> : null}
                            <div class={['item-node', `item-node-${sort}`, `item-node-${direction}-${sort}`]}>
                                {
                                    sort == 'icon' ? <IconMeriActionAdd hoverColor={'green'} color={'red'} /> :
                                        (!defaultColor && sort == 'default'
                                            ? <div class={[`item-node-${sort}-content`, sort == 'default' && item.status && `m-timeline-${item.status}`]} style={{ backgroundColor: item.color }}></div>
                                            : <div class={[`item-node-${sort}-content`, sort == 'default' && !item.status && 'm-bg-default', sort == 'default' && item.status && `m-timeline-${item.status}`, modelValue == item.id && "item-node-number-content-active", index < curIndex && "item-node-number-content-success"]}>
                                                {sort == 'number'
                                                    ? (index < curIndex ? <m-icon type="IconTick"></m-icon> : <span class={'m-timeline-index'}>{index + 1}</span>)
                                                    : null}</div>)
                                }
                            </div>
                            <div class={['item-wrapper', `m-timeline-${direction}-${sort}`, `m-timeline-${size}`]}>
                                <div class='item-content'>{item.name}</div>
                                <div class='item-prompt'>{item.tips}</div>
                            </div>
                        </div>
                    })}
                </div >
            )
        }
    }
})

export default Timeline;