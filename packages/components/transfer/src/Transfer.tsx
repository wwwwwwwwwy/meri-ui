import { defineComponent, h, ref, PropType, computed } from 'vue';
import itemsVue from '../../dropdown/test/items.vue';
import TransferProps from "./TransferProps"

const Transfer = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        console.log(props)

        props.modelValue[0] = { id: 1, name: '测试', checked: 'checked' }
        const classNames = ['m-transfer']

        const componentAttrs = {
            class: classNames
        }

        return () => {
            // <m-checkbox v-model={item.checked} disabled={item.disabled}></m-checkbox>
            const transferSelectedList = props.modelValue.map((item) => {
                return <li class={'m-transfer-list-item'}>
                    <span>{item.name}</span>

                    <span class={'m-transfer-list-item-clear'}>删除</span>
                </li>
            })

            // 左侧选择
            const transferLeft = <div class={['m-transfer-main-child', 'm-transfer-left']}>
                <section class={'p-transfer-left-input'}>
                    <m-input placeholder="请搜索"></m-input>
                </section>
                <section></section>
            </div>

            const transferRightHead = <section class={'m-transfer-right-header'}>
                <article class={'p-transfer-right-header-text'}>
                    已选
                    <span class={'p-transfer-right-header-text-number'}>{props.modelValue.length}</span>
                </article>
                <article class={['p-transfer-right-clear', 'p-transfer-right-clear-active']}>清空</article>
            </section>

            const transferSelectedListBody = <div class={'m-transfer-list-body'}>
                <ul class={'m-transfer-list-content'}>
                    {transferSelectedList}
                </ul>
            </div>

            // 右侧展示
            const transferRight = <div class={['m-transfer-main-child', 'm-transfer-right']}>
                {transferRightHead}
                {transferSelectedListBody}
            </div>

            // 穿梭框主体
            const transferMain = <div class={'m-transfer-main'}>
                {transferLeft}
                {transferRight}
            </div>

            return (
                <div class={'m-transfer'}>
                    {transferMain}
                </div>
            )
        }
    }
})
export default Transfer;