/*
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-12-28 14:26:51
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-07-10 15:52:34
 * @FilePath: \meri-ui\packages\components\illustration\src\svg\SuccessIcon.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineComponent, PropType, h } from "vue";
export default defineComponent({
    name: "SuccessIcon",
    setup(props) {
        return () => {
            let svgDom =
                <svg width="90" height="76" viewBox="0 0 90 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_12320_58305)">
                        <path d="M73.2751 75.5318V21.3164C73.2751 18.0027 70.5888 15.3164 67.2751 15.3164H61.5059H26.7866H22.1943C18.8806 15.3164 16.1943 18.0027 16.1943 21.3164V75.5318H73.2751Z" fill="white" stroke="#1F2429" stroke-width="0.8" />
                        <path d="M-4.5 75.5317L2.90695 75.5317M85.5 75.5317L7.74566 75.5317" stroke="#1F2429" stroke-width="0.8" stroke-linecap="round" />
                        <path d="M20.9023 23.0154C20.9023 21.2821 22.3075 19.877 24.0408 19.877H66.0177C67.751 19.877 69.1562 21.2821 69.1562 23.0154V36.6154C69.1562 38.3487 67.751 39.7539 66.0177 39.7539H24.0408C22.3075 39.7539 20.9023 38.3487 20.9023 36.6154V23.0154Z" fill="#EFF0F1" />
                        <path d="M27.9639 48.5232C27.9639 46.9088 29.2726 45.6001 30.8869 45.6001H57.9946C59.609 45.6001 60.9177 46.9088 60.9177 48.5232C60.9177 50.1375 59.609 51.4463 57.9946 51.4463H30.8869C29.2726 51.4463 27.9639 50.1375 27.9639 48.5232Z" fill="#1F2429" />
                        <path d="M28.5518 61.3848L60.9171 61.3848" stroke="#1F2429" stroke-width="0.8" stroke-dasharray="1.57 1.57" />
                        <path d="M25.5518 67.8154L57.9171 67.8154" stroke="#1F2429" stroke-width="0.8" stroke-dasharray="1.57 1.57" />
                        <ellipse cx="44.2934" cy="17.9188" rx="14.5648" ry="13.8266" fill="#246FE5" />
                        <path d="M51.1695 11.6924C46.7361 14.4718 43.5205 17.9816 42.0695 19.7402L38.5257 16.9011L36.958 18.1902L43.0757 24.5539C44.1257 21.7968 47.4653 16.4093 51.5413 12.5791L51.1695 11.6924Z" fill="white" />
                        <path d="M56.0038 1.72268L55.064 5.30113C54.9631 5.68507 55.4356 5.95689 55.7206 5.67891L58.4525 3.01417C58.6441 2.82734 58.5953 2.50902 58.3564 2.38726L56.5643 1.47355C56.3402 1.35932 56.0673 1.48061 56.0038 1.72268Z" fill="#F55047" />
                        <path d="M60.7182 5.6407L57.5789 7.37182C57.2195 7.56998 57.3654 8.1157 57.7754 8.10685L61.523 8.02598C61.7929 8.02016 61.9772 7.75044 61.884 7.49772L61.2757 5.84748C61.1928 5.62258 60.9287 5.52463 60.7182 5.6407Z" fill="#F55047" />
                    </g>
                    <defs>
                        <clipPath id="clip0_12320_58305">
                            <rect width="90" height="76" fill="white" />
                        </clipPath>
                    </defs>
                </svg>
            return (
                <span style={{ display: 'inline-block' }}>
                    {svgDom}
                </span>


            )
        }
    }

});
