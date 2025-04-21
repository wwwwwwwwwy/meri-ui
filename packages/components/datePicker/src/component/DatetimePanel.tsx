// @ts-nocheck
/*
 * @Description: 日、时间点组件
 */
import {defineComponent, h, PropType, computed, ref, watch} from 'vue';
import DateTypePanel from "./DateTypePanel";
import MButton from '../../../button';
import TimePickerPanel from '../../../timepicker/src/TimePickerPanel'
import dayjs from "./compatibleDayjs";
import {helpGetTimeFormat} from './dateTool';

const DatetimePanel = defineComponent({
    name: "DatetimePanel",
    emits: ['change', 'cancle', 'datetimeSelected'],
    components: {
        DateTypePanel,
        MButton,
        TimePickerPanel,
    },
    setup(props, {slots, attrs, emit}) {
        // 当前选中的时间点
        let timeResult = ref('');
        // 当前选中的日期
        let dateResult = ref('');
        // 时间控件选择范围
        let scopeData = computed(() => {
            let startArr = attrs.scopeStart.split(' ');
            let endArr = attrs.scopeEnd.split(' ');
            // 日期开始时间
            let dateStart = startArr.length ? startArr[0] : '';
            // 日期结束时间
            let dateEnd = endArr.length ? endArr[0] : '';
            // 时间点开始时间
            let timeStart = startArr.length > 1 ? startArr[1] : '';
            // 时间点结束时间
            let timeEnd = endArr.length > 1 ? endArr[1] : '';
            let scopeTime = '';

            // 日期看板已选择
            if (dateResult.value) {
                dateStart === dateResult.value && (scopeTime = `${timeStart}-23:59:59`);
                dateEnd === dateResult.value && (scopeTime = `00:00:00-${timeEnd}`);
            }

            return {
                scopeDateStart: dateStart,
                scopeDateEnd: dateEnd,
                timeStart: timeStart,
                timeEnd: timeEnd,
                scopeTime
            }
        })

        // 事件 - 时间点变更
        const handleTimeChange = (value: string) => {
            timeResult.value = value;

            dateResult.value && emit('datetimeSelected', `${dateResult.value} ${timeResult.value}`)
        }

        // 设置默认选中项
        if (attrs.modelValue) {
            let modelValue = attrs.modelValue || '';
            const {formatResult, completion} = helpGetTimeFormat(attrs.timePicker.format);
            modelValue = `${modelValue}${completion}`
            if (dayjs(modelValue).isValid()) {
                dateResult.value = dayjs(modelValue).format('YYYY.MM.DD');
                timeResult.value = dayjs(modelValue).format(formatResult);
            }
        }

        // 事件 - 日期变更
        const handleDateChange = (value: string) => {
            const {completion} = helpGetTimeFormat(attrs.timePicker.format);
            const {scopeDateStart, timeStart} = scopeData.value
            if (value && scopeDateStart) {
                if (scopeDateStart === value && timeStart) {
                    timeResult.value = scopeData.value.timeStart
                } else {
                    // timeResult.value = completion ? `00${completion}` : '00:00:00'
                }
            }
            // console.log(timePickerProps, `00${completion}`)
            dateResult.value = value;
            emit('datetimeSelected', `${dateResult.value} ${timeResult.value}`)

            // 以下为临时解决方案，直接修改了计算属性中的值，后面需优化
            // if(scopeData.value.scopeDateStart===value){
            //     scopeData.value.scopeTime = `${scopeData.value.timeStart}-23:59:59`
            // }else if(scopeData.value.scopeDateEnd===value){
            //     scopeData.value.scopeTime = `00:00:00-${scopeData.value.timeEnd}`
            // }else{
            //     scopeData.value.scopeTime = `00:00:00-23:59:59`
            // }
            // timePickerProps.scopeTime = scopeData.value.scopeTime
            // timeResult.value = scopeData.value.timeStart || '00:00:00'
        }
        // 事件 - 确定
        const handleConfim = (event: Event) => {
            if (!(timeResult.value && dateResult.value)) return;
            emit('change', `${dateResult.value} ${timeResult.value}`, event);
        }
        // 事件 - 取消
        const handleCancle = () => {
            emit('cancle');
        }
        // timePicker组件属性
        let timePickerProps = computed(() => Object.assign(attrs.timePicker, {
            modelValue: timeResult.value,
            scopeTime: scopeData.value.scopeTime,
        }))
        const renderUI = () => {
            return (
                <div
                    class={[
                        'm-date-time-panel',
                    ]}
                >
                    <div class="m-date-time-panel__content">
                        <DateTypePanel
                            {...attrs}
                            scopeStart={scopeData.value.scopeDateStart}
                            scopeEnd={scopeData.value.scopeDateEnd}
                            v-model={dateResult.value}
                            onChange={handleDateChange}
                        />
                        <div class="time-picker">
                            <div class="time-picker__banner">选择时间</div>
                            <TimePickerPanel
                                {...timePickerProps.value}
                                modelValue={timeResult.value}
                                scopeTime={scopeData.value.scopeTime}
                                onChange={handleTimeChange}
                            />
                        </div>
                    </div>
                    <div class="m-date-time-panel__btn">
                        <MButton
                            size="small"
                            class="m-date-time-panel__btn_cancel"
                            onClick={handleCancle}
                        >{attrs.cancelBtnText}</MButton>
                        {
                            !dateResult.value.length ? <m-tips
                                content={attrs.disabledTips}
                                theme="darkTransparent"
                                placement="top-center"
                            >
                                <MButton
                                    disabled
                                    type="primary"
                                    size="small"
                                >{attrs.confirmBtnText}</MButton>
                            </m-tips> : <MButton
                                type="primary"
                                size="small"
                                onClick={(event: Event) => {
                                    handleConfim(event)
                                }}
                            >确定</MButton>
                        }
                    </div>
                </div>
            )
        }
        return {
            renderUI,
        }
    },
    render() {
        return this.renderUI();
    }
})
export default DatetimePanel;