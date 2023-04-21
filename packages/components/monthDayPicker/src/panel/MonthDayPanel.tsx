import { defineComponent, h } from 'vue'
import MonthDayList from "./MonthDayList";
export default defineComponent({
	setup() {
		return () => <div class="m-month-day__panel">
      <MonthDayList></MonthDayList>
    </div>
	}
})
