/*
 * @Description: 年选择
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {IconMeriComponentArrowLeft, IconMeriComponentArrowRight} from "meri-icon";
import MSelect from "../../../select";
import _ from 'lodash';

const YearTypePanel = defineComponent({
    name: "YearTypePanel",
    props: [],
    emits: ['change',],
    components: {
        IconMeriComponentArrowLeft,
        IconMeriComponentArrowRight,
        MSelect
    },
    setup(props, {slots, attrs, emit}) {
        // 当前年
        const currentYear = new Date().getFullYear();
        // 看板选中年份 - 默认选中当前年
        let selectedYear = ref(currentYear);
        // 当前选中结果
        let selectedResult = ref();

        // 设置默认选中项
        const modelValue = parseInt(attrs.modelValue) || 0;
        if (modelValue) {
            selectedYear.value = modelValue;
            selectedResult.value = modelValue;
        }


        /*计算属性 - start*/
        // 年份列表
        let years = computed(() => {
            let list = [];
            for (let i = 1900; i <= 2050; i++) {
                list.push({id: i, name: `${i}年`});
            }
            return list;
        })
        // 行数据，展示10年，如（2020-2029年）
        let rows = computed(() => {
            let startYear = _.floor(selectedYear.value, -1);
            let endYear = startYear + 9;
            let list = [];
            for (let i = startYear; i <= endYear; i++) {
                list.push({
                    id: i,
                    name: `${i}年`
                })
            }
            return _.chunk(list, 3);
        })
        /*计算属性 - end*/

        /*事件 - 开始*/
        // 事件 - 年份切换
        const handleYearChange = (type: string) => {
            let startYear = _.floor(selectedYear.value, -1);
            let endYear = startYear + 9;
            if (type === 'minus' && startYear > 1900) {
                selectedYear.value -= 10;
            }
            if (type === 'add' && endYear < 2049) {
                selectedYear.value += 10;
            }
        }
        // 事件 - 年点击
        const handleYearClick = (value: number) => {
            selectedResult.value = value;
            emit('change', value);
        }

        /*事件 - 结束*/

        const renderUI = () => {
            // 年下拉框插槽内容
            const yearSelectSlot = {
                trigger: (scope: any) => {
                    return (
                        <div class='year__select'>
                            {scope.list.map((o: any) => {
                                return (<span
                                    key={o.id}
                                    class="select-item"
                                >{o.name}</span>)
                            })}
                        </div>
                    )
                }
            }

            // UI - 下版内容
            const contentUI = (
                <div class='m-date-panel__content'>
                    <div class={['m-date-panel__content_header']}>
                        {/*切换年*/}
                        <div class='year'>
                            <IconMeriComponentArrowLeft
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleYearChange('minus')
                                }}
                            />
                            <MSelect
                                menuSize="min"
                                v-slots={yearSelectSlot}
                                v-model={selectedYear.value}
                                options={years.value}
                            />
                            <IconMeriComponentArrowRight
                                color='#8B949E'
                                hoverColor='#246FE5'
                                onClick={() => {
                                    handleYearChange('add')
                                }}
                            />
                        </div>
                    </div>
                    <div class='m-date-panel__content_body'>
                        <table>
                            {
                                rows.value.map(o => {
                                    return (
                                        <tr>
                                            {o.map(tdItem => (<td>
                                                <div
                                                    class={['year-node',
                                                        (tdItem && tdItem.id === currentYear) && 'today',
                                                        (tdItem && tdItem.id === selectedResult.value) && 'current'
                                                    ]}
                                                    onClick={() => {
                                                        handleYearClick(tdItem.id)
                                                    }}
                                                >
                                                    <span>{tdItem.name}</span>
                                                    {tdItem && tdItem.id === currentYear &&
                                                    <span class='year-node__dot'></span>}
                                                </div>
                                            </td>))}
                                        </tr>
                                    )
                                })
                            }
                        </table>
                    </div>
                    <div class='m-date-picker__content_footer'></div>
                </div>
            )
            return (
                <div
                    class={[
                        'm-year-panel',
                    ]}
                >
                    {contentUI}
                </div>
            )
        }
        return {
            renderUI,
            selectedYear,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default YearTypePanel;