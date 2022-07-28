String.prototype.pxWidth = function (font) {
    // re-use canvas object for better performance
    var canvas = String.prototype.pxWidth.canvas || (String.prototype.pxWidth.canvas = document.createElement("canvas")),
        context = canvas.getContext("2d");

    font && (context.font = font);
    var metrics = context.measureText(this);

    return metrics.width;
}

/**
 * 计算相关文字的宽度
 * @param {*} text 需要计算的文字长度
 * @param {*} fontSize 字号
 * @param {*} fontWeight 字体加粗
 * @param {*} fontFamily 字体
 * @returns 
 */
const GetTextWidth = (text, fontSize = 12, fontWeight = 'normal', fontFamily = "Robot") => {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    context.font = `${fontWeight} ${fontSize}px ${fontFamily}`;
    const metrics = context.measureText(text);
    return metrics.width;
}