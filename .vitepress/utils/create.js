/*
 * @Author: wangyongcun
 * @Date: 2021-08-22 11:42:04
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-22 16:11:45
 * @Description: 
 */
const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');
const packagesPath = path.join(__dirname, '../../packages');
const packagesDocs = fs.readdirSync(packagesPath);
let packagesSidebar = [
    {
        text: '通用组件',
        children: []
    }
];

let components = '';

packagesDocs.forEach(docs => {
    const docPath = path.join(packagesPath, docs, 'index.md');
    if (fs.existsSync(docPath)) {
        const { index, text } = matter.read(docPath).data;
        packagesSidebar[index || 0].children.push({
            text,
            link: `/packages/${docs}/`
        });

        components += `export * from './${docs}'\n`
    }
});

fs.writeFileSync(packagesPath + '/components.ts', components)

exports.packagesSidebar = packagesSidebar;