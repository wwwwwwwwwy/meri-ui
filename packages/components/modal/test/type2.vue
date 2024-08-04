<template>
    <div>
        <m-modal type="default" v-model:visible="show" :title="'我是一个小弹窗'" @close="close">
            <template #content>
                <div>测试自适应高度</div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="closeModal">close</m-button>
                <m-button type="primary">primary</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows" :title="'我是一个小弹窗'" @close="close" height="200">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="closeModals">取消</m-button>
                <m-button type="primary" @click.stop="closeModals">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows2" :title="'我是一个小弹窗'" @close="close" :height="'60%'">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会高举中国特色社会主义伟大旗帜高举中国特色社会主义伟大旗帜.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="closeModals2">取消</m-button>
                <m-button type="primary" @click.stop="closeModals2">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="shows1" :title="'我是一个小弹窗'" @close="close" :maxHeight="400"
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
                <m-button type="default" @click.stop="closeModals1">取消</m-button>
                <m-button type="primary" @click.stop="closeModals1">确定</m-button>
            </template>
        </m-modal>
        <m-modal type="default" v-model:visible="showScroll" :title="'我是一个小弹窗'" topY="20%" @close="closeScroll">
            <template #content>
                <div>
                    高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.高举中国特色社会主义伟大旗帜，全面贯彻新时代中国特色社会主义思想.
                </div>
            </template>
            <template #footer>
                <m-button type="default" @click.stop="closeScroll">取消</m-button>
                <m-button type="primary" @click.stop="closeScroll">确定</m-button>
            </template>
        </m-modal>
        <m-button type="primary" @click="openModal" style="margin-right: 20px">默认的弹窗</m-button>
        <m-button type="primary" @click="openModals" style="margin-right: 20px">设置了固定高度</m-button>
        <m-button type="primary" @click="openModals2" style="margin-right: 20px">设置了百分比高度</m-button>
        <m-button type="primary" @click="openModals1" style="margin-right: 20px">设置了最大高度</m-button>
        <m-button type="primary" @click="openModalScroll">设置距离顶部距离</m-button>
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
            const closeModal = () => {
                show.value = false
            }
            const closeModals = () => {
                shows.value = false
            }
            const closeModals2 = () => {
                shows2.value = false
            }
            const closeModals1 = () => {
                shows1.value = false
            }
            const closeScroll = () => {
                showScroll.value = false
            }
            const close = () => {
                show.value = false
            }
            const openModal = () => {
                show.value = true
            }
            const openModals = () => {
                shows.value = true
            }
            const openModals2 = () => {
                shows2.value = true
            }
            const openModals1 = () => {
                shows1.value = true
            }
            const openModalScroll = () => {
                showScroll.value = true
            }
            const data = ref(
                _.range(20).map(index => {
                    return {
                        id: `id-${index}`,
                        '0': index,
                        '1': 100 - index,
                        '2': `占位文字-${index}`,
                        '3': `占位文字-${index}`,
                        '4': `占位文字-${index}`,
                        '5': `占位文字`,
                        '6': `占位文字-${index}`,
                        '7': `占位文字`,
                        '8': `占位文字-${index}`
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
                openModals,
                openModals2,
                openModals1,
                closeModals,
                closeModals2,
                closeModals1,
                closeModal,
                close,
                openModal,
                openModalScroll,
                closeScroll,
                onScroll,
                data,
                list
            }
        }
    })
</script>
<style>
    html,
    body,
    #app {
        height: 100%;
        width: 100%;
        margin: 0;
    }

    * {
        box-sizing: border-box;
    }

    .aaa {
        width: 200px;
        text-overflow: ellipsis;
        overflow: hidden;
        white-space: nowrap;
    }

    .left {
        flex: 1;
        overflow: auto;
        margin-right: 20px;
    }

    .left>div {
        height: 200px;
    }

    .left>div:nth-of-type(even) {
        background-color: bisque;
    }

    .right {
        flex: 0 0 230px;
    }
</style>