/*
 * @Description: 日选择
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import dayjs from 'dayjs';

const DateTypePanel = defineComponent({
    name: "DateTypePanel",
    props: [],
    emits: [],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight
    },
    setup(props, {slots, attrs, emit}) {
        // 当前年
        const currentYear = new Date().getFullYear();
        // 当前月
        const currentMonth = new Date().getMonth();
        // 当前日
        const currentDate = new Date().getDay();
        // 看板选中年份 - 默认选中当前年
        let selectedYear = ref(currentYear);
        // 看板选中月份 - 默认选中当前月
        let selectedMonth = ref(currentMonth);
        // 周列表
        const weeks = ['日', '一', '二', '三', '四', '五', '六'];

        /*计算属性 - start*/
        // 某一月的日列表
        let rows = computed(() => {
            dayjs(`${currentYear}.${currentMonth}`);
            return [];
        });

        /*计算属性 - end*/

        const renderUI = () => {
            // UI - 下版内容
            const contentUI = (
                <div class='m-date-panel__content'>
                    <div class={['m-date-panel__content_header date']}>
                        {/*切换年*/}
                        <div class='year'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                            <span class='year__text'>{selectedYear.value}年</span>
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                        </div>
                        {/*切换月*/}
                        <div class='month'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                            <span class='month__text'>{selectedMonth.value}月</span>
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                            />
                        </div>
                    </div>
                    <div class='m-date-panel__content_body'>
                        <table>
                            <tr>
                                {weeks.map(o => (<th>{o}</th>))}
                            </tr>
                        </table>
                    </div>
                    <div class='m-date-picker__content_footer'></div>
                </div>
            )
            return (
                <div
                    class={[
                        'm-date-panel',
                    ]}
                >
                    {contentUI}
                </div>
            )
        }
        return {
            renderUI,
            selectedYear,
            selectedMonth,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DateTypePanel;