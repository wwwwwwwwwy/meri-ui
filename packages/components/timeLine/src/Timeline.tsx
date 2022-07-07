/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-07 14:24:22
 * @Description: 
 */
import { assertClassBody } from '@babel/types';
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { Disabled } from '../../utils/types';
import { timelineProps } from './TimelineProps'
const Timeline = defineComponent({
    name: "Timeline",
    props: timelineProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {
        return () => {
            let { sort, source, direction, size, lineType, defaultColor } = props;
            const classNames = ['m-timeline', `m-timeline-${direction}`]
            const classItemNames = ['m-timeline-item-tail', `m-timeline-item-tail-${sort}`, `m-timeline-item-tail-${lineType}`]
            const classItemNodeNames = ['m-timeline-item-node', `m-timeline-item-node-${sort}`, `m-timeline-item-node-${direction}-${sort}`]
            const classItemContentNames = ['m-timeline-item-wrapper', `m-timeline-${direction}-${sort}`, `m-timeline-${size}`]
            const timelineProps = {
                ...attrs,
                class: classNames
            }
            return (
                // {...timelineProps}
                <div class={classNames}>
                    {source && source.map((item: any, index: number) => {
                        return <div key={index} class={[`m-timeline-item-${direction}`]}>
                            {index != source.length - 1 ? <div class={classItemNames}></div> : null}
                            <div class={classItemNodeNames}>
                                {sort == 'icon' ? <i class={item.icon}>~</i> : (!defaultColor && sort == 'default' ? <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`]} style={{ backgroundColor: item.color }}></div> : <div class={[`m-timeline-item-node-${sort}-content`, sort == 'default' && 'm-timeline-default' && `m-timeline-${item.status}`]} >{sort == 'number' ? <span class={'m-timeline-index'}>{index + 1}</span> : null}</div>)}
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