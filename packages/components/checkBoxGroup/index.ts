import { withInstall, SFCWithInstall } from '../utils/with-intall'
import CheckboxGroup from './src/CheckboxGroup'
export const MCheckboxGroup: SFCWithInstall<typeof CheckboxGroup> = withInstall(CheckboxGroup)
export default MCheckboxGroup;

export * from './src/CheckboxGroup'