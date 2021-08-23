/*
 * @Author: wangyongcun
 * @Date: 2021-08-22 11:42:04
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-23 22:33:16
 * @Description: 导出指引文档的Sidebar
 */
const fs = require('fs');
const matter = require('gray-matter');
const path = require('path');

const guidePath = path.join(__dirname, '../../guide');
const guideDocs = fs.readdirSync(guidePath);

// 组件库侧边栏配置
let guideNav = { text: '指引', link: '/guide/', activeMatch: '^/guide/' };

let guideSidebar = [
    {
        text: '介绍',
        children: []
    }, {
        text: '快速上手',
        children: []
    }, {
        text: '指南',
        children: []
    }, {
        text: '版本',
        children: []
    },
];

guideDocs.forEach(docs => {
    const docPath = path.join(guidePath, docs);
    const { slideIndex, slideChildrenIndex, text } = matter.read(docPath).data;
    guideSidebar[slideIndex].children[slideChildrenIndex] = {
        text,
        link: `/guide/${docs.replace(/.md/,'')}`
    };
});

//第一个组件路径为默认
guideNav.link = guideSidebar[0].children[0].link;

exports.guideNav = guideNav;
exports.guideSidebar = guideSidebar;