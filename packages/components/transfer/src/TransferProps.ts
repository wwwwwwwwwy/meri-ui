import { PropType } from 'vue';
import { Disabled } from '../../utils/types';

type Item = {
    id: string | number;
    name: string;
    checked: boolean | string,
    disabled?: boolean;
}

export default {
    disabled: {
        type: Boolean as PropType<Disabled>,
        default: false
    },
    data: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    modelValue: {
        type: Array as PropType<Item[]>,
        default: () => []
    }
}