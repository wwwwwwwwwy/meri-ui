/*
 * @Author: liutian
 * @Date: 2022-06-22 17:00
 * @LastEditors: liutian
 * @LastEditTime: 2022-06-22 17:00
 * @Description: 侧边栏
 */

import { defineComponent, h, ref, reactive, PropType, StyleValue, computed, onMounted, watch } from 'vue';
import { SidebarCustomProps } from './SidebarCustomProps'
import doubleleft from '../styles/img/Group4.svg'
import doubleright from '../styles/img/1.svg'
import { template } from 'lodash';
import Lefta from "./icon/lefta"
import Righta from "./icon/righta"
const typeObj = {
    lefta: <Lefta />,
    right: <Righta />
}
const SidebarCustom = defineComponent({
    name: "SidebarCustom",
    props: SidebarCustomProps,
    emits: ['click', "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {
        const num = ref(1)
        const ifButtonShow = ref(props.show) // 左侧还是右侧图标
        const rightPonsition = ref(props.width)
        const boxWidth = ref(0)
        const backgroundClick = ref('')
        const divDraggble = ref('')
        const widthO = ref(props.width) // 默认宽度
        const ifShowDivs = ref(true)
        const onClickHideRight = () => { // 点击切换是否展示 侧边框
            ifButtonShow.value = !ifButtonShow.value
            if (ifButtonShow.value) {
                ifShowDivs.value = true
                num.value = 1
            }
            onMouns.clickDon = false
            widthO.value = props.width
            rightPonsition.value = widthO.value
        }
        const onMouns = reactive({
            clickDon: false
        })
        const clickDivHide = () => {
            onMouns.clickDon = true
            ifShowDivs.value = false
        }
        const onMouseout = () => {
            onMouns.clickDon = false
            ifShowDivs.value = true
        }
        const onMousedown = (ev: Event) => {
            onMouns.clickDon = true
            boxWidth.value = 100
            backgroundClick.value = '#246FE5'
        }
        const onDragendCheng = (ev: any) => {
            if (num.value == 1) {
                num.value = ev.clientX
            }
            if (onMouns.clickDon) {
                let ass = Number(props.width) + ev.clientX - num.value + 10
                if (ass < 680 && ev.clientX > 0) {
                    rightPonsition.value = Number(props.width) + ev.clientX - num.value + 10
                    if (ass < 240) {
                        rightPonsition.value = 240
                    } else {
                        rightPonsition.value = Number(props.width) + ev.clientX - num.value + 10
                    }
                } else if (ev.clientX > 680) {
                    rightPonsition.value = 680
                }
                onMouns.clickDon = false
                ifShowDivs.value = true
                widthO.value = rightPonsition.value
            }
        }
        const onMousemove = (ev: any) => {
            if (num.value == 1) {
                num.value = ev.clientX
            }
                let ass = Number(props.width) + ev.clientX - num.value + 10
                if (ass < 680 && ev.clientX > 0) {
                    rightPonsition.value = Number(props.width) + ev.clientX - num.value + 10
                    if (ass < 240) {
                        rightPonsition.value = 240
                    } else {
                        rightPonsition.value = Number(props.width) + ev.clientX - num.value + 10
                    }
                } else if (ev.clientX > 680) {
                    rightPonsition.value = 680
                }
                onMouns.clickDon = false
                ifShowDivs.value = true
                widthO.value = rightPonsition.value
        }

        return () => {
            let divDraggble: any = ''
            let divClick: any = ''
            if (!ifButtonShow.value) {
                ifShowDivs.value = false
            }
            if (props.changeSize) {
                //   可拖动线条
                divDraggble = ifButtonShow.value ? <div draggable="true" onMouseup={onMouseout} onDrag={onMousemove} onDragend={onDragendCheng} class={['p-dragAnddrop', onMouns.clickDon ? 'backgroundClick' : null]} style={['left:' + (Number(rightPonsition.value) + 10) + 'px']}></div> : <div style={['width:12px', 'height:100%', 'background:#F1F4F6;']}></div>
                //    辅助显示线条
                divClick = !ifShowDivs.value ? null : <div onMousedown={clickDivHide} class={['p-dragAnddrop-hover']} style={['left:' + (Number(rightPonsition.value) + 10) + 'px']} ></div>
            } else {
                divDraggble = <div style={['width:12px', 'height:100%', 'background:#F1F4F6;']}></div>
            }

            // const iconRight = !ifButtonShow.value ? (<div class={'p-SidebarCustomProps-icon'}> <img class={'icon-img-right'} onClick={(onClickHideRight)} src={doubleright} /></div>) : <div class={'p-SidebarCustomProps-icon'}> <span><img class={'icon-img-left'} onClick={(onClickHideRight)} src={doubleleft} style={'left:' + (Number(widthO.value) - 16) + 'px'} /></span></div>
            const iconRight = !ifButtonShow.value ? (<div class={'p-SidebarCustomProps-icon'}> <span class={'icon-img-right'} onClick={(onClickHideRight)}  >{typeObj.right}</span></div>) : <div class={'p-SidebarCustomProps-icon'}> <span><span class={'icon-img-left'} onClick={(onClickHideRight)} style={'left:' + (Number(widthO.value) - 16) + 'px'} >{typeObj.lefta}</span></span></div>

            //   切换 左右icon
            const ifShowDiv = ifButtonShow.value ? (<div class={['p-SidebarCustomProps',]} style={'width:' + widthO.value + 'px'}><div class={['p-content']}>{slots.default && slots.default()} </div> {iconRight}</div>) : iconRight

            return (
                <div class={'p-SidebarCustomProps-box'} onDragenter={onMousedown} style={'width:' + boxWidth + '%'}>
                    {ifShowDiv}
                    {divClick}
                    {divDraggble}
                </div>

            )
        }
    }
})
export default SidebarCustom;