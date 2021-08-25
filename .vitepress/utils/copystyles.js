/*
 * @Author: wangyongcun
 * @Date: 2021-08-25 19:07:17
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-25 20:52:19
 * @Description:  复制样式文件
 */
const path = require('path');
const fs = require('fs');
const toPath = ['lib', 'es'];
const fromPath = path.resolve(__dirname, '../../packages');
const filterReg = /module\.css$/;
toPath.forEach(t => {
    const tPath = path.join(__dirname, '../../', t, '/_styles');
    if (!fs.existsSync(tPath)) fs.mkdirSync(tPath);
    const files = fs.readdirSync(fromPath + '/_styles');
    files.forEach(f => {
        fs.copyFileSync(fromPath + '/_styles/' + f, tPath + '/' + f);
    })
});
const copyFiles = (fromPath) => {
    if (!fs.existsSync(fromPath)) return;
    const files = fs.readdirSync(fromPath);
    files.forEach(i => {
        let filename = path.join(fromPath, i);
        let stat = fs.lstatSync(filename);
        if (stat.isDirectory(filename)) return copyFiles(filename);
        if (!filterReg.test(filename)) return;
        toPath.forEach(t => {
            fs.copyFileSync(filename, filename.replace('packages', t));
        })
    })
};
copyFiles(fromPath);


