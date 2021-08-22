/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-22 16:53:10
 * @Description: 
 */
import { defineComponent, h, ref } from 'vue';
const Button = defineComponent({
    setup() {
        const readersNumber = ref(100)
        return {
            readersNumber
        }
    },
    methods: {
        handleClick() {
            this.readersNumber = 200;
        }
    },
    render() {
        const { $slots, readersNumber } = this
        return (
            <span onClick={this.handleClick}>
                {readersNumber}
            </span>
        )
    }
})

export default Button;