// @ts-nocheck
/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-24 10:42:07
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-06-30 11:06:30
 * @Description:
 */
import { defineComponent, h, computed, onMounted, inject } from 'vue'
import { stepProps } from './StepProps'
import * as components from 'meri-icon'
import 'meri-icon/lib/style.css'

const Step = defineComponent({
    name: 'Step',
    props: stepProps,
    inject: ['stepsProps'],
    setup(props, { slots }) {
        const parentProps = inject('parentProps')
        const active = inject('activeStep')
        let titleSize: number
        let CurrenIcon: any
        onMounted(() => {
            let parentList = document.getElementsByClassName('m-steps')
            for (let i = 0; i < parentList.length; i++) {
                let itemList = parentList[i].getElementsByClassName('m-step-line')
                itemList.length ? (itemList[itemList.length - 1].style.display = 'none') : ''
                for (let i = 0; i < itemList.length; i++) {
                    itemList[i].setAttribute('data-id', i + 1)
                }
            }
        })
        // item点击事件
        function itemChange(item: number, event: any) {
            if (parentProps.category === 'default' || parentProps.readonly == 'true') return
            // 将当前index赋值
            parentProps.changeModel(item, event)
        }
        // 设置间距padding
        const stylePadding = computed(() => {
            if (typeof props.space !== 'number') {
                Number(props.space)
            }
            return {
                '--padding-vertical': parentProps.layout === 'vertical' ? parentProps.space + 'px' : 0,
                '--padding-horizontal': parentProps.layout === 'horizontal' ? parentProps.space / 2 + 'px' : 0
            }
        })
        const renderTitle = () => {
            return <div class="m-step-title">{slots.title ? slots.title?.() : props.title}</div>
        }
        return () => {
            const { category, layout, size, lineType, defaultColor, readonly } = parentProps
            const { title, description, color, status, icon, index } = props
            const lineClass = [`m-step-line-${category}-${size}`, 'm-step-line', `line-${lineType}`]
            const markClass = [
                'm-step-item',
                `m-step-item-${size}-${category}`,
                `m-step-mark-${size}-${category}`,
                category !== 'default' && readonly == 'true' && 'is-disabled',
            ]
            const markContentClass = [
                `m-step-mark-${size}-${category}-content`,
                `${category === 'default'}` && `${status}` && `is-${status}`
            ]
            const mainClassName = ['m-step-main', `m-step-${size}`, category !== 'default' && readonly == 'false' && 'm-step-main-hover', category !== 'default' && readonly == 'true' && 'is-disabled']
            if (category === 'icon') {
                CurrenIcon = components[icon]
            }
            titleSize = slots.title ? new Blob([slots.title?.()[0].children]).size : new Blob([title]).size

            return (
                <div
                    class={[`m-step-item-${layout}`]}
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
                        {category === 'icon' ? (
                            slots.defaultImg || slots.activeImg ? <span class={[size === 'small' ? 'item-img16' : 'item-img20']}>{active.value >= index ? slots.defaultImg?.() : slots.activeImg?.()}</span> : (<CurrenIcon
                                size={size === 'small' ? 16 : 20}
                                color={active.value >= index ? '#246FE5' : ''}
                            ></CurrenIcon>)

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
                                    index < active.value && category !== 'default' && 'm-step-mark-success'
                                ]}
                                style={{ backgroundColor: category === 'default' && !status ? color : '' }}
                            >
                                {category === 'number' ? (
                                    index < active.value ? (
                                        <svg
                                            width={size === 'small' ? 8 : 10}
                                            height={size === 'small' ? 8 : 10}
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
                                layout === 'vertical'
                                    ? category === 'default'
                                        ? '16px'
                                        : size === 'medium'
                                            ? '32px'
                                            : '24px'
                                    : 0,
                            marginTop:
                                layout == 'horizontal'
                                    ? size === 'medium'
                                        ? category === 'default'
                                            ? '16px'
                                            : '28px'
                                        : category === 'default'
                                            ? '14px'
                                            : '20px'
                                    : 0
                        }}
                    >
                        {titleSize >= 30 ? (
                            <m-tips content={slots.title ? slots.title?.()[0].children : title} showArrow={false} placement={'top-start'} theme="darkTransparent">
                                {renderTitle()}
                            </m-tips>
                        ) :
                            renderTitle()
                        }
                        <div class="m-step-description">{slots.description ? slots.description?.() : description}</div>
                    </div>
                </div>
            )
        }
    }
})

export default Step
