/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import DateTypePanel from "./DateTypePanel";
import MButton from '../../../button';

const DaterangePanel = defineComponent({
    name: "DaterangePanel",
    props: [],
    emits: ['change'],
    components: {
        DateTypePanel,
        MButton,
    },
    setup(props, {slots, attrs, emit}) {
        // 选中类型：1. 全部在开始面板；2. 全部在结束面板；3. 一个在开始面板、一个在结束面板
        let firstPanel = ref({startTime: '', endTime: ''});
        let secondPanel = ref({startTime: '', endTime: ''});
        // 鼠标hover的最后一个时间点
        let hoverLastValue = ref('');

        /*计算属性 - start*/
        // 最终的选中结果
        const selectResult = computed(() => {
            const fStart = firstPanel.value.startTime;
            const fEnd = firstPanel.value.endTime;
            const sStart = secondPanel.value.startTime;
            const sEnd = secondPanel.value.endTime;
            const resultList = [fStart, fEnd, sStart, sEnd].filter(o => o.length);
            const startTime = resultList.length ? resultList[0] : '';
            const endTime = resultList.length > 1 ? resultList[1] : '';
            return {
                startTime,
                endTime,
                // 开始、结束时间都已被选中时， "allFirst"：选中项都在第一个面板；'allSecond'：选中项都在第二个面板
                type: (startTime && endTime) ? (fStart && fEnd ? 'allFirst' : (sStart && sEnd ? 'allSecond' : '')) : '',
            }
        })
        /*计算属性 - end*/

        // 开始时间、结束时间选中数量
        const helpGetSelectCount = (count: number) => {
            const resultList = [firstPanel.value.startTime, firstPanel.value.endTime, secondPanel.value.startTime, secondPanel.value.endTime];
            return resultList.filter(o => o && o.length).length === count;
        }

        // 事件 - 第一个面板选中
        const handleFirstPanelChange = (value: object, selectValue: string) => {
            console.log("第一个面板选中：", value)
            if (helpGetSelectCount(2)) {
                // 清空第二个面板选中项
                secondPanel.value = {startTime: '', endTime: ''};
                firstPanel.value = {startTime: selectValue, endTime: ''};
            } else {
                firstPanel.value = value;
            }
        }
        // 事件 - 第二个面板选中
        const handleSecondPanelChange = (value: object, selectValue: string) => {
            if (helpGetSelectCount(2)) {
                firstPanel.value = {startTime: '', endTime: ''};
                secondPanel.value = {startTime: selectValue, endTime: ''};
            } else {
                secondPanel.value = value;
            }
        }

        // 事件 - 时间mouseenter
        const handleMouseenter = (value: string) => {
            console.log("hover：", value);
            hoverLastValue.value = value;
        }

        // 事件 - 确定
        const handleConfim = () => {

        }
        const renderUI = () => {
            return (
                <div
                    class={[
                        'm-date-range-panel',
                    ]}
                >
                    <div class='m-date-range-panel__content'>
                        <DateTypePanel
                            key='1'
                            rangeType="start"
                            isRange={true}
                            selectTime={firstPanel.value}
                            selectResult={selectResult.value}
                            hoverLastValue={hoverLastValue.value}
                            onChange={handleFirstPanelChange}
                            onHandleMouseenter={handleMouseenter}
                        />
                        <DateTypePanel
                            key='2'
                            rangeType="end"
                            isRange={true}
                            selectTime={secondPanel.value}
                            selectResult={selectResult.value}
                            hoverLastValue={hoverLastValue.value}
                            onChange={handleSecondPanelChange}
                            onHandleMouseenter={handleMouseenter}
                        />
                    </div>
                    <div class='m-date-range-panel__btn'>
                        <MButton>取消</MButton>
                        <MButton
                            type="primary"
                            onClick={handleConfim}
                        >确定</MButton>
                    </div>
                </div>
            )
        }
        return {
            renderUI,
            selectResult
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DaterangePanel;