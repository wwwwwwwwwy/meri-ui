/**
 * @date: 2023/4/23
 * @author: 邓红军
 * @fileName: listSkeleton
 * @Description:
 */

import {defineComponent, h} from 'vue'
import listSkeletonProps from './listSkeletonProps'

export default defineComponent({
    name: 'ListSkeleton',
    props: listSkeletonProps,
    components: {},
    setup (props) {

        //渲染列表骨架
        const renderItem = () => {
            let html = ``;

            for (let i = 0; i < props.itemNum; i++) {
                html += `<li class="m-list-skeleton-item"></li>`
            }
            return html
        }

        return () => {
            return (
                <ul class="m-list-skeleton" innerHTML={renderItem()}></ul>
            )
        }
    }
})
