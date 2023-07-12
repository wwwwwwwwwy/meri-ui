/*
 * @Author: qiaoyingchun yilia_qiaoyingchun@163.com
 * @Date: 2022-12-28 14:26:51
 * @LastEditors: qiaoyingchun yilia_qiaoyingchun@163.com
 * @LastEditTime: 2023-07-10 15:53:43
 * @FilePath: \meri-ui\packages\components\illustration\src\svg\NoDataIcon.tsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import {defineComponent, PropType, h} from "vue";
export default defineComponent({
    name: "NoDataIcon",
    setup(props) {
        return () => {
            let svgDom =
            <svg width="90" height="76" viewBox="0 0 90 76" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g clip-path="url(#clip0_12320_58179)">
                <path d="M18.0693 19.2002C18.0693 16.9911 19.8602 15.2002 22.0693 15.2002H71.1501C73.3592 15.2002 75.1501 16.9911 75.1501 19.2002V75.4156H18.0693V19.2002Z" fill="white" stroke="#1F2429" stroke-width="0.8"/>
                <path d="M24.542 55.9384C24.542 55.0717 25.2446 54.3691 26.1112 54.3691H30.0343C30.901 54.3691 31.6035 55.0717 31.6035 55.9384V75.4153H24.542V55.9384Z" fill="#EFF0F1"/>
                <path d="M61.6152 55.9384C61.6152 55.0717 62.3178 54.3691 63.1845 54.3691H67.1075C67.9742 54.3691 68.6768 55.0717 68.6768 55.9384V75.4153H61.6152V55.9384Z" fill="#EFF0F1"/>
                <path d="M36.9004 41.9076C36.9004 41.0409 37.603 40.3384 38.4696 40.3384H42.3927C43.2594 40.3384 43.9619 41.0409 43.9619 41.9076V75.4153H36.9004V41.9076Z" fill="#EFF0F1"/>
                <path d="M49.2578 49.5077C49.2578 48.641 49.9604 47.9385 50.827 47.9385H54.7501C55.6168 47.9385 56.3194 48.641 56.3194 49.5077V75.4154H49.2578V49.5077Z" fill="#EFF0F1"/>
                <path d="M-0.334961 75.415L7.07199 75.415M89.665 75.415L11.9107 75.415" stroke="#1F2429" stroke-width="0.8" stroke-linecap="round"/>
                <path d="M12.7734 22.2157C12.7734 20.2785 14.3439 18.708 16.2811 18.708H67.5234C69.4607 18.708 71.0311 20.2785 71.0311 22.2157C71.0311 24.1529 69.4607 25.7234 67.5234 25.7234H16.2811C14.3439 25.7234 12.7734 24.1529 12.7734 22.2157Z" fill="#1F2429"/>
                <ellipse cx="16.8918" cy="22.2151" rx="1.17692" ry="1.16923" fill="white"/>
                <ellipse cx="20.423" cy="22.2156" rx="1.17692" ry="1.16923" fill="white"/>
                <ellipse cx="23.9543" cy="22.2151" rx="1.17692" ry="1.16923" fill="white"/>
                <ellipse cx="23.2157" cy="38.5847" rx="2.94231" ry="2.92308" fill="#F55047"/>
                <ellipse cx="46.2167" cy="56.8655" rx="2.94231" ry="2.92308" fill="#F55047"/>
                <ellipse cx="66.663" cy="38.5847" rx="2.94231" ry="2.92308" fill="#1F2429"/>
                <ellipse cx="2.76946" cy="56.8655" rx="2.94231" ry="2.92308" fill="#1F2429"/>
                <path d="M3.40527 56.7355L18.6749 41.5657C21.4066 38.8518 25.809 38.8268 28.5714 41.5095L41.3656 53.9345C44.128 56.6172 48.5304 56.5922 51.2621 53.8783L66.7873 38.4546" stroke="#1F2429" stroke-width="0.8" stroke-dasharray="1.26 1.26"/>
                <ellipse cx="71.3251" cy="44.1386" rx="15.0058" ry="14.9077" fill="#246FE5"/>
                <path d="M88.8241 41.8518C88.5129 36.0913 84.9686 31.1861 79.9614 28.8597C79.1602 28.4875 78.2589 28.8952 77.9419 29.6637L73.1386 41.3073C72.7218 42.3174 73.4645 43.4271 74.5572 43.4271H87.3117C88.1485 43.4271 88.872 42.7401 88.8241 41.8518Z" fill="#1F2429" stroke="white" stroke-width="1.5"/>
                </g>
                <defs>
                <clipPath id="clip0_12320_58179">
                <rect width="90" height="76" fill="white"/>
                </clipPath>
                </defs>
            </svg>
            return (
                <span style={{display:'inline-block'}}>
                    {svgDom}
                </span>
                

            )
        }
    }
});
