import {PropType} from "vue";

export default {
    // item个数
    itemNum: {
        type: Number as PropType<number>,
        default(){
            return 6
        },
    },
};
