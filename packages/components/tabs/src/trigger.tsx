import { defineComponent, h, PropType, computed, Fragment, ref } from "vue";
import Popover from '../../popover/src/Popover.tsx'
import { Item } from "../../utils/types";

export default defineComponent({
    name: 'trigger',
    props: {
        data: {
            type: Array as PropType<Item[]>,
            default: () => []
        }
    },
    emits: ['click'],
    setup(props, { slots, attrs, emit, expose }) {


        const isOpen = ref(false);

        const click = (item:Item)=>{
            isOpen.value = !isOpen.value;

            emit('click', item)
        }

        return () => {
            return <div class="m-tabs-trigger">
                <Popover content="我是提示文字" isOpen={isOpen.value} show-arrow={false} trigger="manually" placement="bottom-end">
                    {{
                        default: () => {
                            return <div class="m-tabs-trigger-icon" onClick={()=>{
                                isOpen.value = !isOpen.value
                            }}>
                                <div class="m-tabs-trigger-icon-line"></div>
                                <div class="m-tabs-trigger-icon-line"></div>
                                <div class="m-tabs-trigger-icon-line"></div>
                            </div>
                        },
                        content: () => {
                            return <div class="m-tabs-trigger-list">
                                {props.data.map(item=>{
                                    return <div class="m-tabs-trigger-list-item" onClick={()=>{
                                        click(item)
                                    }}>
                                        {item.name}
                                    </div>
                                })}
                            </div>
                        }
                    }}
                </Popover>
            </div>
        }
    }
})