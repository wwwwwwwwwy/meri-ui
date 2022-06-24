/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-06-24 17:58:30
 * @Description: 
 */
import { assertClassBody } from '@babel/types';
import { defineComponent, h, ref, PropType, computed } from 'vue'

import { Disabled } from '../../utils/types';

const TimelineProps = {

} as const;

const Timeline = defineComponent({
    name: "Timeline",
    props: TimelineProps,
    emits: [],
    setup(props, { slots, attrs, emit }) {
        return () => {
            return (
                <div></div>
            )
        }
    }
})
export default Timeline;
