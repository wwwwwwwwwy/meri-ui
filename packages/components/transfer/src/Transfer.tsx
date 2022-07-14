import { defineComponent, h, ref, PropType, computed, reactive } from 'vue';
import TransferProps from "./TransferProps"

const Transfer = defineComponent({
    name: "Transfer",
    props: TransferProps,
    emits: ['click'],
    setup(props, { slots, attrs, emit }) {
        console.log(props)
        const classNames = ['m-transfer']
        const inputValue = ref('')

        const componentAttrs = {
            class: classNames
        }

        const data = reactive({selectedData: []})
        for (let i = 0; i < 30; i++) {
            data.selectedData.push({ id: 1, name: '测试', checked: 'checked' })
        }
        console.log(data.selectedData)
        /**
         * 移除选中项
         * @param i 索引
         * @param id id
         */
        const removeItem = (i: number, id: number | string) => {
            data.selectedData.splice(i, 1);
            // treeData = removeChecked(id, this.treeData);
            // // 取消搜索的数据被选中
            // const sd = searchData;
            // if (sd && sd.length) {
            //     if (this.flat === 'mt') {
            //         searchData = this.removeSearchDataChecked(id, 'lId', sd);
            //     } else {
            //         searchData = this.removeSearchDataChecked(id, 'id', sd);
            //     }
            // }
        }

        const handleEmpty = () => {
            data.selectedData.splice(0)
        }
 
        return () => {
            // <m-checkbox v-model={item.checked} disabled={item.disabled}></m-checkbox>
            const transferSelectedList = data.selectedData.map((item, index) => {
                const { name, id } = item;
                return <li class={'m-transfer-selected-item'}>
                    <span>{name}</span>
                    <span class={'m-transfer-selected-item-clear'} onClick={removeItem.bind(this, index, id)}>删除</span>
                </li>
            })

            // 左侧选择
            const transferLeft = <div class={['m-transfer-main-child', 'm-transfer-left']}>
                <section class={'m-transfer-left-input'}>
                    <m-input placeholder={props.placeholder} v-model={inputValue.value}></m-input>
                </section>
                <section>

                </section>
            </div>

            // 右侧头部区域
            const transferRightHead = <section class={['m-transfer-right-header', 'g-disabled-bg']}>
                <article class={'m-transfer-right-header-text'}>
                    已选
                    <span class={'m-transfer-right-header-text-number'}>{data.selectedData.length}</span>
                </article>
                <article class={['m-transfer-right-clear','disabled', 'm-transfer-right-clear-active']} onClick={handleEmpty.bind(this)}>清空</article>
            </section>

            // 右侧选中内容
            const transferSelectedListBody = <div class={'m-transfer-selected-body'}>
                <ul class={'m-transfer-selected-list'}>
                    {transferSelectedList}
                </ul>
            </div>

            // 右侧展示
            const transferRight = <div class={['m-transfer-main-child', 'm-transfer-right']}>
                {transferRightHead}
                {transferSelectedListBody}
            </div>

            return (
                <div class={'m-transfer'}>
                    <div class={'m-transfer-main'}>
                        {transferLeft}
                        {transferRight}
                    </div>
                </div>
            )
        }
    }
})
export default Transfer;