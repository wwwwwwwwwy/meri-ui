// @ts-nocheck
/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: chenpeng 1983029606@qq.com
 * @LastEditTime: 2023-03-27 18:50:33
 * @Description:
 */
import { defineComponent, h, ref, PropType, computed, onMounted, inject, watch } from 'vue'

import { stepProps } from './StepProps'
import * as components from 'meri-icon'
import 'meri-icon/lib/style.css'
import position from '../../utils/position'
const Step = defineComponent({
    name: 'Step',
    props: stepProps,
    inject: ['stepsProps'],
    setup(props, { slots, attrs, emit }) {
        const parentProps = inject('parentProps')
        const active = inject('activeStep')
        const IconMeriActionDone = components['IconMeriActionDone']
        let titleSize: number
        let CurrenIcon: any
        let activeStep: number
        onMounted(() => {
            activeStep = active.value * 1
            let parentList = document.getElementsByClassName('m-steps')
            let parentIndex = 0
            for (let i = 0; i < parentList.length; i++) {
                let itemList = parentList[i].getElementsByClassName('m-step-line')
                itemList.length ? (itemList[itemList.length - 1].style.display = 'none') : ''
                for (let i = 0; i < itemList.length; i++) {
                    itemList[i].setAttribute('data-id', i + 1)
                }
            }
        })
        // item点击事件
        function itemChange(item: number, e: any) {
            if (parentProps.readonly == 'true') return
            // 将当前index赋值
            parentProps.changeModel(item.index)
        }
        // 设置间距padding
        const stylePadding = computed(() => {
            if (typeof props.space !== 'number') {
                Number(props.space)
            }
            return {
                '--padding-vertical': parentProps.layout == 'vertical' ? parentProps.space + 'px' : 0,
                '--padding-horizontal': parentProps.layout == 'horizontal' ? parentProps.space / 2 + 'px' : 0
            }
        })
        return () => {
            const { category, source, layout, size, lineType, defaultColor, readonly, space } = parentProps
            const { title, description, color, status, icon, index } = props
            const lineClass = [`m-step-line-${category}-${size}`, 'm-step-line', `line-${lineType}`]
            const markClass = [
                'm-step-item',
                `m-step-mark-${size}-${category}`,
                category !== 'default' && readonly == 'true' && 'm-step-label-not',
                category !== 'default' && !readonly && 'm-step-label-hover'
            ]
            const markContentClass = [
                `m-step-mark-${size}-${category}-content`,
                `${category == 'default'}` && `${status}` && `is-${status}`
            ]
            if (category == 'icon') {
                CurrenIcon = components[icon]
            }
            let classNames = ['m-steps', `is-${layout}`]
            const mainClassName = ['m-step-main', `is-${size}`]
            if (category !== 'default') {
                if (readonly == 'true') {
                    mainClassName.push('m-step-main-not')

                } else {
                    mainClassName.push('m-step-main-hover')
                }
            }
            // 间距设置
            titleSize = new Blob([title]).size
            const stepsProps = {
                ...attrs,
                class: classNames
            }
            const classs = [`m-step-item-${layout}`]

            return (
                <div
                    class={classs}
                    onClick={e => itemChange(props, e?.target)}
                    style={
                        {
                            '--padding-vertical': stylePadding.value['--padding-vertical'],
                            '--padding-horizontal': stylePadding.value['--padding-horizontal']
                        } as any
                    }
                >
                    <div class={lineClass}></div>
                    <div class={markClass}>
                        {category == 'icon' ? (
                            <CurrenIcon
                                size={size == 'small' ? 16 : 20}
                                color={active.value >= index ? '#246FE5' : ''}
                            ></CurrenIcon>
                        ) : defaultColor == 'false' && category === 'default' && color ? (
                            <div
                                class={markContentClass}
                                style={{ backgroundColor: category === 'default' && !status ? color : '' }}
                            ></div>
                        ) : (
                            <div
                                class={markContentClass}
                                class={[
                                    active.value == index && category !== 'default' && 'm-step-mark-active',
                                    index < active.value && category !== 'default' && 'm-step-success'
                                ]}
                                style={{ backgroundColor: category === 'default' && !status ? color : '' }}
                            >
                                {category == 'number' ? (
                                    index < active.value ? (
                                        <svg
                                            width={size == 'small' ? 8 : 10}
                                            height={size == 'small' ? 8 : 10}
                                            viewBox="0 0 9 7"
                                            fill="none"
                                            xmlns="http://www.w3.org/2000/svg"
                                        >
                                            <path
                                                d="M7.9413 1.31435L3.31446 5.94119L1.00011 3.62684"
                                                stroke="#246FE5"
                                                stroke-linecap="round"
                                                stroke-linejoin="round"
                                            />
                                        </svg>
                                    ) : (
                                        <span class={'m-step-index'}>{index + 1}</span>
                                    )
                                ) : null}
                            </div>
                        )}
                    </div>
                    <div
                        class={mainClassName}
                        style={{
                            marginLeft:
                                layout == 'vertical'
                                    ? category == 'default'
                                        ? '16px'
                                        : size == 'medium'
                                            ? '32px'
                                            : '24px'
                                    : 0,
                            marginTop:
                                layout == 'horizontal'
                                    ? size == 'medium'
                                        ? category == 'default'
                                            ? '16px'
                                            : '28px'
                                        : category == 'default'
                                            ? '14px'
                                            : '20px'
                                    : 0
                        }}
                    >
                        {titleSize >= 30 ? (
                            <m-tips content={title} showArrow={false} placement={'top-start'} theme="darkTransparent">
                                <div class="m-step-title">{slots.title ? slots.title?.() : title}</div>
                            </m-tips>
                        ) : (
                            <div class="m-step-title">{slots.title ? slots.title?.() : title}</div>
                        )}
                        <div class="m-step-description">{slots.description ? slots.description?.() : description}</div>
                    </div>
                </div>
            )
        }
    }
})

export default Step
