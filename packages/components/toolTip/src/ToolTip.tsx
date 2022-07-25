// 引入组件
import { nextTick, createApp, reactive } from "vue";
import { useElementBounding, useWindowSize, reactiveComputed } from '@vueuse/core'
import tooltip from './tooltip.vue'
import { useZIndex } from '../../utils/z-index'

function node() {
    return (((1 + Math.random()) * 0x10000) | 0).toString(16).substring(1);
}

function tokenFun() {
    return (node() + node() + node());
}


// 清除监听
function clearEvent(el: any) {
    if (el._tipHandler) {
        el.removeEventListener('mouseenter', el._tipHandler)
    }
    if (el._tipMouseleaveHandler) {
        el.removeEventListener('mouseleave', el._tipMouseleaveHandler)
    }
    delete el._tipHandler
    delete el._tipMouseleaveHandler
    delete el._tipOptions
    delete el._tipInstance
}




// 位置定位
function calculationLocation(el: any, target: any, placements: any) {
    if (!el || !target) return;
    el.tooltipPostiton.y = 0;
    el.tooltipPostiton.x = 0;
    target.style.width = 'fit-content'
    let el_dom = el.$el.nextElementSibling.getBoundingClientRect()
    // el_dom.height = target.offsetHeight
    let target_dom = target.getBoundingClientRect()
    if (placements === "left") {
        el.tooltipPostiton.x = target_dom.x - el_dom.width - 5
        el.tooltipPostiton.y = target_dom.y - el_dom.height / 2 + target_dom.height / 2
    } else if (placements === "bottom") {
        el.tooltipPostiton.x = target_dom.x + target_dom.width / 2 - el_dom.width / 2
        el.tooltipPostiton.y = target_dom.y + target_dom.height + 5
    } else if (placements === "right") {
        el.tooltipPostiton.x = target_dom.x + target_dom.width + 5
        el.tooltipPostiton.y = target_dom.y - el_dom.height / 2 + target_dom.height / 2
    } else if (placements === "top") {
        el.tooltipPostiton.x = target_dom.x + target_dom.width / 2 - el_dom.width / 2
        el.tooltipPostiton.y = target_dom.y - el_dom.height - 5
    } else if (placements === "leftTop") {
        el.tooltipPostiton.x = target_dom.x - el_dom.width - 5
        el.tooltipPostiton.y = target_dom.y - el_dom.height - 5
    }
    else if (placements === "leftBottom") {
        el.tooltipPostiton.x = target_dom.x - el_dom.width - 5
        el.tooltipPostiton.y = target_dom.y + target_dom.height+5
    }
    else if (placements === "rightBottom") {
        el.tooltipPostiton.x = target_dom.x + target_dom.width + 5
        el.tooltipPostiton.y = target_dom.y +  target_dom.height + 5
    }
    else if (placements === "rightTop") {
        el.tooltipPostiton.x = target_dom.x + target_dom.width + 5
        el.tooltipPostiton.y = target_dom.y - el_dom.height - 5
    }

}

// 方向
const allPlacements = ['left', 'bottom', 'right', 'top', 'leftTop', 'leftBottom', 'rightBottom', 'rightTop']
const   typeList=['light','dark']
export default {
    install(app: any) {
        app.directive('tooltip', {
            mounted(el: any, binding: any) {
                clearEvent(el)
                el._tipOptions = binding.value
                el._tipHandler = () => {
                    console.log(binding, 'nimama')
                    const limitPlacementQueue = allPlacements.filter(placement => binding.modifiers[placement])
                    const limitType=typeList.filter(placement => binding.modifiers[placement])
                    const placements = limitPlacementQueue.length ? limitPlacementQueue : allPlacements
                    if (!el._tipInstance) {
                        el._synopsis = createApp(tooltip)
                        el._root = document.createElement('div')
                        document.body.appendChild(el._root)
                        el._root.id = `tooltip_${tokenFun()}`
                        el._tipInstance = el._synopsis.mount(el._root)
                    }
                    el._tipInstance.placements = placements[0]
                   
                    el._tipInstance.limitType = limitType[0]
                    el._tipInstance.showTip()
                    el._tipInstance.text = el._tipOptions
                    nextTick(() => {
                        // console.log(el._tipInstance.el,'ddddeeee')
                        calculationLocation(el._tipInstance, el, placements[0])
                    })
                    el._scrollHandler = () => {
                        if (el._tipInstance.tooltipShow)
                            calculationLocation(el._tipInstance, el, placements[0])
                    }
                    window.addEventListener('scroll', el._scrollHandler)
                }
                el._tipMouseleaveHandler = () => {
                    if (el._tipInstance) {
                        el._tipInstance.hiddenTip()
                    }
                }
                el.addEventListener('mouseenter', el._tipHandler)
                el.addEventListener('mouseleave', el._tipMouseleaveHandler)
            },
            updated(el: any, binding: any) {
                el._tipOptions = binding.value
            },
            unmounted(el: any) {
                if (el._tipInstance) {
                    el._synopsis.unmount()
                    document.body.removeChild(el._root)
                }
                window.removeEventListener('scroll', el._scrollHandler)
            }
        })
    }
}