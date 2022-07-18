/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-15 11:18:34
 * @Description: 
 */
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { stepsProps } from './StepsProps'
import * as components from "meri-icon";
import "meri-icon/lib/style.css"
const Steps = defineComponent({
    name: "Steps",
    props: stepsProps,
    emits: ["update:modelValue", 'change'],
    setup(props, { slots, attrs, emit }) {
        const IconMeriActionDone = components['IconMeriActionDone'];
        let curIndex: Number
        props.source.forEach((_item: any, _index: number) => {
            if (_item.id == props.modelValue) {
                curIndex = _index
            }
        })
        // item点击事件
        function itemChange(_item: any, _index: Number, e: any) {
            // 将当前index赋值
            curIndex = _index
            if (props.readonly) return
            emit("update:modelValue", _item.id);
            emit('change', _item, e)
        }
        return () => {
            let { modelValue, category, source, layout, size, lineType, defaultColor, readonly } = props;
            let classNames = ['m-steps', `m-steps-${layout}`]
            const stepsProps = {
                ...attrs,
                class: classNames
            }
            return (
                // {...stepsProps}
                <div {...stepsProps} >
                    {source && source.map((_item: any, _index: Number) => {
                        let CurrenIcon: any;
                        if (category == 'icon') {
                            CurrenIcon = components[_item.icon];
                        }
                        return <div key={_index} class={[`item-${layout}`]} onClick={(e) => itemChange(_item, _index, e?.target)}>
                            {_index != source.length - 1 ? <div class={['item-tail', `item-tail-${category}`, `item-tail-${lineType}`]}></div> : null}
                            <div class={['item-node', `item-node-${category}`, `item-node-${layout}-${category}`]}>
                                {
                                    category == 'icon' ? <CurrenIcon size={16} color={modelValue == _item.id || _index < curIndex ? '#246FE5' : ''} /> :
                                        (!defaultColor && category == 'default'
                                            ? <div class={[`item-node-${category}-content`, category == 'default' && _item.status && `m-steps-${_item.status}`]} style={{ backgroundColor: _item.color }}></div>
                                            : <div class={[`item-node-${category}-content`, category == 'default' && !_item.status && 'm-bg-default', category == 'default' && _item.status && `m-steps-${_item.status}`, modelValue == _item.id && "item-content-active", _index < curIndex && "item-content-success"]}>
                                                {category == 'number'
                                                    ? (_index < curIndex ? <IconMeriActionDone size={8} color={'#246FE5'}></IconMeriActionDone> : <span class={'m-steps-index'}>{_index + 1}</span>)
                                                    : null}</div>)
                                }
                            </div>
                            <div class={['item-wrapper', `m-steps-${layout}-${category}`, `m-steps-${size}`, !readonly && 'item-wrapper-hover']}>
                                <div class='item-title'>{_item.title}</div>
                                <div class='item-prompt'>{_item.tips}</div>
                            </div>
                        </div>
                    })}
                </div >
            )
        }
    }
})

export default Steps;