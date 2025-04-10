<template>
    <div>
        <m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'">
            <template #content>
                <div>测试自适应高度</div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="show = false">close</m-button>
                <m-button type="primary">primary</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows" :title="'我是一个小弹窗'" height="200">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="shows = false">取消</m-button>
                <m-button type="primary" @click.stop="shows = false">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows2" :title="'我是一个小弹窗'" :height="'60%'">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="shows2 = false">取消</m-button>
                <m-button type="primary" @click.stop="shows2 = false">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows1" :title="'我是一个小弹窗'" :maxHeight="400"
            :scrollbarAttrs="{ onScroll: onScroll }">
            <template #content>
                <div>
                    <m-table :columns="list" :dataSource="data" :setting="true" :checkbox="true">
                        <template #2="{ id }">
                            <m-popover content="我是提示文字" trigger="click">
                                <m-button type="primary" size="small">按钮{{ id }}</m-button>
                            </m-popover>
                        </template>
                    </m-table>
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="shows1 = false">取消</m-button>
                <m-button type="primary" @click.stop="shows1 = false">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="showScroll" :title="'我是一个小弹窗'" topY="20%">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="showScroll = false">取消</m-button>
                <m-button type="primary" @click.stop="showScroll = false">确定</m-button>
            </template>
        </m-modal>
        <div class="content">
            <m-button type="primary" @click="show = true">默认的弹窗</m-button>
            <m-button type="primary" @click="shows = true">设置了固定高度</m-button>
            <m-button type="primary" @click="shows2 = true">设置了百分比高度</m-button>
            <m-button type="primary" @click="shows1 = true">设置了最大高度</m-button>
            <m-button type="primary" @click="showScroll = true">设置距离顶部距离</m-button>
        </div>
    </div>
</template>

<script lang="ts">
import _ from 'lodash'
import { defineComponent, ref } from 'vue'
export default defineComponent({
    setup() {
        const show = ref(false)
        const shows = ref(false)
        const shows2 = ref(false)
        const shows1 = ref(false)
        const showScroll = ref(false)
        const data = ref(
            _.range(20).map(index => {
                return {
                    id: `id-${index}`,
                    '0': index,
                    '1': 100 - index,
                    '2': `占位文字-${index}`,
                    '3': `占位文字-${index}`,
                    '4': `占位文字-${index}`,
                }
            })
        )
        const list = ref(
            _.range(4).map(index => ({
                dataIndex: index.toString(),
                title: `占位文字-${index}`,
                sorter: !index,
                weight: 1
            }))
        )
        const onScroll = () => {
            console.log(123)
        }
        return {
            show,
            shows,
            shows1,
            shows2,
            showScroll,
            onScroll,
            data,
            list
        }
    }
})
</script>
<style>
.content {
    display: flex;
    gap: 20px;
}
</style>