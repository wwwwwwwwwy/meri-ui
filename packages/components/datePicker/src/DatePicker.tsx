/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {DatePickerProps, typeList} from "./DatePickerProps";
import {IconMeriActionLock} from "meri-icon";
import DateTypePanel from "./component/DateTypePanel";
import YearTypePanel from "./component/YearTypePanel";
import MonthTypePanel from "./component/MonthTypePanel";
import DaterangePanel from "./component/DaterangePanel";

const DatePicker = defineComponent({
    name: "DatePicker",
    props: DatePickerProps,
    emits: ['change', 'update:modelValue'],
    components: {
        IconMeriActionLock,
        DateTypePanel,
        YearTypePanel,
        MonthTypePanel,
        DaterangePanel,
    },
    setup(props, {slots, attrs, emit}) {
        // 输入框中的选中值
        let inputValue = ref('');
        /*计算属性 - start*/
        // 是否包含选择"日"，用于header样式区分
        const isHasDateType = computed(() => {
            // ts:标明数组类型
            const list: string[] = [typeList.DATE, typeList.DATERANGE, typeList.DATETIMERANGE];
            return list.includes(props.type);
        })
        /*计算属性 - end*/

        /*事件 - 选中*/
        const handleChange = (value: string, event: Event) => {
            inputValue.value = value;
            emit('change', value, event);
            emit('update:modelValue', value);
        }

        const renderUI = () => {
            // UI - 选中结果
            const resultUI = (<div
                class='m-date-picker__result'
                style={{width: `${props.width}px`}}
            >
                <IconMeriActionLock color='#1B2129'/>
                <span class='m-date-picker__result_text'>{inputValue.value}</span>
            </div>)

            return (
                <div
                    class={[
                        'm-date-picker',
                    ]}
                >
                    {resultUI}
                    {/*<DateTypePanel*/}
                    {/*    onChange={handleChange}*/}
                    {/*/>*/}
                    {/*<YearTypePanel*/}
                    {/*    onChange={handleChange}*/}
                    {/*/>*/}
                    {/*<MonthTypePanel*/}
                    {/*    onChange={handleChange}*/}
                    {/*/>*/}
                    <DaterangePanel/>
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
export default DatePicker;