/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-20 16:37:26
 * @Description: 
 */
import { defineComponent, h } from 'vue';
const Button = defineComponent({
    setup() {
        return () => (
            <span class={['btn']}>
                999
            </span>
        )
    }
})

export default Button;