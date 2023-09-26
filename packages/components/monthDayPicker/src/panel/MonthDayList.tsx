import dayjs from 'dayjs'
import { defineComponent, h, ref, Fragment, inject, watch } from 'vue'
import Scorllbar from '../../../scrollbar'
import { MonthDayContext, MonthDayList, MonthDayListChildren } from '../MonthDayPickerType'
export default defineComponent({
	setup() {
		const MonthDay: MonthDayContext = inject('MonthDay')!
		const timeOptions = ref<MonthDayList[]>([])
		const monthValue = ref('')
		const dayValue = ref('')
		const dayList = ref<MonthDayListChildren[]>([])
		const refDay = ref()
		const refMonth = ref()
		const initData = () => {
			if (MonthDay.modelValue) {
				if (!MonthDay.isRange) {
					const month = dayjs(MonthDay.modelValue as string).format('MM')
					dayList.value = timeOptions.value.find(item => item.id * 1 === month * 1)?.children
				}

			} else {
				dayList.value = timeOptions.value[0].children
			}
			// monthValue.value = timeOptions.value[0].id
		}
		const getOptions = () => {
			for (let i = 0; i < 12; i++) {
				const id = `${i + 1}`
				const name = `${i + 1}`
				const month: MonthDayList = { id, name: name.padStart(2, '0'), children: [] }
				const children: MonthDayListChildren[] = []
				for (let j = 0; j < 31; j++) {
					const cid = `${j + 1}`
					const cname = `${j + 1}`
					const day = {
						parentId: id,
						id: cid,
						name: cname.padStart(2, '0')
					}
					if (j < 29) {
						children.push(day)
					}
					if (j === 29) {
						if (i !== 1) {
							children.push(day)
						}
					}
					if (j === 30) {
						if ([1, 3, 5, 7, 8, 10, 12].includes(i + 1)) {
							children.push(day)
						}
					}
				}

				month.children = children
				timeOptions.value.push(month)
			}
			initData()
		}
		getOptions()
		const clickMonth = (month: MonthDayList, i: number) => {
			monthValue.value = month.id
			dayValue.value = ''
			dayList.value = month.children
			refDay.value.scrollTo(0, 0)
			refMonth.value.scrollTo(0, getScrollTop(i))
		}
		const clickDay = (day: MonthDayListChildren, i: number) => {
			dayValue.value = day.id
			refDay.value.scrollTo(0, getScrollTop(i))
		}
		const getScrollTop = (i: number) => (i > 3 ? (i - 3) * 34 : 0)
		const left = () => {
			return (
				<div class="m-month-day__list-left">
					<div class="month-title">{MonthDay.monthTitle}</div>
					<Scorllbar ref={refMonth} height="calc(100% - 33px)" thumbColor="rgba(196,201,207,0.5)">
						<div class="m-month-day__list-month">
							{timeOptions.value.map((item, i) => {
								return (
									<div
										class={{ 'month-item': true, 'is-active': monthValue.value === item.id }}
										onClick={() => clickMonth(item, i)}
									>
										{item.name}
									</div>
								)
							})}
						</div>
					</Scorllbar>
				</div>
			)
		}
		const right = () => {
			return (
				<div class="m-month-day__list-right">
					<div class="day-title">{MonthDay.dayTitle}</div>
					<Scorllbar ref={refDay} height="calc(100% - 33px)" thumbColor="rgba(196,201,207,0.5)">
						<div class="m-month-day__list-day">
							{dayList.value.map((item, i) => {
								return (
									<div
										class={{ 'day-item': true, 'is-active': dayValue.value === item.id }}
										onClick={() => clickDay(item, i)}
									>
										{item.name}
									</div>
								)
							})}
						</div>
					</Scorllbar>
				</div>
			)
		}
		watch(
			() => [monthValue.value, dayValue.value],
			() => {
				if (dayValue.value && monthValue.value) {
					MonthDay.changeValue(dayjs(monthValue.value + '.' + dayValue.value).format(MonthDay.valueFormat))
				}
			}
		)
		return () => (
			<div class="m-month-day__list">
				{left()}
				{right()}
			</div>
		)
	}
})
