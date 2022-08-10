/*
 * @Description: 日期选择器
 */
import {defineComponent, h, PropType, computed, ref} from 'vue';
import {DatePickerProps, typeList} from "./DatePickerProps";
import {IconMeriActionLock} from "meri-icon";
import DateTypePanel from "./component/DateTypePanel";

const DatePicker = defineComponent({
    name: "DatePicker",
    props: DatePickerProps,
    emits: [],
    components: {
        IconMeriActionLock,
        DateTypePanel
    },
    setup(props, {slots, attrs, emit}) {
        /*计算属性 - start*/
        // 是否包含选择"日"，用于header样式区分
        const isHasDateType = computed(() => {
            // ts:标明数组类型
            const list: string[] = [typeList.DATE, typeList.DATERANGE, typeList.DATETIMERANGE];
            return list.includes(props.type);
        })
        /*计算属性 - end*/

        const renderUI = () => {
            // UI - 选中结果
            const resultUI = (<div
                class='m-date-picker__result'
                style={{width: `${props.width}px`}}
            >
                <IconMeriActionLock color='#1B2129'/>
                <span></span>
            </div>)

            return (
                <div
                    class={[
                        'm-date-picker',
                    ]}
                >
                    {resultUI}
                    <DateTypePanel/>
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