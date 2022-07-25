/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { defineComponent, h,nextTick,onMounted } from 'vue';
import emptyProps from "./EmptyProps"
import { templateRef, useEventListener } from '@vueuse/core';
import Illustration from '../../illustration'
const Empty = defineComponent({
    name: "Empty",
    components: { Illustration },
    props: emptyProps,
    emits: ['close', "update:isShow"],
    setup(props, { slots, emit }) {
        const empty = templateRef<HTMLElement>('empty')
        const content = templateRef<HTMLElement>('content')
        onMounted(()=>{
           nextTick(()=>{
              console.log(empty,content,'dom')
           })
        })
        return () => {
            const slotlist = {
                footer: slots.footer||null,
                content:slots.content||null,
            }
            const classNames=[]
            if(!props.type){
                classNames.push('m-empty-only-title')
            }
            if(props.type){
                classNames.push('m-empty-type') 
            }
            return (
                <div class={classNames} ref='empty'>
                     <aside ref='content' style={{height:'400px'}}>
                    <m-illustration title="恭喜，已成功/完成" type="noSearchResult" content="这一行是说明文本，也可以没有" v-slots={slotlist} />
                    </aside>
                </div>
            )
        }
    }
})
export default Empty;