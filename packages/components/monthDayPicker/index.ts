import { withInstall, SFCWithInstall } from '../utils/with-intall'
import MonthDayPicker from './src/MonthDayPicker'
export const MMonthDayPicker: SFCWithInstall<typeof MonthDayPicker> = withInstall(MonthDayPicker)
export default MMonthDayPicker;

export * from './src/MonthDayPickerType'