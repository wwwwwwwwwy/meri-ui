/*
 * @Author: yaoyujian
 * @Date: 2021-08-15 23:56:12
 * @LastEditors: yaoyujian
 * @LastEditTime: 2021-10-19 14:40:20
 * @Description: 横幅组件
 */
import { defineComponent, h, Fragment, ref, reactive, toRefs, watch, Teleport, PropType, CSSProperties, computed, } from 'vue';
import Button from "../../button/src/Button";
import axios from 'axios';
import { IconMeriActionAdd, IconMeriActionMinus, IconFrame48097332, IconMeriComponentCancel, IconMeriComponentChevronLeft, IconMeriComponentChevronRight } from 'meri-icon'
import imageUploadProps, { FileType, FileMessage } from "./ImageUploadProps"
import color from "../../utils/color";
import { useDraggable } from '@vueuse/core';
import { round } from 'lodash';

const Preview = defineComponent({
    name: "Preview",
    props: {
        // 上传数量限制
        index: {
            type: Number as PropType<number>,
            default: 0
        },
        // 上传数量限制
        files: {
            type: Array as PropType<FileType[]>,
            default: []
        },
    },
    setup(props, { slots, emit, expose }) {

        let {
            index,
            files,
        } = toRefs(props);

        let image = ref<HTMLElement>();
        let img = ref<HTMLImageElement>();

        // 用户保存图片的真实大小
        let imgWidth = ref(0);
        let imgHeight = ref(0);
        // 放大缩小的比例
        let scale = ref(1);
        // 图片的宽高样式用于被放大缩小
        const scaleStyle = reactive<CSSProperties>({
        })

        // 拖动定位
        const { x, y } = useDraggable(image, {
            initialValue: { x: 40, y: 40 },
        })

        const style = computed<CSSProperties>(() => {
            return {
                transform: `translate(${x.value}px, ${y.value}px)`
            }
        })

        const setScaleStyle = () => {

            if (imgWidth.value === 0) {
                return
            } else if (img.value && img.value.width && img.value.height) {

                // 保存新的宽高
                const newWidth = imgWidth.value * scale.value;
                const newHeight = imgHeight.value * scale.value;
                // 计算位移的距离
                const moveX = (newWidth - img.value.width) / 2;
                const moveY = (newHeight - img.value.height) / 2;
                // 改变当前的体积
                scaleStyle.width = `${imgWidth.value * scale.value}px`;
                scaleStyle.height = `${imgHeight.value * scale.value}px`;


                // console.log(x.value);
                // console.log(y.value);
            }
        }


        // 恢复比例
        const scaleInit = () => {
            scale.value = 1;
            setScaleStyle();
        }

        // 放大
        const scaleAdd = () => {
            if (scale.value < 2) {
                scale.value += 0.2;
                scale.value = round(scale.value, 1);
            }
            setScaleStyle();
        }

        // 缩小
        const scaleSubtract = () => {
            if (scale.value > 0) {
                scale.value -= 0.2;
                scale.value = round(scale.value, 1);
            }
            setScaleStyle();
        }

        const onLoad = () => {
            if (img.value) {
                imgWidth.value = img.value.width;
                imgHeight.value = img.value.height;

                setScaleStyle();
                console.log(img.value.width)
                console.log(img.value.height)
            }
        }

        return () => {

            return (
                <Teleport to="body">
                    <div class="m-image-preview">
                        {/* 预览的图片 */}
                        <div class="m-image-preview-image" style={[style.value, scaleStyle]} ref={image} >
                            <div class="m-image-preview-image-mask" style={scaleStyle}></div>
                            <img ref={img} onLoad={onLoad} style={scaleStyle} src="https://gapmdev.persagy.com/api//upload/fms/1662794931423业务认识.png" alt="" />
                        </div>

                        {/* 左右切换按钮 */}
                        <div class="m-image-preview-btn m-image-preview-btn-left">
                            <IconMeriComponentChevronLeft></IconMeriComponentChevronLeft>
                        </div>
                        <div class="m-image-preview-btn m-image-preview-btn-right">
                            <IconMeriComponentChevronRight></IconMeriComponentChevronRight>
                        </div>

                        {/* 放大缩小 */}
                        <div class="m-image-preview-control">
                            <div class="m-image-preview-control-item" onClick={scaleInit}>
                                <IconFrame48097332 color={color.gray[900]}></IconFrame48097332>
                            </div>
                            <div class="m-image-preview-control-line"></div>
                            <div class="m-image-preview-control-item" onClick={scaleAdd}>
                                <IconMeriActionAdd color={color.gray[900]}></IconMeriActionAdd>
                            </div>
                            <div class="m-image-preview-control-line"></div>
                            <div class="m-image-preview-control-item" onClick={scaleSubtract}>
                                <IconMeriActionMinus color={color.gray[900]}></IconMeriActionMinus>
                            </div>
                        </div>
                    </div>
                </Teleport >
            )
        }
    }
})
export default Preview;