/*
 * @Author: liutian
 * @Date: 2022-06-22 17:00
 * @LastEditors: liutian
 * @LastEditTime: 2022-06-22 17:00
 * @Description: 侧边栏
 */
import { defineComponent, h, ref, reactive, PropType, StyleValue, computed } from 'vue';
import { SidebarCustomProps } from './SidebarCustomProps'
import doubleleft from '../styles/arrow_double_left.svg'
const SidebarCustomDataL: any = reactive({
    pointX: 0,
    windowWidth: 0,
    minWidth: 0,
    maxWidth: 0,
    lineStatus: false, // 线条显示
    leftShow: true, // 左侧栏显示
    leftWidth: 0, // 左侧宽度
    leftWidthHistory: 0, // 左侧宽度 - 历史记录
    left: 0 // 容器距离坐标的距离
})
const al = { left: SidebarCustomDataL.pointX - SidebarCustomDataL.left - 1 + 'px' }
const wel = { left: SidebarCustomDataL.leftWidth - 2 + 'px' }
const widthSide = { width: SidebarCustomDataL.leftWidth + 'px' }
const sidewidth = { width: `calc(100% - ` + SidebarCustomDataL.leftWidth + `px)` }
const openCoseLeft = { left: SidebarCustomDataL.leftWidth ? SidebarCustomDataL.leftWidth : (SidebarCustomDataL.windowWidth >= 1920 ? 22 : 20) + `px` }
const SidebarCustom = defineComponent({
    name: "SidebarCustom",
    props: SidebarCustomProps,
    emits: ['click', "input", "change", 'update:modelValue'],
    setup(props, { slots, attrs, emit }) {
        const sidebarCustomClass = computed(() => ['p-sidebar-custom',
            SidebarCustomDataL.pointX && 'p-sidebar-custom-col-resize',
            SidebarCustomDataL.windowWidth >= 1920 ? 'p-sidebar-custom-large' : 'p-sidebar-custom-normal'
        ]);
        const widthSidebarCustomClass = computed(() => ['p-sidebar-custom-bar',
            { 'p-sidebar-custom-bar-change-size': props.changeSize && SidebarCustomDataL.leftWidth }
        ]);
        const openCloseHtml = computed(() => [SidebarCustomDataL.leftWidth ? 'p-sidebar-custom-btn-normal' : (slots.icon ? '' : 'p-sidebar-custom-btn-rotate')])
        console.log(openCloseHtml)
        const MSelected = (event: Event): void => {
            console.log(event)
        }
        const Htmls = document.getElementById('app')
        const Mousemove = (event: Event): void => {
            console.log(event)
        }
        const lineMove = (e: any): void => {
            if (SidebarCustomDataL.pointX) return;
            const { x } = e
            if (x - SidebarCustomDataL.left <= SidebarCustomDataL.minWidth) SidebarCustomDataL.pointX = SidebarCustomDataL.minWidth + SidebarCustomDataL.left;
            else if (x - SidebarCustomDataL.left >= SidebarCustomDataL.maxWidth) SidebarCustomDataL.pointX = SidebarCustomDataL.maxWidth + SidebarCustomDataL.left;
            else SidebarCustomDataL.pointX = x;
        }
        const lineUp = (e: any): void => {

        }
        const lineDown = (e: any): void => {

        }
        const closeLeft = (e: any): void => {

        }
        console.log(sidebarCustomClass)
        return () => {
            let mis = SidebarCustomDataL.pointX ? (<div
                class='p-sidebar-custom-line'
                style={al}
            > </div>) : null
            let widths = props.width ? (<div
                class={widthSidebarCustomClass.value as any}
                style={wel}
                onMousedown={lineDown}
            />) : null

            let slotsIcon = slots.icon ? (<slot name="icon" />) : (<doubleleft />)
            let openCloses = props.openClose ? (<div
                class={openCloseHtml.value as any}
                style={openCoseLeft}
                onClick={closeLeft.bind(this)}
            >
                {slotsIcon}
            </div>) : null

            let leftSidebar = SidebarCustomDataL.leftShow ? (<div class="p-sidebar-left"
                style={widthSide}
            >
                <slot name="left" />
            </div>) : null
            let sidebarRight = (<div class="p-sidebar-right" style={sidewidth}>
                <slot name="right" />
            </div>)

            return (
                <div
                    class={sidebarCustomClass.value as any}
                    onMousemove={lineMove}
                    onMouseup={lineUp}
                >   {mis}
                    {widths}
                    {openCloses}
                    {leftSidebar}
                    {sidebarRight}
                </div >
            )
        }
    }
})
export default SidebarCustom;