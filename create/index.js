/*
 * @Author: wangyongcun
 * @Date: 2021-08-21 10:20:00
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-22 02:51:40
 * @Description: 
 */
const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');
const packPath = path.join(__dirname, '../packages');
const all = fs.readdirSync(packPath);
let commentsDoc = [
    {
        text: '通用组件',
        children: []
    }
];
all.forEach(p => {
    const docPath = path.join(packPath, p, 'index.md');
    if (fs.existsSync(docPath)) {
        const { index, text } = matter.read(docPath).data;
        commentsDoc[index || 0].children.push({
            text,
            link: `/packages/${p}/`
        })
    }
})
module.exports = commentsDoc;