<template>
  <m-transfer
      searchAsTree
      virtual
      linkage
      :showAllLevels="false"
      :data="transferData.treeData"
      :props="{label:'moduleName'}"
      v-model="transferData.selectedIds"
      @change="handleChange"
  ></m-transfer>
</template>
<script lang="ts">
import {defineComponent, reactive} from 'vue';

export default defineComponent({
  setup() {
    const transferData = reactive({
      treeData: [],
      value: '',
      selectedIds: []
    })

    const findSelected = (list: any) => {
      list.forEach((i) => {
        if (i.selector) {
          transferData.selectedIds.push(i.id);
        }
        if (i.children && i.children.length) {
          findSelected(i.children);
        } else {
          i.children = null;
        }
      });
    };

    setTimeout(() => {
      let resData = [
        {
          "id": "1726763389965066241",
          "parentId": "0",
          "moduleName": "禹数数字孪生智能服务平台",
          "children": [
            {
              "id": "1730214736332869632",
              "parentId": "1726763389965066241",
              "moduleName": "工程事务管理",
              "children": [],
              "selector": true
            },
            {
              "id": "1726958784695525376",
              "parentId": "1726763389965066241",
              "moduleName": "能源与碳管理",
              "children": [
                {
                  "id": "1770697130021777408",
                  "parentId": "1726958784695525376",
                  "moduleName": "建筑能碳管理（分析&预算管理）",
                  "children": [
                    {
                      "id": "1770697119619903488",
                      "parentId": "1770697130021777408",
                      "moduleName": "用水管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697120068694016",
                      "parentId": "1770697130021777408",
                      "moduleName": "用电管理-高压侧",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697121318596608",
                      "parentId": "1770697130021777408",
                      "moduleName": "用电管理-低压侧",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697122505584640",
                      "parentId": "1770697130021777408",
                      "moduleName": "用电管理-空调重点设备",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697123411554304",
                      "parentId": "1770697130021777408",
                      "moduleName": "用冷用热管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697123944230912",
                      "parentId": "1770697130021777408",
                      "moduleName": "用气管理",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697130034360320",
                  "parentId": "1726958784695525376",
                  "moduleName": "租户收费管理",
                  "children": [
                    {
                      "id": "1770697124376244224",
                      "parentId": "1770697130034360320",
                      "moduleName": "用水收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697124774703104",
                      "parentId": "1770697130034360320",
                      "moduleName": "用电收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697125185744896",
                      "parentId": "1770697130034360320",
                      "moduleName": "用气收费",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697130042748928",
                  "parentId": "1726958784695525376",
                  "moduleName": "策略及复盘管理",
                  "children": [
                    {
                      "id": "1770697125559037952",
                      "parentId": "1770697130042748928",
                      "moduleName": "中央供冷系统策略及复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697126385315840",
                      "parentId": "1770697130042748928",
                      "moduleName": "中央冷热源系统策略及复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697127043821568",
                      "parentId": "1770697130042748928",
                      "moduleName": "空调末端系统策略及复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697127610052608",
                      "parentId": "1770697130042748928",
                      "moduleName": "中央供热系统策略及复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697128071426048",
                      "parentId": "1770697130042748928",
                      "moduleName": "公共照明复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697128516022272",
                      "parentId": "1770697130042748928",
                      "moduleName": "夜景照明复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697128960618496",
                      "parentId": "1770697130042748928",
                      "moduleName": "车库照明复盘",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697129421991936",
                      "parentId": "1770697130042748928",
                      "moduleName": "通风系统复盘",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                }
              ],
              "selector": false
            },
            {
              "id": "1726765065476263936",
              "parentId": "1726763389965066241",
              "moduleName": "设备设施运维",
              "children": [
                {
                  "id": "1797928258122178560",
                  "parentId": "1726765065476263936",
                  "moduleName": "土建精装专业",
                  "children": [
                    {
                      "id": "1797928258122178561",
                      "parentId": "1797928258122178560",
                      "moduleName": "QA回归版本-待删除",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178562",
                      "parentId": "1797928258122178560",
                      "moduleName": "二类测试-wmk",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178563",
                      "parentId": "1797928258122178560",
                      "moduleName": "挡烟垂壁（电动式）无法联动降落，火灾状态下无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178564",
                      "parentId": "1797928258122178560",
                      "moduleName": "排烟窗（过渡季）排风效率低，室内通风效果差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178565",
                      "parentId": "1797928258122178560",
                      "moduleName": "检查井防护功能缺失，人员坠落",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178566",
                      "parentId": "1797928258122178560",
                      "moduleName": "QA-相同风险事件",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178567",
                      "parentId": "1797928258122178560",
                      "moduleName": "排烟窗（过渡季）无法开启，室内通风效果差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178568",
                      "parentId": "1797928258122178560",
                      "moduleName": "QA-二类-520",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178569",
                      "parentId": "1797928258122178560",
                      "moduleName": "QA-一类-4.12",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178570",
                      "parentId": "1797928258122178560",
                      "moduleName": "QA测试-土建结构",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178571",
                      "parentId": "1797928258122178560",
                      "moduleName": "普通门倒塌，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178572",
                      "parentId": "1797928258122178560",
                      "moduleName": "地面饰面（石材、竹、木地板）破裂，导致人员摔伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178573",
                      "parentId": "1797928258122178560",
                      "moduleName": "（作废）RCC0925-地砖破裂，导致人员摔伤，以致人身伤害",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178574",
                      "parentId": "1797928258122178560",
                      "moduleName": "屋顶（玻璃穹顶）玻璃掉落，人员被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178575",
                      "parentId": "1797928258122178560",
                      "moduleName": "挡烟垂壁破损，火灾状态下无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178576",
                      "parentId": "1797928258122178560",
                      "moduleName": "墙（外墙）被雨水浸透，室内用户资产受损",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178577",
                      "parentId": "1797928258122178560",
                      "moduleName": "栏杆扶手松动，人员跌落伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178578",
                      "parentId": "1797928258122178560",
                      "moduleName": "logo牌掉落，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178579",
                      "parentId": "1797928258122178560",
                      "moduleName": "检查井（污水井）溢水，周围环境被污染并散发臭味",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178580",
                      "parentId": "1797928258122178560",
                      "moduleName": "屋顶漏水，用户资产浸水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178581",
                      "parentId": "1797928258122178560",
                      "moduleName": "幕墙玻璃掉落，行人被砸伤",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258122178582",
                  "parentId": "1726765065476263936",
                  "moduleName": "安防专业",
                  "children": [
                    {
                      "id": "1797928258122178583",
                      "parentId": "1797928258122178582",
                      "moduleName": "视频监控系统监控画面卡顿，无法准确监控建筑内情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178584",
                      "parentId": "1797928258122178582",
                      "moduleName": "门禁系统无法录入权限，用户无法通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178585",
                      "parentId": "1797928258122178582",
                      "moduleName": "防火门（有门禁）门禁无法远程开启，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178586",
                      "parentId": "1797928258122178582",
                      "moduleName": "监控摄像头（数字系统、POE供电）画面不清晰，发生意外时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178587",
                      "parentId": "1797928258122178582",
                      "moduleName": "视频监控系统视频存储时长不足，发生安全事故后可能无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178588",
                      "parentId": "1797928258122178582",
                      "moduleName": "监控摄像头（球机）无法远程遥控，个别区域无法监控",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178589",
                      "parentId": "1797928258122178582",
                      "moduleName": "普通门（有门禁）门禁无法锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178590",
                      "parentId": "1797928258122178582",
                      "moduleName": "普通门（有门禁）门禁无法开门，影响正常通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178591",
                      "parentId": "1797928258122178582",
                      "moduleName": "防火门（有门禁）门禁无法开门，影响正常通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178592",
                      "parentId": "1797928258122178582",
                      "moduleName": "防火门（有门禁）门禁无法锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178593",
                      "parentId": "1797928258122178582",
                      "moduleName": "监控摄像头（数字系统、POE供电）录像缺失，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178594",
                      "parentId": "1797928258122178582",
                      "moduleName": "入侵报警探测器（双鉴/三鉴探测器）无法报警，发生非法入侵时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178595",
                      "parentId": "1797928258122178582",
                      "moduleName": "入侵报警系统无法布防，非法入侵时可能无法响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178596",
                      "parentId": "1797928258122178582",
                      "moduleName": "QA测试-zy1130",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178597",
                      "parentId": "1797928258122178582",
                      "moduleName": "监控摄像头（数字系统、POE供电）无画面，发生意外时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178598",
                      "parentId": "1797928258122178582",
                      "moduleName": "（搁置）门禁电锁无法闭锁,导致出入口管理失效，易引发安全事故、财产损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178599",
                      "parentId": "1797928258122178582",
                      "moduleName": "入侵报警系统无法报警，发生非法入侵时可能无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178600",
                      "parentId": "1797928258122178582",
                      "moduleName": "速通门（人脸识别）无法进行出入口管理，出入口通行效率降低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178601",
                      "parentId": "1797928258122178582",
                      "moduleName": "（搁置）门禁电锁无法正常开锁，导致通行效率下降，用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178602",
                      "parentId": "1797928258122178582",
                      "moduleName": "服务器（存储）录像无法回放，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178603",
                      "parentId": "1797928258122178582",
                      "moduleName": "视频监控系统录像无法回放，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178604",
                      "parentId": "1797928258122178582",
                      "moduleName": "视频监控系统无法查看实时画面，发生安全事故时无法及时响应",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258122178605",
                  "parentId": "1726765065476263936",
                  "moduleName": "弱电专业",
                  "children": [
                    {
                      "id": "1797928258122178606",
                      "parentId": "1797928258122178605",
                      "moduleName": "背景音乐扬声器无声音，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178607",
                      "parentId": "1797928258122178605",
                      "moduleName": "背景音乐扬声器音量偏小，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178608",
                      "parentId": "1797928258122178605",
                      "moduleName": "停车管理系统（有自助缴费功能）无法自动计费，通行效率下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178609",
                      "parentId": "1797928258122178605",
                      "moduleName": "车位检测器（视频式）无法反馈车位是否为空，影响用户判断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178610",
                      "parentId": "1797928258122178605",
                      "moduleName": "局部背景音乐系统无声音，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178611",
                      "parentId": "1797928258122178605",
                      "moduleName": "背景音乐与紧急广播系统无法与消防系统联动，火灾时无法发布火警信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178612",
                      "parentId": "1797928258122178605",
                      "moduleName": "车位检测器（视频式）反馈错误，误导用户寻找车位",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178613",
                      "parentId": "1797928258122178605",
                      "moduleName": "道闸（拍照识别）无法自动关闭，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178614",
                      "parentId": "1797928258122178605",
                      "moduleName": "道闸（拍照识别）无法自动开启，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178615",
                      "parentId": "1797928258122178605",
                      "moduleName": "电能表（租户使用）多计量，可能造成租户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178616",
                      "parentId": "1797928258122178605",
                      "moduleName": "停车管理系统（有停车引导）无法进行车位引导，用户无法快速找到车位",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178617",
                      "parentId": "1797928258122178605",
                      "moduleName": "多媒体显示屏（LED）因线路连接松动起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178618",
                      "parentId": "1797928258122178605",
                      "moduleName": "多媒体显示屏（LED）因过负荷起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178619",
                      "parentId": "1797928258122178605",
                      "moduleName": "多媒体显示屏（LED）因短路起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178620",
                      "parentId": "1797928258122178605",
                      "moduleName": "（作废）电动汽车充电起火，以致直接经济损失（已转四类）",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178621",
                      "parentId": "1797928258122178605",
                      "moduleName": "多媒体显示屏（LED）整体无画面，广告营收下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178622",
                      "parentId": "1797928258122178605",
                      "moduleName": "照明监控系统（非云端）无法控制照明，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178623",
                      "parentId": "1797928258122178605",
                      "moduleName": "无线对讲系统无法传输信息，紧急情况无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178624",
                      "parentId": "1797928258122178605",
                      "moduleName": "控制柜（有PDU插座）因过负荷起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178625",
                      "parentId": "1797928258122178605",
                      "moduleName": "控制柜（有PDU插座）因短路造成起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178626",
                      "parentId": "1797928258122178605",
                      "moduleName": "控制柜（有PDU插座）因线路连接松动过热起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178627",
                      "parentId": "1797928258122178605",
                      "moduleName": "（搁置）数据采集器失效能源管理系统局部数据缺失，能耗数据失准",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178628",
                      "parentId": "1797928258122178605",
                      "moduleName": "（搁置）网关失效能源管理系统局部数据缺失，能耗数据失准",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178629",
                      "parentId": "1797928258122178605",
                      "moduleName": "能源管理系统无法进行能耗管理，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178630",
                      "parentId": "1797928258122178605",
                      "moduleName": "低压电表故障导致低压配电系统总支不平衡率不合格，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178631",
                      "parentId": "1797928258122178605",
                      "moduleName": "（作废）道闸（拍照识别）无法开/关闸，停车场通行效率降低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178632",
                      "parentId": "1797928258122178605",
                      "moduleName": "电能表（租户使用｜二次表）漏计量，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178633",
                      "parentId": "1797928258122178605",
                      "moduleName": "电能表（租户使用｜一次表）漏计量，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178634",
                      "parentId": "1797928258122178605",
                      "moduleName": "多媒体信息发布系统（有线网络）无法发布信息，广告营收下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178635",
                      "parentId": "1797928258122178605",
                      "moduleName": "背景音乐系统无法播放广播，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258122178636",
                  "parentId": "1726765065476263936",
                  "moduleName": "消防专业",
                  "children": [
                    {
                      "id": "1797928258122178637",
                      "parentId": "1797928258122178636",
                      "moduleName": "577的一类风险事件",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178638",
                      "parentId": "1797928258122178636",
                      "moduleName": "防火门（常开式）无法联动关闭，火灾时可能无法阻隔火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178639",
                      "parentId": "1797928258122178636",
                      "moduleName": "喷淋泵误启动，可能造成喷淋水管破裂",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178640",
                      "parentId": "1797928258122178636",
                      "moduleName": "消火栓泵误启动，可能造成消防水管破裂",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178641",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防炮误启动，造成成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178642",
                      "parentId": "1797928258122178636",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯间余压过低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178643",
                      "parentId": "1797928258122178636",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯间余压过高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178644",
                      "parentId": "1797928258122178636",
                      "moduleName": "气体灭火系统误动作，造成运维成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178645",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防应急广播扬声器无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178646",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械排烟风机误启动，增加电耗成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178647",
                      "parentId": "1797928258122178636",
                      "moduleName": "局部消防广播无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178648",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防电话无法使用，无法及时反馈火灾信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178649",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械加压送风机误启动，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178650",
                      "parentId": "1797928258122178636",
                      "moduleName": "电气火灾探测器误报，造成管理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178651",
                      "parentId": "1797928258122178636",
                      "moduleName": "电气火灾探测器无法报警，电气火灾可能无法及时发现",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178652",
                      "parentId": "1797928258122178636",
                      "moduleName": "电气火灾监控系统无法报警，发生火灾时可能无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178653",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防电话通话有杂音，无法及时反馈火灾信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178654",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾探测器误报，造成管理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178655",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾声光警报器无法及时报警，火灾时可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178656",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾报警系统无法及时报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178657",
                      "parentId": "1797928258122178636",
                      "moduleName": "防火门无法打开，逃生人员无法通过造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178658",
                      "parentId": "1797928258122178636",
                      "moduleName": "厨房自动灭火系统误动作，造成成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178659",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防水池液位低，发生火灾时无法及时供水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178660",
                      "parentId": "1797928258122178636",
                      "moduleName": "灭火器无法灭火，火灾状态下无法扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178661",
                      "parentId": "1797928258122178636",
                      "moduleName": "（作废）火灾报警系统故障或离线的火灾探测器比例超过X%",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178662",
                      "parentId": "1797928258122178636",
                      "moduleName": "lqq-验证实例隐患树包含空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178663",
                      "parentId": "1797928258122178636",
                      "moduleName": "（作废）RCC0925-消防管道喷头冻结，导致漏水，以致资产损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178664",
                      "parentId": "1797928258122178636",
                      "moduleName": "排风兼机械排烟风机未及时关闭，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178665",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防设备电源监控传感器掉线，无法监测设备电源状态",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178666",
                      "parentId": "1797928258122178636",
                      "moduleName": "（作废）RCC0919-报警阀组漏水，导致成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178667",
                      "parentId": "1797928258122178636",
                      "moduleName": "防火门关闭不严，火灾状态下无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178668",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防水泵接合器无法打开，火灾发生时无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178669",
                      "parentId": "1797928258122178636",
                      "moduleName": "280度常开防火阀关闭无法联动机械排烟风机关闭，火灾时可能无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178670",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防补风机补风量不足，火灾状态下可能无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178671",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械排烟风机风量不足，火灾状态下可能无法及时排出烟气",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178672",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾状态下，消防炮系统无法灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178673",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防炮无法灭火，火灾时无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178674",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防补风机无法远程启动，火灾状态下可能无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178675",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械加压送风机风量不足，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178676",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械排烟风机无法远程启动，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178677",
                      "parentId": "1797928258122178636",
                      "moduleName": "湿式报警阀组无法输出启泵信号，火灾状态下喷淋无法有效扑灭火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178678",
                      "parentId": "1797928258122178636",
                      "moduleName": "废除-防火卷帘无法下降，导致火灾蔓延，以致资产损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178679",
                      "parentId": "1797928258122178636",
                      "moduleName": "消火栓箱无法供水，火灾蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178680",
                      "parentId": "1797928258122178636",
                      "moduleName": "机械加压送风机无法远程启动，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178681",
                      "parentId": "1797928258122178636",
                      "moduleName": "防火卷帘无法降落，发生火灾时可能无法阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178682",
                      "parentId": "1797928258122178636",
                      "moduleName": "回路故障，火灾状态下无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178683",
                      "parentId": "1797928258122178636",
                      "moduleName": "消火栓系统无水，火灾状态下无法扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178684",
                      "parentId": "1797928258122178636",
                      "moduleName": "喷淋无水，火灾状态下无法自动扑灭火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258122178685",
                      "parentId": "1797928258122178636",
                      "moduleName": "可燃气体探测器无法报警，可能无法及时发现燃气泄漏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372864",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防联动控制系统无法联动启动消防设备，火灾时可能无法及时阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372865",
                      "parentId": "1797928258122178636",
                      "moduleName": "厨房自动灭火系统无法自动灭火，厨房烹饪物起火后无法及时扑救",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372866",
                      "parentId": "1797928258122178636",
                      "moduleName": "气体灭火系统无法灭火，重要机房发生火灾后无法自动扑灭",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372867",
                      "parentId": "1797928258122178636",
                      "moduleName": "可燃气体探测报警系统无法联动关闭阀门，燃气泄露后可能引起爆炸",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372868",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾探测器无法报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372869",
                      "parentId": "1797928258122178636",
                      "moduleName": "火灾报警主机无法及时报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372870",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防应急照明和疏散指示不亮，火灾时可能无法疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372871",
                      "parentId": "1797928258122178636",
                      "moduleName": "消防广播全部无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372872",
                      "parentId": "1797928258122178636",
                      "moduleName": "湿式报警阀组警铃不响，可能无法及时发现系统跑水",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126372873",
                  "parentId": "1726765065476263936",
                  "moduleName": "其他专业",
                  "children": [
                    {
                      "id": "1797928258126372874",
                      "parentId": "1797928258126372873",
                      "moduleName": "消防应急标志灯具（设备组）不亮，火灾时可能无法疏散人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372875",
                      "parentId": "1797928258126372873",
                      "moduleName": "QA-测试设备组",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372876",
                      "parentId": "1797928258126372873",
                      "moduleName": "（搁置）RCC0919-暖通水管冻裂漏水，导致室内滴水或浸水，以致租户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372877",
                      "parentId": "1797928258126372873",
                      "moduleName": "（作废）RCC0824-喷淋管网漏水，导致室内滴水或浸水，以致租户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372878",
                      "parentId": "1797928258126372873",
                      "moduleName": "（搁置）RCC0825-金属废水管跑水，导致用户或其资产被水淋到，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372879",
                      "parentId": "1797928258126372873",
                      "moduleName": "（搁置）RCC0825-金属废水管跑水，导致用户或其资产被水淋到，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372880",
                      "parentId": "1797928258126372873",
                      "moduleName": "（作废）RCC0825-喷淋管网爆管，导致喷淋水喷泄泡湿商铺大量财物，以致商铺经营中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372881",
                      "parentId": "1797928258126372873",
                      "moduleName": "（搁置）RCC0825-暖通水管漏水，导致室内滴水或浸水，以致租户不满",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126372882",
                  "parentId": "1726765065476263936",
                  "moduleName": "电梯专业",
                  "children": [
                    {
                      "id": "1797928258126372883",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯运行中停梯困人，乘客受惊吓",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372884",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC1228-直梯外呼按键无反应，乘客无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372885",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC1225-直梯困人后无法及时解救乘客，引发乘客投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372886",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯平层后困人，乘客乘梯体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372887",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯运行速度偏慢，乘客乘梯体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372888",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯平层后异响，乘客乘梯体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372889",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯运行异响，引发乘客恐慌",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372890",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯平层后抖动，乘客乘梯体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372891",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯运行抖动，引发乘客恐慌",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372892",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯轿厢空调制冷效果差，轿厢内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372893",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯轿厢空调无法运行，轿厢内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372894",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯停靠随机不平层，乘客被绊倒",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372895",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯停靠统一不平层，乘客被绊倒",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372896",
                      "parentId": "1797928258126372882",
                      "moduleName": "扶梯（室内）运行骤停，乘客跌倒受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372897",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯坠梯，乘客受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372898",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯冲顶，乘客受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372899",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC1121-直梯轿厢有异味，引发乘客不满情绪或投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372900",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯骤停困人，乘客受惊吓",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372901",
                      "parentId": "1797928258126372882",
                      "moduleName": "电梯五方对讲系统通话有杂音，困人时无法救援效率低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372902",
                      "parentId": "1797928258126372882",
                      "moduleName": "bbbb直梯飞天",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372903",
                      "parentId": "1797928258126372882",
                      "moduleName": "byebye直梯程度风险",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372904",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC0911-扶梯（室外）下基坑排水不畅，基坑泡水或溢水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372905",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC0911-扶梯上行中逆向下行，乘客摔倒或发生踩踏事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372906",
                      "parentId": "1797928258126372882",
                      "moduleName": "扶梯发生陷人事故，乘客被夹伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372907",
                      "parentId": "1797928258126372882",
                      "moduleName": "直梯无法自动迫降，火灾时可能困人",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372908",
                      "parentId": "1797928258126372882",
                      "moduleName": "扶梯夹伤儿童，引发伤害赔偿纠纷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372909",
                      "parentId": "1797928258126372882",
                      "moduleName": "扶梯无法紧急制动，发生紧急情况无法停梯",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372910",
                      "parentId": "1797928258126372882",
                      "moduleName": "RCC0823-扶梯（室外）运行骤停，乘客跌倒受伤",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126372911",
                  "parentId": "1726765065476263936",
                  "moduleName": "给排水专业",
                  "children": [
                    {
                      "id": "1797928258126372912",
                      "parentId": "1797928258126372911",
                      "moduleName": "集水坑无法自动排水，物业分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372913",
                      "parentId": "1797928258126372911",
                      "moduleName": "污水处理系统无法及时排除污水，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372914",
                      "parentId": "1797928258126372911",
                      "moduleName": "中水系统供水压力低，部分楼层出水量小",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372915",
                      "parentId": "1797928258126372911",
                      "moduleName": "集水坑防护设施缺失，人员坠落伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372916",
                      "parentId": "1797928258126372911",
                      "moduleName": "中水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372917",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活热水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372918",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水系统供水压力低，部分楼层用户用水体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372919",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372920",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水储水箱水质污染，危害员工健康",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372921",
                      "parentId": "1797928258126372911",
                      "moduleName": "中水系统供水中断，对应楼层无法使用中水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372922",
                      "parentId": "1797928258126372911",
                      "moduleName": "潜污泵无法排水，物业分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372923",
                      "parentId": "1797928258126372911",
                      "moduleName": "搁置-集水坑无法自动排水，物业分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372924",
                      "parentId": "1797928258126372911",
                      "moduleName": "RCC0904-餐饮除油成套设备堵塞，餐饮废水无法排放",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372925",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水系统出水压力明显高于热水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372926",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水系统出水压力明显低于热水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372927",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活热水系统出水压力明显高于冷水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372928",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活热水系统出水压力明显低于冷水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372929",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水紫外线消毒器无法消毒，水质不合格危害员工健康",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372930",
                      "parentId": "1797928258126372911",
                      "moduleName": "化粪池外溢，降低周围环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372931",
                      "parentId": "1797928258126372911",
                      "moduleName": "潜污泵无法排水，停车分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372932",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活给水系统供水中断，对应楼层无法使用自来水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372933",
                      "parentId": "1797928258126372911",
                      "moduleName": "生活热水燃气锅炉无法供应热水，用户无法使用热水",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126372934",
                  "parentId": "1726765065476263936",
                  "moduleName": "强电专业",
                  "children": [
                    {
                      "id": "1797928258126372935",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压进线柜供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372936",
                      "parentId": "1797928258126372934",
                      "moduleName": "清洁能源辅助供电系统（光伏）性能衰减，引发直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372937",
                      "parentId": "1797928258126372934",
                      "moduleName": "清洁能源辅助供电系统（光伏）供电中断，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372938",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压变配电系统输出电压高于额定电压10%，造成设备寿命下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372939",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压变配电系统输出电压低于额定电压10%，造成设备无法启动",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372940",
                      "parentId": "1797928258126372934",
                      "moduleName": "不间断电源系统（UPS｜在线式）供电中断，核心设备失电无法运行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372941",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜（非消防电源）无法联动断电，火灾时可能无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372942",
                      "parentId": "1797928258126372934",
                      "moduleName": "直流屏故障造成高低压开关设备无法快捷操作，需要快速操作时可能造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372943",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压双电源切换开关柜供电中断，重要供电设备无法启动",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372944",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压配电柜供电中断，造成经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372945",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜供电中断，造成经营中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372946",
                      "parentId": "1797928258126372934",
                      "moduleName": "高压配电系统供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372947",
                      "parentId": "1797928258126372934",
                      "moduleName": "插座回路供电中断，插座无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372948",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压变配电系统过补偿，引发电力惩罚性收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372949",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压变配电系统欠补偿，引发电力惩罚性收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372950",
                      "parentId": "1797928258126372934",
                      "moduleName": "变压器（干式）供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372951",
                      "parentId": "1797928258126372934",
                      "moduleName": "雷电防护系统失效，可能导致设备损伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372952",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压配电抽屉供电中断，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372953",
                      "parentId": "1797928258126372934",
                      "moduleName": "太阳能电池板性能衰减，引发直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372954",
                      "parentId": "1797928258126372934",
                      "moduleName": "RCC0911（作废）-光伏设备失效，以致直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372955",
                      "parentId": "1797928258126372934",
                      "moduleName": "储能蓄电池（铅酸阀控免维护）起火爆炸，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372956",
                      "parentId": "1797928258126372934",
                      "moduleName": "不间断电源系统容量衰减，后备模式下无法满足重要设备供电时长",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372957",
                      "parentId": "1797928258126372934",
                      "moduleName": "自备发电机系统（柴油发电机）可持续供电时长不足，应急设备可运行时长不足，紧急情况下可能造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372958",
                      "parentId": "1797928258126372934",
                      "moduleName": "（作废）低压末端配电柜（非消防电源）无法联动断电，火灾时可能无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372959",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜因接线松动从而过热起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372960",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜因过负荷起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372961",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜因短路起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372962",
                      "parentId": "1797928258126372934",
                      "moduleName": "变压器（干式）短路，造成设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372963",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压末端配电柜漏电保护功能失效，人员操作时可能造成人员触电事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372964",
                      "parentId": "1797928258126372934",
                      "moduleName": "自备发电机系统（柴油发电机）无法供应应急电力，应急设备供电中断无法运行，紧急情况下可能造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372965",
                      "parentId": "1797928258126372934",
                      "moduleName": "低压变配电系统（干式变压器）供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126372966",
                  "parentId": "1726765065476263936",
                  "moduleName": "空调专业",
                  "children": [
                    {
                      "id": "1797928258126372967",
                      "parentId": "1797928258126372966",
                      "moduleName": "（测试）新风机组送风量不足，室内异味聚集",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372968",
                      "parentId": "1797928258126372966",
                      "moduleName": "空气源热泵无法供热，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372969",
                      "parentId": "1797928258126372966",
                      "moduleName": "空气源热泵无法供冷，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372970",
                      "parentId": "1797928258126372966",
                      "moduleName": "空气源热泵制热效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372971",
                      "parentId": "1797928258126372966",
                      "moduleName": "空气源热泵制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372972",
                      "parentId": "1797928258126372966",
                      "moduleName": "多联机系统制热量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372973",
                      "parentId": "1797928258126372966",
                      "moduleName": "多联机系统制冷量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372974",
                      "parentId": "1797928258126372966",
                      "moduleName": "厨房排油烟系统无法排烟，油烟外溢",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372975",
                      "parentId": "1797928258126372966",
                      "moduleName": "失效预测类事件测试-wmk",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372976",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）多联机系统制热量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372977",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管（供热工况）供热过量，室内偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372978",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管（供冷工况）供冷过量，室内偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372979",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）多联机系统制冷量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372980",
                      "parentId": "1797928258126372966",
                      "moduleName": "QA-测试-中央供冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372981",
                      "parentId": "1797928258126372966",
                      "moduleName": "多联机系统供热效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372982",
                      "parentId": "1797928258126372966",
                      "moduleName": "多联机系统供冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372983",
                      "parentId": "1797928258126372966",
                      "moduleName": "分体空调（供热或停机工况）制热量不足，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372984",
                      "parentId": "1797928258126372966",
                      "moduleName": "螺杆式冷水机组冷媒泄漏，造成人员窒息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372985",
                      "parentId": "1797928258126372966",
                      "moduleName": "分体空调（供冷或停机工况）制冷量不足，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372986",
                      "parentId": "1797928258126372966",
                      "moduleName": "离心式冷水机组冷媒泄漏，造成人员窒息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372987",
                      "parentId": "1797928258126372966",
                      "moduleName": "变风量箱（供冷工况）无法供冷，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372988",
                      "parentId": "1797928258126372966",
                      "moduleName": "变风量箱（供冷工况）供冷过量，室内环境偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372989",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC1228-空调机组运行有噪音，影响员工正常办公",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372990",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔缺少防护，人员从高处坠落",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372991",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组无法远程启动，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372992",
                      "parentId": "1797928258126372966",
                      "moduleName": "变频多联机室内机（供热工况）供热过量，室内偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372993",
                      "parentId": "1797928258126372966",
                      "moduleName": "变频多联机室内机（供冷工况）供冷过量，室内偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372994",
                      "parentId": "1797928258126372966",
                      "moduleName": "变频多联机室内机（供热工况）无法制热，室内偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372995",
                      "parentId": "1797928258126372966",
                      "moduleName": "变频多联机室外机（供热工况）无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372996",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管运行有噪音，影响员工正常办公",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372997",
                      "parentId": "1797928258126372966",
                      "moduleName": "变风量箱运行有噪音，影响员工正常办公",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372998",
                      "parentId": "1797928258126372966",
                      "moduleName": "变频多联机室外机（供冷工况）无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126372999",
                      "parentId": "1797928258126372966",
                      "moduleName": "分体空调运行有噪音，影响员工正常办公",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373000",
                      "parentId": "1797928258126372966",
                      "moduleName": "分体空调无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373001",
                      "parentId": "1797928258126372966",
                      "moduleName": "燃气锅炉效率低，增加能耗",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373002",
                      "parentId": "1797928258126372966",
                      "moduleName": "油烟净化器无法有效处理油烟，油烟排放超标",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373003",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）RCC1212-螺杆式冷水机组无法运行，室内整体偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373004",
                      "parentId": "1797928258126372966",
                      "moduleName": "螺杆式冷水机组制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373005",
                      "parentId": "1797928258126372966",
                      "moduleName": "ydh-测试风控",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373006",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调末端系统（末端设备：VAVBOX）风道或风口气流异响，室内环境噪音大",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373007",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调末端系统（末端设备：VAVBOX）机械振动或摩擦异响，室内环境噪音大",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373008",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔运行时噪音明显，附近住户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373009",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔无效运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373010",
                      "parentId": "1797928258126372966",
                      "moduleName": "停车场排风系统无法启动，导致停车场CO浓度超标，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373011",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）新风机组送风臭味，影响服务区域环境。",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373012",
                      "parentId": "1797928258126372966",
                      "moduleName": "新风机组无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373013",
                      "parentId": "1797928258126372966",
                      "moduleName": "燃气锅炉（真空）效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373014",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）空调机组送风臭味，影响服务区域环境。",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373015",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）空调机组表冷器冻裂漏水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373016",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）板换的换热效率低，导致最大换热量不足，无法满足供冷供热需求",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373017",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）新风机组表冷器冻裂漏水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373018",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）空调机组无法远程启动，导致空间过冷或过热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373019",
                      "parentId": "1797928258126372966",
                      "moduleName": "水加药装置（冷却水）无法启动，降低冷机制冷效率，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373020",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组（供热工况下）供热量偏高，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373021",
                      "parentId": "1797928258126372966",
                      "moduleName": "【拟转专项】中央供冷系统（直燃机）供冷不足，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373022",
                      "parentId": "1797928258126372966",
                      "moduleName": "（删除）空调水浊度偏高，末端空调设备更容易结垢和堵塞，导致制冷制热不足，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373023",
                      "parentId": "1797928258126372966",
                      "moduleName": "（删除）空调冷却水水硬度偏高，冷水机组冷凝器更容易结垢，导致冷水机组能耗成本高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373024",
                      "parentId": "1797928258126372966",
                      "moduleName": "（删除）空调水氯离子浓度偏高，造成空调水管和部件更容易被腐蚀，导致资产贬值",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373025",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）排风机无法排风，导致卫生间有异味，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373026",
                      "parentId": "1797928258126372966",
                      "moduleName": "风幕机（水加热）无法运行，客户舒适感较差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373027",
                      "parentId": "1797928258126372966",
                      "moduleName": "电梯机房空调长时间不间断运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373028",
                      "parentId": "1797928258126372966",
                      "moduleName": "风幕机（电加热）无法运行，客户舒适感较差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373029",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）RCC0925-板式换热器一次侧和二次侧之间泄漏，导致系统定压补水装置跑水，以至直接成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373030",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC1225-变频多联机室内机（供冷工况）无法制冷，室内偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373031",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废转专项）冰蓄冷系统的载冷剂泄漏，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373032",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）空调冷/热水主管排气阀故障，无法正常排气，导致现场环境偏冷/热，引起租户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373033",
                      "parentId": "1797928258126372966",
                      "moduleName": "水管止回阀（冷站内）故障，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373034",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）冷站中的电动通断阀故障，资产贬值/增加能耗成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373035",
                      "parentId": "1797928258126372966",
                      "moduleName": "中央供冷系统（免费供冷）运行中断，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373036",
                      "parentId": "1797928258126372966",
                      "moduleName": "作废-全空气系统（变风量）运行状态异常，导致室内噪音较大，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373037",
                      "parentId": "1797928258126372966",
                      "moduleName": "作废-全空气系统（定风量）运行状态异常，导致室内噪音较大，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373038",
                      "parentId": "1797928258126372966",
                      "moduleName": "吸收式冷水机组（直燃式）制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373039",
                      "parentId": "1797928258126372966",
                      "moduleName": "胶球清洗装置无法运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373040",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）蓄冰工况下，由于板换阀门关不严，冰蓄冷系统板换冻结，冰膨胀把板换顶漏、失效，导致直接成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373041",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调末端系统（末端设备：VAVBOX，供冷工况下）供冷能力不足，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373042",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔风机无法运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373043",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却水泵无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373044",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷冻水泵无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373045",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔（机械通风）效率低，能耗成本偏高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373046",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组新风量不足，室内CO2浓度偏高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373047",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）RCC0919-新风机组供给不足，室内CO2浓度偏高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373048",
                      "parentId": "1797928258126372966",
                      "moduleName": "中央供冷系统（冰蓄冷）系统蓄冰运行中断，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373049",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调风口吹风感明显，室内人员体感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373050",
                      "parentId": "1797928258126372966",
                      "moduleName": "燃气锅炉（真空）效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373051",
                      "parentId": "1797928258126372966",
                      "moduleName": "离心式冷水机组无法运行，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373052",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0904-【拟转专项】中央供热系统（燃气锅炉）制热量受限能力不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373053",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组（供热工况）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373054",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组（供冷工况）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373055",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0904-【拟转专项】中央供热系统（燃气锅炉，带板式换热器）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373056",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0904-【拟转专项】中央供热系统（市政热水）制热量受限能力不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373057",
                      "parentId": "1797928258126372966",
                      "moduleName": "离心式冷水机组制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373058",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0904-【拟转专项】中央供冷系统能力不足（供冷工况，由于冷机供冷能力受限），室内偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373059",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）中央供冷系统供冷工况下能力不足（由于冷却塔散热能力受限）导致室内偏热，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373060",
                      "parentId": "1797928258126372966",
                      "moduleName": "【拟转专项】中央供热系统（市政热水）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373061",
                      "parentId": "1797928258126372966",
                      "moduleName": "中央供热系统输送效率低，增加电耗",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373062",
                      "parentId": "1797928258126372966",
                      "moduleName": "【拟转专项】中央供冷系统（全开，冷却水泵工况下）冷却水流量受限能力不足，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373063",
                      "parentId": "1797928258126372966",
                      "moduleName": "【拟转专项】中央供冷系统（全开，冷冻水泵工况下）冷冻水流量受限能力不足，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373064",
                      "parentId": "1797928258126372966",
                      "moduleName": "停车场通风系统能力不足排风，异味扩散至附近空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373065",
                      "parentId": "1797928258126372966",
                      "moduleName": "停车分区通风系统排风能力不足，停车分区（室内）CO浓度超标",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373066",
                      "parentId": "1797928258126372966",
                      "moduleName": "通风系统（卫生间）通风能力不足，物业分区（卫生间）异味严重",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373067",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0825-【拟转专项】实际运行控制水平下的中央供冷系统（冰蓄冷，双工况主机，供冷工况）制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373068",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0825-【拟转专项】中央供冷系统(离心式冷水机组)制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373069",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0825-【拟转专项】中央供冷系统（冰蓄冷）制融冰输配效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373070",
                      "parentId": "1797928258126372966",
                      "moduleName": "冷却塔失水，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373071",
                      "parentId": "1797928258126372966",
                      "moduleName": "（搁置）厨余垃圾间异味散逸，导致停车场有异味，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373072",
                      "parentId": "1797928258126372966",
                      "moduleName": "隔油池间通风系统无法排风，异味扩散至附近空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373073",
                      "parentId": "1797928258126372966",
                      "moduleName": "新风机组有异味，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373074",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组无法通风，室内异味聚集",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373075",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管有异味，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373076",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组（供热工况下）能力不足，室内环境偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373077",
                      "parentId": "1797928258126372966",
                      "moduleName": "空调机组（供冷工况下）能力不足，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373078",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）风机盘管结露外滴，导致室内滴水，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373079",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管（供热工况）能力不足，室内偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373080",
                      "parentId": "1797928258126372966",
                      "moduleName": "厨房排油烟系统排烟能力不足，油烟外溢",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373081",
                      "parentId": "1797928258126372966",
                      "moduleName": "RCC0825-【拟转专项】实际运行控制水平下的中央供冷系统（冰蓄冷，蓄冰工况）制冰效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373082",
                      "parentId": "1797928258126372966",
                      "moduleName": "风机盘管（供冷工况）能力不足，室内偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373083",
                      "parentId": "1797928258126372966",
                      "moduleName": "（作废）RCC0824-风机盘管冷凝水外溢或泄漏，导致室内滴水，以致用户不满",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126373084",
                  "parentId": "1726765065476263936",
                  "moduleName": "热能动力专业",
                  "children": [
                    {
                      "id": "1797928258126373085",
                      "parentId": "1797928258126373084",
                      "moduleName": "储气罐安全阀误动作，压缩空气泄露",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373086",
                      "parentId": "1797928258126373084",
                      "moduleName": "储气罐爆炸，生产/研发中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373087",
                      "parentId": "1797928258126373084",
                      "moduleName": "空压机气量不足，影响工艺生产线正常运行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373088",
                      "parentId": "1797928258126373084",
                      "moduleName": "空压机运行故障停机，影响工艺生产线正常运行",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126373089",
                  "parentId": "1726765065476263936",
                  "moduleName": "燃气专业",
                  "children": [
                    {
                      "id": "1797928258126373090",
                      "parentId": "1797928258126373089",
                      "moduleName": "燃气泄漏引起火灾，资产损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373091",
                      "parentId": "1797928258126373089",
                      "moduleName": "燃气系统燃气供应中断，用户无法用气",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126373092",
                  "parentId": "1726765065476263936",
                  "moduleName": "照明专业",
                  "children": [
                    {
                      "id": "1797928258126373093",
                      "parentId": "1797928258126373092",
                      "moduleName": "（作废）RCC0824-公区照明灯具损坏，导致室内亮度不足，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373094",
                      "parentId": "1797928258126373092",
                      "moduleName": "照明回路无法自动启动照明，环境照度不足",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1797928258126373095",
                  "parentId": "1726765065476263936",
                  "moduleName": "建筑空间",
                  "children": [
                    {
                      "id": "1797928258126373096",
                      "parentId": "1797928258126373095",
                      "moduleName": "发电机房起火，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373097",
                      "parentId": "1797928258126373095",
                      "moduleName": "到站演示-隔油间漫水，可能导致设备损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373098",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区（卫生间）马桶无法冲水，用户无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373099",
                      "parentId": "1797928258126373095",
                      "moduleName": "建筑（外广场）地面不平，降低广场品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373100",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区（卫生间）洗手台热水出水温度过低，引发用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373101",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区（租区）供水中断，用户无法使用自来水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373102",
                      "parentId": "1797928258126373095",
                      "moduleName": "（已作废）喷淋管网爆管，导致喷淋水喷泄泡湿商铺大量财物，以致商铺经营中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373103",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区（卫生间）洗手台热水出水温度过高，用户无法使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373104",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区（卫生间）供水中断，用户无法用水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373105",
                      "parentId": "1797928258126373095",
                      "moduleName": "（搁置）供热工况下室内（多台风机盘管）温度偏低，导致客诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373106",
                      "parentId": "1797928258126373095",
                      "moduleName": "（搁置）RCC0925-疏散通道天花板塌落砸伤顾客，造成人身伤害",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373107",
                      "parentId": "1797928258126373095",
                      "moduleName": "插座起火，以致直接成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373108",
                      "parentId": "1797928258126373095",
                      "moduleName": "物业分区供电中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373109",
                      "parentId": "1797928258126373095",
                      "moduleName": "水龙头（感应式）无法出水，用户无法使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373110",
                      "parentId": "1797928258126373095",
                      "moduleName": "（搁置）RCC0925-城市内涝，造成重大资产损失，以致用户资产贬值",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373111",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）酒店生活热水末端用水温度不稳定，导致用热水体验感差，以致住客不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373112",
                      "parentId": "1797928258126373095",
                      "moduleName": "停车场车位区（室内停车场）雨水倒灌，车辆泡水损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373113",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）计划性全楼停电后大面积区域无法及时恢复供电，以致经营中断（已转第四类）",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373114",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）运营商移动网络信号不好，导致手机无法通讯，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373115",
                      "parentId": "1797928258126373095",
                      "moduleName": "RCC0911-小便器堵塞，污水外溢",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373116",
                      "parentId": "1797928258126373095",
                      "moduleName": "空调机组（供热工况下）供热量偏高，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373117",
                      "parentId": "1797928258126373095",
                      "moduleName": "（删除）RCC0824-空调机组（供冷工况下）供冷量偏高，室内环境偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373118",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）RCC0911-锅炉房因漏水太快，导致潜污泵正常工作也排水不及时，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373119",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）RCC0911-消防水泵房因漏水太快，导致潜污泵正常工作也排水不及时，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373120",
                      "parentId": "1797928258126373095",
                      "moduleName": "搁置餐饮用户燃气供应中断，导致用户无法用气，以致经营中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373121",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）RCC0911-制冷机房因漏水太快，导致潜污泵正常工作也排水不及时，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373122",
                      "parentId": "1797928258126373095",
                      "moduleName": "（搁置）RCC0904-房间（末端为多台风机盘管）的供热量不满足需求，导致在供热工况下偏冷，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373123",
                      "parentId": "1797928258126373095",
                      "moduleName": "（搁置）RCC0904-房间（末端为多台风机盘管）的供冷量不满足需求，导致在供冷工况下偏热，以致用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1797928258126373124",
                      "parentId": "1797928258126373095",
                      "moduleName": "（作废）RCC0904-卫生间地漏堵塞，导致地面积水，以致用户不满",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                }
              ],
              "selector": false
            },
            {
              "id": "1730214577880457216",
              "parentId": "1726763389965066241",
              "moduleName": "智能无人值守",
              "children": [
                {
                  "id": "1793833648709505024",
                  "parentId": "1730214577880457216",
                  "moduleName": "其他专业",
                  "children": [
                    {
                      "id": "1793833648709505025",
                      "parentId": "1793833648709505024",
                      "moduleName": "风机盘管简并组（供热或停机工况）制热量不足，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505026",
                      "parentId": "1793833648709505024",
                      "moduleName": "风机盘管简并组（供冷或停机工况）制冷量不足，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505027",
                      "parentId": "1793833648709505024",
                      "moduleName": "防火门（设备组）门禁无法开门，影响正常通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505028",
                      "parentId": "1793833648709505024",
                      "moduleName": "防火门（设备组）门禁无法锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505029",
                      "parentId": "1793833648709505024",
                      "moduleName": "消火栓按钮（设备组）无法联动消火栓泵，在火灾时可能无法及时扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505030",
                      "parentId": "1793833648709505024",
                      "moduleName": "消防应急广播扬声器（设备组）无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505031",
                      "parentId": "1793833648709505024",
                      "moduleName": "消防应急照明灯具（设备组）不亮，火灾时可能无法疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505032",
                      "parentId": "1793833648709505024",
                      "moduleName": "火灾探测器（温感|设备组）误报，现场可能发生火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505033",
                      "parentId": "1793833648709505024",
                      "moduleName": "火灾探测器（烟感|设备组）误报，现场可能发生火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505034",
                      "parentId": "1793833648709505024",
                      "moduleName": "火灾探测器（温感|设备组）无法报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505035",
                      "parentId": "1793833648709505024",
                      "moduleName": "门禁控制器（设备组）无法正常开门，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505036",
                      "parentId": "1793833648709505024",
                      "moduleName": "火灾探测器（烟感|设备组）无法报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505037",
                      "parentId": "1793833648709505024",
                      "moduleName": "消防应急标志灯具（设备组）不亮，火灾时可能无法疏散人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505038",
                      "parentId": "1793833648709505024",
                      "moduleName": "门禁控制器（设备组）无法正常锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505039",
                      "parentId": "1793833648709505024",
                      "moduleName": "可燃气体探测器（设备组）无法报警，可能无法及时发现燃气泄漏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505040",
                      "parentId": "1793833648709505024",
                      "moduleName": "手动火灾报警按钮（设备组）卡住，火灾时无法及时报警",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505041",
                      "parentId": "1793833648709505024",
                      "moduleName": "防火门（无门禁|设备组）无法打开，逃生人员无法通过造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505042",
                      "parentId": "1793833648709505024",
                      "moduleName": "防火门（无门禁|设备组）关闭不严，火灾状态下无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505043",
                      "parentId": "1793833648709505024",
                      "moduleName": "火灾声光警报器（设备组）无法及时报警，火灾时可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648709505044",
                  "parentId": "1730214577880457216",
                  "moduleName": "弱电专业",
                  "children": [
                    {
                      "id": "1793833648709505045",
                      "parentId": "1793833648709505044",
                      "moduleName": "DDC控制器无法传输数据，末端设备无法远程启动（测试2）",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505046",
                      "parentId": "1793833648709505044",
                      "moduleName": "交换机外观缺陷，造成管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505047",
                      "parentId": "1793833648709505044",
                      "moduleName": "冷热源监控系统无法远程控制设备启停，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505048",
                      "parentId": "1793833648709505044",
                      "moduleName": "冷源监控系统无法远程控制设备启停，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505049",
                      "parentId": "1793833648709505044",
                      "moduleName": "背景音乐扬声器无声音，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505050",
                      "parentId": "1793833648709505044",
                      "moduleName": "道闸提前落杆，可能造成人身伤害",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505051",
                      "parentId": "1793833648709505044",
                      "moduleName": "背景音乐扬声器音量偏小，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505052",
                      "parentId": "1793833648709505044",
                      "moduleName": "停车管理系统（有自助缴费功能）无法自动计费，通行效率下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505053",
                      "parentId": "1793833648709505044",
                      "moduleName": "局部背景音乐系统无声音，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505054",
                      "parentId": "1793833648709505044",
                      "moduleName": "背景音乐与紧急广播系统无法与消防系统联动，火灾时无法发布火警信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505055",
                      "parentId": "1793833648709505044",
                      "moduleName": "车位检测器（视频式）无法反馈车位是否为空，影响用户判断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505056",
                      "parentId": "1793833648709505044",
                      "moduleName": "车位检测器（视频式）反馈错误，误导用户寻找车位",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505057",
                      "parentId": "1793833648709505044",
                      "moduleName": "道闸（拍照识别）无法自动关闭，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505058",
                      "parentId": "1793833648709505044",
                      "moduleName": "道闸（拍照识别）无法自动开启，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505059",
                      "parentId": "1793833648709505044",
                      "moduleName": "（搁置）数据采集器失效能源管理系统局部数据缺失，能耗数据失准",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505060",
                      "parentId": "1793833648709505044",
                      "moduleName": "无线对讲系统无法传输信息，紧急情况无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505061",
                      "parentId": "1793833648709505044",
                      "moduleName": "照明监控系统（非云端）无法控制照明，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505062",
                      "parentId": "1793833648709505044",
                      "moduleName": "本地网络系统网络中断，无法传输信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505063",
                      "parentId": "1793833648709505044",
                      "moduleName": "多媒体信息发布系统（有线网络）无法发布信息，广告营收下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505064",
                      "parentId": "1793833648709505044",
                      "moduleName": "背景音乐系统无法播放广播，发生危险时可能无法发布危险信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505065",
                      "parentId": "1793833648709505044",
                      "moduleName": "停车管理系统（有停车引导）无法进行车位引导，用户无法快速找到车位",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505066",
                      "parentId": "1793833648709505044",
                      "moduleName": "控制柜（有PDU插座）起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505067",
                      "parentId": "1793833648709505044",
                      "moduleName": "多媒体显示屏（LED）起火，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505068",
                      "parentId": "1793833648709505044",
                      "moduleName": "多媒体显示屏（LED）整体无画面，广告营收下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505069",
                      "parentId": "1793833648709505044",
                      "moduleName": "能源管理系统无法进行能耗管理，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505070",
                      "parentId": "1793833648709505044",
                      "moduleName": "（作废）道闸（拍照识别）无法开/关闸，停车场通行效率降低",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648709505071",
                  "parentId": "1730214577880457216",
                  "moduleName": "强电专业",
                  "children": [
                    {
                      "id": "1793833648709505072",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统（干式变压器）设备及附件缺陷，造成管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505073",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统（干式变压器）安全互锁功能失效，可能造成供电中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505074",
                      "parentId": "1793833648709505071",
                      "moduleName": "不间断电源系统（UPS｜在线式）外观/附件缺陷，造成管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505075",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压末端配电柜设备运行环境缺陷，导致管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505076",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压末端配电柜设备及附件外观缺陷，导致管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505077",
                      "parentId": "1793833648709505071",
                      "moduleName": "高压配电系统防雷接地保护失效，无法保护电力设备和人身安全，导致成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505078",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压电容补偿柜起火爆炸，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505079",
                      "parentId": "1793833648709505071",
                      "moduleName": "高压配电系统（低压集中补偿）功率因数低于0.9，遭受供电局罚款",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505080",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压进线柜供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505081",
                      "parentId": "1793833648709505071",
                      "moduleName": "清洁能源辅助供电系统（光伏）性能衰减，引发直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505082",
                      "parentId": "1793833648709505071",
                      "moduleName": "清洁能源辅助供电系统（光伏）供电中断，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505083",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统输出电压高于额定电压10%，造成设备寿命下降",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505084",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统输出电压低于额定电压10%，造成设备无法启动",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505085",
                      "parentId": "1793833648709505071",
                      "moduleName": "不间断电源系统（UPS｜在线式）供电中断，核心设备失电无法运行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505086",
                      "parentId": "1793833648709505071",
                      "moduleName": "直流屏故障造成高低压开关设备无法快捷操作，需要快速操作时可能造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505087",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压末端配电柜（非消防电源）无法联动断电，火灾时可能无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505088",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压配电抽屉供电中断，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505089",
                      "parentId": "1793833648709505071",
                      "moduleName": "储能蓄电池（铅酸阀控免维护）起火爆炸，设备损毁",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505090",
                      "parentId": "1793833648709505071",
                      "moduleName": "插座回路供电中断，插座无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505091",
                      "parentId": "1793833648709505071",
                      "moduleName": "不间断电源系统容量衰减，后备模式下无法满足重要设备供电时长",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505092",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压末端配电柜漏电保护功能失效，人员操作时可能造成人员触电事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505093",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统欠补偿，引发电力惩罚性收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505094",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统过补偿，引发电力惩罚性收费",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505095",
                      "parentId": "1793833648709505071",
                      "moduleName": "自备发电机系统（柴油发电机）可持续供电时长不足，应急设备可运行时长不足，紧急情况下可能造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505096",
                      "parentId": "1793833648709505071",
                      "moduleName": "自备发电机系统（柴油发电机）无法供应应急电力，应急设备供电中断无法运行，紧急情况下可能造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505097",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压变配电系统（干式变压器）供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505098",
                      "parentId": "1793833648709505071",
                      "moduleName": "变压器（干式）供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505099",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压末端配电柜供电中断，造成经营中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505100",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压配电柜供电中断，造成经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505101",
                      "parentId": "1793833648709505071",
                      "moduleName": "低压双电源切换开关柜供电中断，重要供电设备无法启动",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505102",
                      "parentId": "1793833648709505071",
                      "moduleName": "高压配电系统供电中断，造成重大经营事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505103",
                      "parentId": "1793833648709505071",
                      "moduleName": "变压器（干式）短路，造成设备损毁",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648709505104",
                  "parentId": "1730214577880457216",
                  "moduleName": "空调专业",
                  "children": [
                    {
                      "id": "1793833648709505105",
                      "parentId": "1793833648709505104",
                      "moduleName": "离心式冷水机组漏水，资产贬值",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505106",
                      "parentId": "1793833648709505104",
                      "moduleName": "废气喷淋塔外观缺陷，造成管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505107",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔无法运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505108",
                      "parentId": "1793833648709505104",
                      "moduleName": "水源热泵机组无法制冷，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505109",
                      "parentId": "1793833648709505104",
                      "moduleName": "离心式冷水机组无法运行，室内环境偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505110",
                      "parentId": "1793833648709505104",
                      "moduleName": "废气喷淋塔喷淋液泄漏，危害人身安全",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505111",
                      "parentId": "1793833648709505104",
                      "moduleName": "四类测试-wmk",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505112",
                      "parentId": "1793833648709505104",
                      "moduleName": "通风系统无法启停，室内异味聚集",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505113",
                      "parentId": "1793833648709505104",
                      "moduleName": "通风系统未经卫生检测或者评价不合格而投入使用，在合规检查中不通过",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505114",
                      "parentId": "1793833648709505104",
                      "moduleName": "空气源热泵无法供热，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505115",
                      "parentId": "1793833648709505104",
                      "moduleName": "厨房排油烟系统排烟能力不足，油烟外溢",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505116",
                      "parentId": "1793833648709505104",
                      "moduleName": "中央供冷系统（冰蓄冷）系统蓄冰运行中断，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505117",
                      "parentId": "1793833648709505104",
                      "moduleName": "离心式冷水机组制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505118",
                      "parentId": "1793833648709505104",
                      "moduleName": "空气源热泵无法供冷，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505119",
                      "parentId": "1793833648709505104",
                      "moduleName": "废气喷淋塔处理的废气不达标，危害人身安全",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505120",
                      "parentId": "1793833648709505104",
                      "moduleName": "电梯机房空调长时间不间断运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505121",
                      "parentId": "1793833648709505104",
                      "moduleName": "空气源热泵制热效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505122",
                      "parentId": "1793833648709505104",
                      "moduleName": "空气源热泵制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505123",
                      "parentId": "1793833648709505104",
                      "moduleName": "水加药装置（冷却水）加药过量，处理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505124",
                      "parentId": "1793833648709505104",
                      "moduleName": "离心式冷水机组制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505125",
                      "parentId": "1793833648709505104",
                      "moduleName": "吸收式冷水机组（直燃式）制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505126",
                      "parentId": "1793833648709505104",
                      "moduleName": "多联机系统制热量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505127",
                      "parentId": "1793833648709505104",
                      "moduleName": "多联机系统制冷量不足，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505128",
                      "parentId": "1793833648709505104",
                      "moduleName": "多联机系统供热效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505129",
                      "parentId": "1793833648709505104",
                      "moduleName": "多联机系统供冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505130",
                      "parentId": "1793833648709505104",
                      "moduleName": "胶球清洗装置无法运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505131",
                      "parentId": "1793833648709505104",
                      "moduleName": "新风机组无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505132",
                      "parentId": "1793833648709505104",
                      "moduleName": "螺杆式冷水机组制冷效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505133",
                      "parentId": "1793833648709505104",
                      "moduleName": "螺杆式冷水机组冷媒泄漏，造成人员窒息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505134",
                      "parentId": "1793833648709505104",
                      "moduleName": "离心式冷水机组冷媒泄漏，造成人员窒息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505135",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔风机无法运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505136",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却水泵无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505137",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷冻水泵无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505138",
                      "parentId": "1793833648709505104",
                      "moduleName": "通风系统排风能力不足，停车分区（室内）CO浓度超标",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505139",
                      "parentId": "1793833648709505104",
                      "moduleName": "水加药装置（冷却水）无法启动，降低冷机制冷效率，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505140",
                      "parentId": "1793833648709505104",
                      "moduleName": "水管止回阀（冷站内）故障，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505141",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔（机械通风）效率低，能耗成本偏高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505142",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔运行时噪音明显，附近住户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505143",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔无效运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505144",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调末端系统（末端设备：VAVBOX）无法远程启动，管理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505145",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔失水，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505146",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调机组无法远程启动，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505147",
                      "parentId": "1793833648709505104",
                      "moduleName": "变风量箱无法远程启动，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505148",
                      "parentId": "1793833648709505104",
                      "moduleName": "燃气锅炉（真空）效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505149",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔缺少防护，人员从高处坠落",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505150",
                      "parentId": "1793833648709505104",
                      "moduleName": "变频多联机室外机（供热工况）无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505151",
                      "parentId": "1793833648709505104",
                      "moduleName": "变频多联机室外机（供冷工况）无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505152",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调机组（供热工况）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505153",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调机组（供冷工况）输送效率低，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505154",
                      "parentId": "1793833648709505104",
                      "moduleName": "分体空调无法运行，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505155",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调末端系统（末端设备：VAVBOX，供冷工况下）运行异常，室内环境温度不达标",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505156",
                      "parentId": "1793833648709505104",
                      "moduleName": "冷却塔正常运行时噪音明显，引起租户和附近居民不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505157",
                      "parentId": "1793833648709505104",
                      "moduleName": "油烟净化器无法有效处理油烟，油烟排放超标",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505158",
                      "parentId": "1793833648709505104",
                      "moduleName": "空调冷却水卫生不达标，水质检查不通过",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505159",
                      "parentId": "1793833648709505104",
                      "moduleName": "风幕机（水加热）无法运行，客户舒适感较差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505160",
                      "parentId": "1793833648709505104",
                      "moduleName": "风幕机（电加热）无法运行，客户舒适感较差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505161",
                      "parentId": "1793833648709505104",
                      "moduleName": "（删除）RCC1205-空调换热器（板片式）漏水，设备贬值",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648709505162",
                  "parentId": "1730214577880457216",
                  "moduleName": "消防专业",
                  "children": [
                    {
                      "id": "1793833648709505163",
                      "parentId": "1793833648709505162",
                      "moduleName": "气体灭火历史记录异常，气体喷洒发生后无法及时排查分析",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505164",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防稳压罐无法稳压，可能造成消防水管无水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505165",
                      "parentId": "1793833648709505162",
                      "moduleName": "577-四类-信息点",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505166",
                      "parentId": "1793833648709505162",
                      "moduleName": "577-四类-火灾报警控制器",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505167",
                      "parentId": "1793833648709505162",
                      "moduleName": "气体灭火系统手自动切换失效，重要机房发生火灾后可能无法自动扑灭",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505168",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防应急照明系统供应时间不足，火灾时可能无法疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505169",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防巡检柜无法报警，消防水泵故障无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505170",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火卷帘运行异响，发生火灾时可能无法阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505171",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火卷帘下降速度过快，可能会造成不必要的人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505172",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火卷帘下降速度过慢，发生火灾时可能无法阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505173",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防应急广播扬声器无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505174",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防巡检柜长时间运转消防水泵，消防水泵损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505175",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防水池液位低，发生火灾时无法及时供水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505176",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾探测器红外对射误报，造成管理成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505177",
                      "parentId": "1793833648709505162",
                      "moduleName": "预作用报警阀组动作无反馈信号，无法及时发现系统跑水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505178",
                      "parentId": "1793833648709505162",
                      "moduleName": "预作用报警阀组供水流量不足，发生火灾时无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505179",
                      "parentId": "1793833648709505162",
                      "moduleName": "预作用报警阀组警铃不响，可能无法及时发现系统跑水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505180",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防巡检柜无法自动巡检消防水泵，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505181",
                      "parentId": "1793833648709505162",
                      "moduleName": "预作用报警阀组无法及时动作，发生火灾时无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505182",
                      "parentId": "1793833648709505162",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯前室余压过低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505183",
                      "parentId": "1793833648709505162",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯前室余压过高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505184",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火卷帘掉落，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505185",
                      "parentId": "1793833648709505162",
                      "moduleName": "喷淋泵无法远程手动开启，在火灾时可能无法及时扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505186",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓按钮无法联动消火栓泵，在火灾时可能无法及时扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505187",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防水池溢水，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505188",
                      "parentId": "1793833648709505162",
                      "moduleName": "排风兼机械排烟风机风量不足，火灾时可能无法及时排出烟气",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505189",
                      "parentId": "1793833648709505162",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯间余压过低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505190",
                      "parentId": "1793833648709505162",
                      "moduleName": "余压监测系统故障，机械加压送风系统运行时楼梯间余压过高",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505191",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓泵无法远程手动开启，在火灾时可能无法及时扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505192",
                      "parentId": "1793833648709505162",
                      "moduleName": "手动火灾报警按钮卡住，火灾时无法及时报警",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505193",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防炮无法灭火，火灾时无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505194",
                      "parentId": "1793833648709505162",
                      "moduleName": "577的四类风险事件1",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505195",
                      "parentId": "1793833648709505162",
                      "moduleName": "灭火器无法灭火，火灾状态下无法扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505196",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火门（常开式）无法联动关闭，火灾时可能无法阻隔火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505197",
                      "parentId": "1793833648709505162",
                      "moduleName": "局部消防广播无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505198",
                      "parentId": "1793833648709505162",
                      "moduleName": "喷淋泵供水不足，火灾发生时可能无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505199",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓泵供水不足，火灾发生时可能无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505200",
                      "parentId": "1793833648709505162",
                      "moduleName": "湿式报警阀组供水流量不足，火灾发生时可能无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505201",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾报警主机无法及时报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505202",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防炮泵供水不足，火灾发生时可能无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505203",
                      "parentId": "1793833648709505162",
                      "moduleName": "喷淋泵误启动，可能造成喷淋水管破裂",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505204",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓泵误启动，可能造成消防水管破裂",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505205",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防炮误启动，造成成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505206",
                      "parentId": "1793833648709505162",
                      "moduleName": "气体灭火系统误动作，造成运维成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505207",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防电话无法使用，无法及时反馈火灾信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505208",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械排烟风机误启动，增加电耗成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505209",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械加压送风机误启动，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505210",
                      "parentId": "1793833648709505162",
                      "moduleName": "电气火灾探测器误报，造成管理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505211",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾探测器误报，造成管理成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505212",
                      "parentId": "1793833648709505162",
                      "moduleName": "电气火灾探测器无法报警，电气火灾可能无法及时发现",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505213",
                      "parentId": "1793833648709505162",
                      "moduleName": "电气火灾监控系统无法报警，发生火灾时可能无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505214",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防电话通话有杂音，无法及时反馈火灾信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505215",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾声光警报器无法及时报警，火灾时可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505216",
                      "parentId": "1793833648709505162",
                      "moduleName": "可燃气体探测器无法报警，可能无法及时发现燃气泄漏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505217",
                      "parentId": "1793833648709505162",
                      "moduleName": "喷淋无水，火灾状态下无法自动扑灭火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505218",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓箱无法供水，火灾蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505219",
                      "parentId": "1793833648709505162",
                      "moduleName": "消火栓系统无水，火灾状态下无法扑救火灾",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505220",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防应急照明和疏散指示不亮，火灾时可能无法疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505221",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防广播全部无声音，发生火灾时可能无法及时疏散被困人员",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505222",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾时消防供水管道压力不足且消防水泵接合器无法打开，无法及时灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648709505223",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾状态下，消防炮系统无法灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699328",
                      "parentId": "1793833648709505162",
                      "moduleName": "回路故障，火灾状态下无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699329",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防联动控制系统无法联动启动消防设备，火灾时可能无法及时阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699330",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防设备电源监控传感器掉线，无法监测设备电源状态",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699331",
                      "parentId": "1793833648709505162",
                      "moduleName": "排风兼机械排烟风机未及时关闭，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699332",
                      "parentId": "1793833648709505162",
                      "moduleName": "280度常开防火阀关闭无法联动机械排烟风机关闭，火灾时可能无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699333",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防补风机补风量不足，火灾状态下可能无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699334",
                      "parentId": "1793833648709505162",
                      "moduleName": "消防补风机无法远程启动，火灾状态下可能无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699335",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械排烟风机无法远程启动，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699336",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械加压送风机无法远程启动，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699337",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械排烟风机风量不足，火灾状态下可能无法及时排出烟气",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699338",
                      "parentId": "1793833648709505162",
                      "moduleName": "机械加压送风机风量不足，火灾时可能无法阻止烟气侵入逃生通道",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699339",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火卷帘无法降落，发生火灾时可能无法阻隔火势",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699340",
                      "parentId": "1793833648709505162",
                      "moduleName": "气体灭火系统无法灭火，重要机房发生火灾后无法自动扑灭",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699341",
                      "parentId": "1793833648709505162",
                      "moduleName": "可燃气体探测报警系统无法联动关闭阀门，燃气泄露后可能引起爆炸",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699342",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾探测器无法报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699343",
                      "parentId": "1793833648709505162",
                      "moduleName": "火灾报警系统无法及时报警，火灾状态下可能无法及时发现火情",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699344",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火门无法打开，逃生人员无法通过造成人员伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699345",
                      "parentId": "1793833648709505162",
                      "moduleName": "厨房自动灭火系统误动作，造成成本损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699346",
                      "parentId": "1793833648709505162",
                      "moduleName": "防火门关闭不严，火灾状态下无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699347",
                      "parentId": "1793833648709505162",
                      "moduleName": "厨房自动灭火系统无法自动灭火，厨房烹饪物起火后无法及时扑救",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699348",
                      "parentId": "1793833648709505162",
                      "moduleName": "（作废）消防炮无法灭火，火灾时无法阻止火势蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699349",
                      "parentId": "1793833648709505162",
                      "moduleName": "湿式报警阀组警铃不响，可能无法及时发现系统跑水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699350",
                      "parentId": "1793833648709505162",
                      "moduleName": "湿式报警阀组无法输出启泵信号，火灾时无法及时报警灭火",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699351",
                      "parentId": "1793833648709505162",
                      "moduleName": "作废-喷淋系统误启动",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699352",
                  "parentId": "1730214577880457216",
                  "moduleName": "安防专业",
                  "children": [
                    {
                      "id": "1793833648713699353",
                      "parentId": "1793833648713699352",
                      "moduleName": "速通门（IC卡、CPU卡）无法进行出入口管理，出入口通行效率降低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699354",
                      "parentId": "1793833648713699352",
                      "moduleName": "入侵报警系统误报警，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699355",
                      "parentId": "1793833648713699352",
                      "moduleName": "入侵报警探测器（双鉴/三鉴探测器）误报警，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699356",
                      "parentId": "1793833648713699352",
                      "moduleName": "金属探测门无法准确探测金属，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699357",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控屏局部无画面，个别区域无法实时监控",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699358",
                      "parentId": "1793833648713699352",
                      "moduleName": "视频监控系统监控画面卡顿，无法准确监控建筑内情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699359",
                      "parentId": "1793833648713699352",
                      "moduleName": "门禁控制器无法正常锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699360",
                      "parentId": "1793833648713699352",
                      "moduleName": "门禁系统无法与消防系统联动，火灾时可能发生困人",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699361",
                      "parentId": "1793833648713699352",
                      "moduleName": "门禁控制器无法正常开门，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699362",
                      "parentId": "1793833648713699352",
                      "moduleName": "普通门门禁无法远程开启，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699363",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控摄像头（有超速抓拍功能、数字系统、POE供电）无法抓拍超速车辆，危害行人安全",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699364",
                      "parentId": "1793833648713699352",
                      "moduleName": "门禁系统无法录入权限，用户无法通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699365",
                      "parentId": "1793833648713699352",
                      "moduleName": "防火门（有门禁）门禁无法远程开启，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699366",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控摄像头（数字系统、POE供电）画面不清晰，发生意外时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699367",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控摄像头（球机）无法远程遥控，个别区域无法监控",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699368",
                      "parentId": "1793833648713699352",
                      "moduleName": "视频监控系统视频存储时长不足，发生安全事故后可能无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699369",
                      "parentId": "1793833648713699352",
                      "moduleName": "普通门（有门禁）门禁无法锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699370",
                      "parentId": "1793833648713699352",
                      "moduleName": "普通门（有门禁）门禁无法开门，影响正常通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699371",
                      "parentId": "1793833648713699352",
                      "moduleName": "防火门（有门禁）门禁无法开门，影响正常通行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699372",
                      "parentId": "1793833648713699352",
                      "moduleName": "防火门（有门禁）门禁无法锁门，无法进行出入口管理",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699373",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控摄像头（数字系统、POE供电）录像缺失，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699374",
                      "parentId": "1793833648713699352",
                      "moduleName": "入侵报警系统无法布防，非法入侵时可能无法响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699375",
                      "parentId": "1793833648713699352",
                      "moduleName": "监控摄像头（数字系统、POE供电）无画面，发生意外时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699376",
                      "parentId": "1793833648713699352",
                      "moduleName": "入侵报警探测器（双鉴/三鉴探测器）无法报警，发生非法入侵时无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699377",
                      "parentId": "1793833648713699352",
                      "moduleName": "入侵报警系统无法报警，发生非法入侵时可能无法及时响应",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699378",
                      "parentId": "1793833648713699352",
                      "moduleName": "速通门（人脸识别）无法进行出入口管理，出入口通行效率降低",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699379",
                      "parentId": "1793833648713699352",
                      "moduleName": "视频监控系统录像无法回放，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699380",
                      "parentId": "1793833648713699352",
                      "moduleName": "服务器（存储）录像无法回放，发生安全事故后无法追溯现场情况",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699381",
                      "parentId": "1793833648713699352",
                      "moduleName": "视频监控系统无法查看实时画面，发生安全事故时无法及时响应",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699382",
                  "parentId": "1730214577880457216",
                  "moduleName": "电梯专业",
                  "children": [
                    {
                      "id": "1793833648713699383",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯运行异响，引发乘客恐慌",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699384",
                      "parentId": "1793833648713699382",
                      "moduleName": "电梯年度检验不合格，无法继续投入使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699385",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯关门夹人，乘客受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699386",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯警示标识标牌不合规，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699387",
                      "parentId": "1793833648713699382",
                      "moduleName": "电梯安全保护系统功能失效，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699388",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯不定期抽检抽检不合格，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699389",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯关停不规范，导致扶梯故障无法开启",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699390",
                      "parentId": "1793833648713699382",
                      "moduleName": "升降平台无法正常升降，降低卸货效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699391",
                      "parentId": "1793833648713699382",
                      "moduleName": "byebye的四类",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699392",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯无法自动迫降，火灾时可能困人",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699393",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯外呼按键无反应，乘客无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699394",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯困人后无法及时解救乘客，引发乘客投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699395",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯轿厢空调无法运行，乘客体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699396",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯运行速度偏慢，乘客乘梯体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699397",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯（室外）下基坑排水不畅，基坑泡水或溢水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699398",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯无法紧急制动，发生紧急情况无法停梯",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699399",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯五方对讲无法通话，电梯困人时无法及时救援",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699400",
                      "parentId": "1793833648713699382",
                      "moduleName": "作废-直梯运行抖动或异响，引发乘客恐慌",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699401",
                      "parentId": "1793833648713699382",
                      "moduleName": "RCC1212-直梯轿厢环境闷热，乘客呼吸不畅而晕倒",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699402",
                      "parentId": "1793833648713699382",
                      "moduleName": "RCC1212-直梯轿厢内吊顶滴水，引发乘客不满情绪或投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699403",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯上行中逆向下行，乘客摔倒或发生踩踏事故",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699404",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯停靠不平层，乘客被绊倒",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699405",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯发生陷人事故，乘客被夹伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699406",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯夹伤儿童，引发伤害赔偿纠纷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699407",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯轿厢有异味，引发乘客不满情绪或投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699408",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯运行中停梯困人，乘客受惊吓",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699409",
                      "parentId": "1793833648713699382",
                      "moduleName": "扶梯运行骤停，乘客跌倒受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699410",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯冲顶，乘客受伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699411",
                      "parentId": "1793833648713699382",
                      "moduleName": "直梯坠梯，乘客受伤",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699412",
                  "parentId": "1730214577880457216",
                  "moduleName": "给排水专业",
                  "children": [
                    {
                      "id": "1793833648713699413",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水紫外线消毒器无法消毒，水质不合格危害员工健康",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699414",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活热水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699415",
                      "parentId": "1793833648713699412",
                      "moduleName": "化粪池人员坠亡，引发民事纠纷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699416",
                      "parentId": "1793833648713699412",
                      "moduleName": "隔油池人员坠亡，引发民事纠纷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699417",
                      "parentId": "1793833648713699412",
                      "moduleName": "隔油池排水水质不合格，被相关部门处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699418",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水系统供水压力低，部分楼层用户用水体验差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699419",
                      "parentId": "1793833648713699412",
                      "moduleName": "景观水泵运行中断，降低广场品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699420",
                      "parentId": "1793833648713699412",
                      "moduleName": "集水坑无法自动排水，物业分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699421",
                      "parentId": "1793833648713699412",
                      "moduleName": "污水处理系统无法及时排除污水，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699422",
                      "parentId": "1793833648713699412",
                      "moduleName": "中水系统供水压力低，部分楼层出水量小",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699423",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699424",
                      "parentId": "1793833648713699412",
                      "moduleName": "集水坑防护设施缺失，人员坠落伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699425",
                      "parentId": "1793833648713699412",
                      "moduleName": "潜污泵漏电，人员触电",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699426",
                      "parentId": "1793833648713699412",
                      "moduleName": "中水系统无法自动启停需手动控制，增加管理成本",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699427",
                      "parentId": "1793833648713699412",
                      "moduleName": "直饮水处理机组水质差，危害员工健康",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699428",
                      "parentId": "1793833648713699412",
                      "moduleName": "直饮水处理机组不出水，用户无法饮水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699429",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水紫外线消毒器无法运行，在合规检查中不通过",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699430",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水系统出水压力明显低于热水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699431",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水系统出水压力明显高于热水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699432",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活热水系统出水压力明显低于冷水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699433",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活热水系统出水压力明显高于冷水，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699434",
                      "parentId": "1793833648713699412",
                      "moduleName": "搁置-集水坑无法自动排水，物业分区漫水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699435",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活热水燃气锅炉无法供应热水，用户无法使用热水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699436",
                      "parentId": "1793833648713699412",
                      "moduleName": "餐饮除油成套设备堵塞，餐饮废水无法排放",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699437",
                      "parentId": "1793833648713699412",
                      "moduleName": "水龙头（感应式）无法出水，用户无法使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699438",
                      "parentId": "1793833648713699412",
                      "moduleName": "中水系统供水中断，对应楼层无法使用中水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699439",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水储水箱水质污染，危害员工健康",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699440",
                      "parentId": "1793833648713699412",
                      "moduleName": "化粪池外溢，降低周围环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699441",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活热水系统供水温度不稳定，顾客热水体验感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699442",
                      "parentId": "1793833648713699412",
                      "moduleName": "生活给水系统供水中断，对应楼层无法使用自来水",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699443",
                  "parentId": "1730214577880457216",
                  "moduleName": "土建精装专业",
                  "children": [
                    {
                      "id": "1793833648713699444",
                      "parentId": "1793833648713699443",
                      "moduleName": "擦窗机吊篮掉落，人员坠亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699445",
                      "parentId": "1793833648713699443",
                      "moduleName": "QA-四类-4.12",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699446",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门（滑升门）无法正常开启，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699447",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门（折叠门）无法正常开启，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699448",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门（卷闸门）无法打开，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699449",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门（无门禁）无法打开，用户无法进入房间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699450",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门（伸缩门）无法正常开启，降低通行效率",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699451",
                      "parentId": "1793833648713699443",
                      "moduleName": "挡烟垂壁（电动式）无法联动降落，火灾状态下无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699452",
                      "parentId": "1793833648713699443",
                      "moduleName": "xwt-测试状态",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699453",
                      "parentId": "1793833648713699443",
                      "moduleName": "排烟窗（过渡季）排风效率低，室内通风效果差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699454",
                      "parentId": "1793833648713699443",
                      "moduleName": "检查井防护功能缺失，人员坠落",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699455",
                      "parentId": "1793833648713699443",
                      "moduleName": "地面饰面（石材、竹、木地板）破裂，导致人员摔伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699456",
                      "parentId": "1793833648713699443",
                      "moduleName": "墙（外墙）被雨水浸透，室内用户资产受损",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699457",
                      "parentId": "1793833648713699443",
                      "moduleName": "停车位（有充电桩）的电动车充电过程起火，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699458",
                      "parentId": "1793833648713699443",
                      "moduleName": "屋顶（玻璃穹顶）玻璃掉落，人员被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699459",
                      "parentId": "1793833648713699443",
                      "moduleName": "幕墙玻璃掉落，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699460",
                      "parentId": "1793833648713699443",
                      "moduleName": "挡烟垂壁破损，火灾状态下无法阻止烟气蔓延",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699461",
                      "parentId": "1793833648713699443",
                      "moduleName": "排烟窗（过渡季）无法开启，室内通风效果差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699462",
                      "parentId": "1793833648713699443",
                      "moduleName": "栏杆扶手松动，人员跌落伤亡",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699463",
                      "parentId": "1793833648713699443",
                      "moduleName": "普通门倒塌，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699464",
                      "parentId": "1793833648713699443",
                      "moduleName": "logo牌掉落，行人被砸伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699465",
                      "parentId": "1793833648713699443",
                      "moduleName": "屋顶漏水，用户资产浸水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699466",
                      "parentId": "1793833648713699443",
                      "moduleName": "检查井（污水井）溢水，周围环境被污染并散发臭味",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699467",
                      "parentId": "1793833648713699443",
                      "moduleName": "QA-yinxia-e44",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699468",
                      "parentId": "1793833648713699443",
                      "moduleName": "QA测试-kelly-幕墙龙骨",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699469",
                  "parentId": "1730214577880457216",
                  "moduleName": "热能动力专业",
                  "children": [
                    {
                      "id": "1793833648713699470",
                      "parentId": "1793833648713699469",
                      "moduleName": "气源系统超压触发安全阀动作，压缩空气泄露",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699471",
                      "parentId": "1793833648713699469",
                      "moduleName": "空压机系统运行中断，工艺生产线停产",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699472",
                      "parentId": "1793833648713699469",
                      "moduleName": "储气罐安全阀误动作，压缩空气泄露",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699473",
                      "parentId": "1793833648713699469",
                      "moduleName": "储气罐爆炸，生产/研发中断",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699474",
                      "parentId": "1793833648713699469",
                      "moduleName": "空压机气量不足，影响工艺生产线正常运行",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699475",
                      "parentId": "1793833648713699469",
                      "moduleName": "空压机运行故障停机，影响工艺生产线正常运行",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699476",
                  "parentId": "1730214577880457216",
                  "moduleName": "照明专业",
                  "children": [
                    {
                      "id": "1793833648713699477",
                      "parentId": "1793833648713699476",
                      "moduleName": "照明回路无法自动启动照明，环境照度不足",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699478",
                  "parentId": "1730214577880457216",
                  "moduleName": "燃气专业",
                  "children": [
                    {
                      "id": "1793833648713699479",
                      "parentId": "1793833648713699478",
                      "moduleName": "燃气泄漏引起火灾，资产损毁",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1793833648713699480",
                  "parentId": "1730214577880457216",
                  "moduleName": "建筑空间",
                  "children": [
                    {
                      "id": "1793833648713699481",
                      "parentId": "1793833648713699480",
                      "moduleName": "气体灭火间运行环境缺陷，导致管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699482",
                      "parentId": "1793833648713699480",
                      "moduleName": "消防水泵房运行环境缺陷，导致管理损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699483",
                      "parentId": "1793833648713699480",
                      "moduleName": "byebye",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699484",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供热或停机工况，末端空调机组）环境温度偏低，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699485",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供热或停机工况，末端风机盘管）环境温度偏低，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699486",
                      "parentId": "1793833648713699480",
                      "moduleName": "空间IOT测试",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699487",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（垃圾间）有异味过大，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699488",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区消防专用电话缺失，火灾时无法及时报警",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699489",
                      "parentId": "1793833648713699480",
                      "moduleName": "停车场车位区（室内）有异味过大，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699490",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供冷或停机工况，末端多联机）环境温度偏高，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699491",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供冷或停机工况，末端多联机）环境温度偏低，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699492",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区有异味，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699493",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供冷或停机工况，末端空调机组）环境温度偏高，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699494",
                      "parentId": "1793833648713699480",
                      "moduleName": "电梯日常维护保养记录不合规，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699495",
                      "parentId": "1793833648713699480",
                      "moduleName": "电梯使用手续不全，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699496",
                      "parentId": "1793833648713699480",
                      "moduleName": "电梯管理证件不合规，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699497",
                      "parentId": "1793833648713699480",
                      "moduleName": "停车场车位区（室内停车场）地面漫水，人员可能滑倒摔伤",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699498",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供冷或停机工况，末端风机盘管）环境温度偏高，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699499",
                      "parentId": "1793833648713699480",
                      "moduleName": "停车场车位区（室内停车场）雨水倒灌，车辆泡水损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699500",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供热或停机工况，末端风机盘管）环境温度偏高，人员体感偏热",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699501",
                      "parentId": "1793833648713699480",
                      "moduleName": "室内（供冷或停机工况，末端风机盘管）环境温度偏低，人员体感偏冷",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699502",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区空间下设备设施故障，引发用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699503",
                      "parentId": "1793833648713699480",
                      "moduleName": "到站演示-隔油间漫水，可能导致设备损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699504",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区燃气供应中断，用户无法用气",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699505",
                      "parentId": "1793833648713699480",
                      "moduleName": "发电机房起火，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699506",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（隔油池间）有异味过大，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699507",
                      "parentId": "1793833648713699480",
                      "moduleName": "空间（非停车场空间）零散设备设施损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699508",
                      "parentId": "1793833648713699480",
                      "moduleName": "空间（车位区）零散设备设施损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699509",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（污水处理间）有异味过大，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699510",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（卫生间）有异味过大，影响环境品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699511",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（卫生间）供水中断，用户无法用水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699512",
                      "parentId": "1793833648713699480",
                      "moduleName": "设备机房排水不畅，设备可能泡水损坏",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699513",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（租赁区域）供电中断，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699514",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（非租赁区域）供电中断，造成客户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699515",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（卫生间）洗手台热水出水温度过低，引发用户不满",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699516",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区CO2浓度偏高，引起用户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699517",
                      "parentId": "1793833648713699480",
                      "moduleName": "电梯未登记备案擅自投入使用，遭受政府合规处罚",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699518",
                      "parentId": "1793833648713699480",
                      "moduleName": "卫生间洗手台热水出水温度过高，用户无法使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699519",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区网络中断，无法传输信息",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699520",
                      "parentId": "1793833648713699480",
                      "moduleName": "项目计划性停电后无法及时恢复供电，造成直接经济损失",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699521",
                      "parentId": "1793833648713699480",
                      "moduleName": "运营商移动网络信号不好，手机无法通讯",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699522",
                      "parentId": "1793833648713699480",
                      "moduleName": "运营商宽带网络信号不好，员工无法正常工作",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699523",
                      "parentId": "1793833648713699480",
                      "moduleName": "空调风口吹风感明显，室内人员体感差",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699524",
                      "parentId": "1793833648713699480",
                      "moduleName": "空调设备服务空间有持续噪音，影响员工正常办公",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699525",
                      "parentId": "1793833648713699480",
                      "moduleName": "供热工况下物业分区偏热，人员感受不佳",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699526",
                      "parentId": "1793833648713699480",
                      "moduleName": "建筑（外广场）地面不平，降低广场品质",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699527",
                      "parentId": "1793833648713699480",
                      "moduleName": "作废-电梯机房空调长时间不间断运行，能耗成本增加",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699528",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（租区）供水中断，用户无法使用自来水",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699529",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（卫生间）马桶无法冲水，用户无法正常使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699530",
                      "parentId": "1793833648713699480",
                      "moduleName": "xwt-测试四类引用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699531",
                      "parentId": "1793833648713699480",
                      "moduleName": "小便器无法冲水，用户无法使用",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699532",
                      "parentId": "1793833648713699480",
                      "moduleName": "物业分区（租赁区域）用电多计量，可能造成租户投诉",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1793833648713699533",
                      "parentId": "1793833648713699480",
                      "moduleName": "作废物业分区燃气供应中断，用户无法用气",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                }
              ],
              "selector": false
            },
            {
              "id": "1726956697374973952",
              "parentId": "1726763389965066241",
              "moduleName": "自主运行控制",
              "children": [
                {
                  "id": "1770697488735432704",
                  "parentId": "1726956697374973952",
                  "moduleName": "通风控制系统",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697489368772608",
                  "parentId": "1726956697374973952",
                  "moduleName": "门禁系统",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697489628819456",
                  "parentId": "1726956697374973952",
                  "moduleName": "入侵报警系统",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697489880477696",
                  "parentId": "1726956697374973952",
                  "moduleName": "室内公共照明",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697490421542912",
                  "parentId": "1726956697374973952",
                  "moduleName": "室外楼体照明",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697490937442304",
                  "parentId": "1726956697374973952",
                  "moduleName": "室内停车场照明",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697491453341696",
                  "parentId": "1726956697374973952",
                  "moduleName": "储能控制系统",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697491713388544",
                  "parentId": "1726956697374973952",
                  "moduleName": "充电桩控制系统",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697491969241088",
                  "parentId": "1726956697374973952",
                  "moduleName": "室外景观照明",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697492480946176",
                  "parentId": "1726956697374973952",
                  "moduleName": "室外标识照明",
                  "children": [],
                  "selector": true
                },
                {
                  "id": "1770697492988456960",
                  "parentId": "1726956697374973952",
                  "moduleName": "变配电监控系统",
                  "children": [
                    {
                      "id": "1770697437237768193",
                      "parentId": "1770697492988456960",
                      "moduleName": "高压配电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697457299124224",
                      "parentId": "1770697492988456960",
                      "moduleName": "低压变配电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697466987966464",
                      "parentId": "1770697492988456960",
                      "moduleName": "末端配电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697469403885568",
                      "parentId": "1770697492988456960",
                      "moduleName": "其他（不间断/发电机）系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697493001039872",
                  "parentId": "1726956697374973952",
                  "moduleName": "中央供冷群控系统",
                  "children": [
                    {
                      "id": "1770697474063757312",
                      "parentId": "1770697493001039872",
                      "moduleName": "一次泵系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697478455193600",
                      "parentId": "1770697493001039872",
                      "moduleName": "二次泵系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697493013622784",
                  "parentId": "1726956697374973952",
                  "moduleName": "中央供热群控系统",
                  "children": [
                    {
                      "id": "1770697482951487488",
                      "parentId": "1770697493013622784",
                      "moduleName": "市政供热系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697493022011392",
                  "parentId": "1726956697374973952",
                  "moduleName": "中央冷热源群控系统",
                  "children": [
                    {
                      "id": "1770697483777765376",
                      "parentId": "1770697493022011392",
                      "moduleName": "空气源热泵系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697493034594304",
                  "parentId": "1726956697374973952",
                  "moduleName": "空调末端控制系统",
                  "children": [
                    {
                      "id": "1770697486512451584",
                      "parentId": "1770697493034594304",
                      "moduleName": "空调机组",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697487393255424",
                      "parentId": "1770697493034594304",
                      "moduleName": "新风机组",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697488165007360",
                      "parentId": "1770697493034594304",
                      "moduleName": "风机盘管",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                }
              ],
              "selector": false
            },
            {
              "id": "1726865285715353600",
              "parentId": "1726763389965066241",
              "moduleName": "综合信息查询",
              "children": [
                {
                  "id": "1770697782236557312",
                  "parentId": "1726865285715353600",
                  "moduleName": "强电专业",
                  "children": [
                    {
                      "id": "1770697588174499840",
                      "parentId": "1770697782236557312",
                      "moduleName": "高压配电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697591114706944",
                      "parentId": "1770697782236557312",
                      "moduleName": "低压变配电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697593639677952",
                      "parentId": "1770697782236557312",
                      "moduleName": "末端配电系统（只交箱体）",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697594486927360",
                      "parentId": "1770697782236557312",
                      "moduleName": "自备发电机系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697595648749568",
                      "parentId": "1770697782236557312",
                      "moduleName": "不间断电源系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697596651188224",
                      "parentId": "1770697782236557312",
                      "moduleName": "储能系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697597242585088",
                      "parentId": "1770697782236557312",
                      "moduleName": "清洁能源辅助供电系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697597989171200",
                      "parentId": "1770697782236557312",
                      "moduleName": "充电桩系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697598249218048",
                      "parentId": "1770697782236557312",
                      "moduleName": "强电计量监测传感器设备",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697599171964928",
                      "parentId": "1770697782236557312",
                      "moduleName": "末端配电系统（含回路信息）",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782249140224",
                  "parentId": "1726865285715353600",
                  "moduleName": "空调专业",
                  "children": [
                    {
                      "id": "1770697600128266240",
                      "parentId": "1770697782249140224",
                      "moduleName": "中央供冷系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697610018435072",
                      "parentId": "1770697782249140224",
                      "moduleName": "中央供热系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697616666406912",
                      "parentId": "1770697782249140224",
                      "moduleName": "中央冷热源系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697627588374528",
                      "parentId": "1770697782249140224",
                      "moduleName": "空调末端系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697633351348224",
                      "parentId": "1770697782249140224",
                      "moduleName": "通风系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697635071012864",
                      "parentId": "1770697782249140224",
                      "moduleName": "多联机系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697635788238848",
                      "parentId": "1770697782249140224",
                      "moduleName": "分体空调",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697636065062912",
                      "parentId": "1770697782249140224",
                      "moduleName": "采暖末端系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697639114321920",
                      "parentId": "1770697782249140224",
                      "moduleName": "厨房排油烟系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697640485859328",
                      "parentId": "1770697782249140224",
                      "moduleName": "人防通风系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697641521852416",
                      "parentId": "1770697782249140224",
                      "moduleName": "空调计量监测传感器设备",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782257528832",
                  "parentId": "1726865285715353600",
                  "moduleName": "给排水专业",
                  "children": [
                    {
                      "id": "1770697644092960768",
                      "parentId": "1770697782257528832",
                      "moduleName": "生活给水系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697645758099456",
                      "parentId": "1770697782257528832",
                      "moduleName": "污水处理系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697647167385600",
                      "parentId": "1770697782257528832",
                      "moduleName": "生活热水系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697649302286336",
                      "parentId": "1770697782257528832",
                      "moduleName": "中水系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697650204061696",
                      "parentId": "1770697782257528832",
                      "moduleName": "直饮水系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697650824818688",
                      "parentId": "1770697782257528832",
                      "moduleName": "喷灌系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697651399438336",
                      "parentId": "1770697782257528832",
                      "moduleName": "水景系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697652049555456",
                      "parentId": "1770697782257528832",
                      "moduleName": "泳池系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697653068771328",
                      "parentId": "1770697782257528832",
                      "moduleName": "给排水计量监测传感器设备",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782265917440",
                  "parentId": "1726865285715353600",
                  "moduleName": "消防专业",
                  "children": [
                    {
                      "id": "1770697653702111232",
                      "parentId": "1770697782265917440",
                      "moduleName": "火灾报警系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697654935236608",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防联动控制系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697656914948096",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防给水系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697662346571776",
                      "parentId": "1770697782265917440",
                      "moduleName": "消火栓灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697666062725120",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防炮灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697670923923456",
                      "parentId": "1770697782265917440",
                      "moduleName": "自动喷水灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697675969671168",
                      "parentId": "1770697782265917440",
                      "moduleName": "建筑防烟排烟系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697678066823168",
                      "parentId": "1770697782265917440",
                      "moduleName": "防火分隔系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697679081844736",
                      "parentId": "1770697782265917440",
                      "moduleName": "电气火灾监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697679702601728",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防应急广播系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697680520491008",
                      "parentId": "1770697782265917440",
                      "moduleName": "水喷雾灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697685478158336",
                      "parentId": "1770697782265917440",
                      "moduleName": "细水雾灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697690146418688",
                      "parentId": "1770697782265917440",
                      "moduleName": "泡沫灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697694646906880",
                      "parentId": "1770697782265917440",
                      "moduleName": "气体灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697696421097472",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防应急照明和疏散指示系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697697276735488",
                      "parentId": "1770697782265917440",
                      "moduleName": "厨房自动灭火系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697698224648192",
                      "parentId": "1770697782265917440",
                      "moduleName": "厨房动火离人报警系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697698971234304",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防设备电源监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697699256446976",
                      "parentId": "1770697782265917440",
                      "moduleName": "余压监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697699982061568",
                      "parentId": "1770697782265917440",
                      "moduleName": "消防末端增强",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782274306048",
                  "parentId": "1726865285715353600",
                  "moduleName": "安防专业",
                  "children": [
                    {
                      "id": "1770697701806583808",
                      "parentId": "1770697782274306048",
                      "moduleName": "视频监控",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697705216552960",
                      "parentId": "1770697782274306048",
                      "moduleName": "巡更系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697706940411904",
                      "parentId": "1770697782274306048",
                      "moduleName": "门禁系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697710589456384",
                      "parentId": "1770697782274306048",
                      "moduleName": "入侵报警系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782286888960",
                  "parentId": "1726865285715353600",
                  "moduleName": "电梯专业",
                  "children": [
                    {
                      "id": "1770697712606916608",
                      "parentId": "1770697782286888960",
                      "moduleName": "电梯系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782295277568",
                  "parentId": "1726865285715353600",
                  "moduleName": "照明专业",
                  "children": [
                    {
                      "id": "1770697713273810944",
                      "parentId": "1770697782295277568",
                      "moduleName": "公共照明系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697713730990080",
                      "parentId": "1770697782295277568",
                      "moduleName": "夜景照明系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782303666176",
                  "parentId": "1726865285715353600",
                  "moduleName": "燃气专业",
                  "children": [
                    {
                      "id": "1770697714192363520",
                      "parentId": "1770697782303666176",
                      "moduleName": "燃气系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782312054784",
                  "parentId": "1726865285715353600",
                  "moduleName": "土建精装专业",
                  "children": [
                    {
                      "id": "1770697714901200896",
                      "parentId": "1770697782312054784",
                      "moduleName": "结构与空间-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697715719090176",
                      "parentId": "1770697782312054784",
                      "moduleName": "幕墙",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697716155297792",
                      "parentId": "1770697782312054784",
                      "moduleName": "建筑附件",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697716687974400",
                      "parentId": "1770697782312054784",
                      "moduleName": "停车位",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697717090627584",
                      "parentId": "1770697782312054784",
                      "moduleName": "结构与空间-详版",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782324637696",
                  "parentId": "1726865285715353600",
                  "moduleName": "弱电专业-简版",
                  "children": [
                    {
                      "id": "1770697718214701056",
                      "parentId": "1770697782324637696",
                      "moduleName": "变配电监测系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697720550928384",
                      "parentId": "1770697782324637696",
                      "moduleName": "母线温度监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697723524689920",
                      "parentId": "1770697782324637696",
                      "moduleName": "冷源监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697725403738112",
                      "parentId": "1770697782324637696",
                      "moduleName": "热源监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697727278592000",
                      "parentId": "1770697782324637696",
                      "moduleName": "冷热源监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697729161834496",
                      "parentId": "1770697782324637696",
                      "moduleName": "空调末端监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697731057659904",
                      "parentId": "1770697782324637696",
                      "moduleName": "通风监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697732982845440",
                      "parentId": "1770697782324637696",
                      "moduleName": "厨房排油烟监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697734874476544",
                      "parentId": "1770697782324637696",
                      "moduleName": "给排水监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697736778690560",
                      "parentId": "1770697782324637696",
                      "moduleName": "照明监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697738687098880",
                      "parentId": "1770697782324637696",
                      "moduleName": "电梯监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697740582924288",
                      "parentId": "1770697782324637696",
                      "moduleName": "燃气监控系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697742688464896",
                      "parentId": "1770697782324637696",
                      "moduleName": "能源管理系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697744596873216",
                      "parentId": "1770697782324637696",
                      "moduleName": "无线对讲系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697745012109312",
                      "parentId": "1770697782324637696",
                      "moduleName": "电梯五方对讲系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697745578340352",
                      "parentId": "1770697782324637696",
                      "moduleName": "本地网络系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697747851653120",
                      "parentId": "1770697782324637696",
                      "moduleName": "背景音乐与紧急广播系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697749575512064",
                      "parentId": "1770697782324637696",
                      "moduleName": "多媒体信息发布系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697751622332416",
                      "parentId": "1770697782324637696",
                      "moduleName": "停车管理系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697753534935040",
                      "parentId": "1770697782324637696",
                      "moduleName": "客流监测系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697755447537664",
                      "parentId": "1770697782324637696",
                      "moduleName": "环境监测系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697757355945984",
                      "parentId": "1770697782324637696",
                      "moduleName": "租户能源收费管理系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697759276937216",
                      "parentId": "1770697782324637696",
                      "moduleName": "楼宇智能化系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697761189539840",
                      "parentId": "1770697782324637696",
                      "moduleName": "漏水监测系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697763110531072",
                      "parentId": "1770697782324637696",
                      "moduleName": "气象监测系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697763408326656",
                      "parentId": "1770697782324637696",
                      "moduleName": "电视信号系统-简版",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697763714510848",
                      "parentId": "1770697782324637696",
                      "moduleName": "室内分布系统-简版",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782333026304",
                  "parentId": "1726865285715353600",
                  "moduleName": "建筑空间",
                  "children": [
                    {
                      "id": "1770697764008112128",
                      "parentId": "1770697782333026304",
                      "moduleName": "租赁空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697764301713408",
                      "parentId": "1770697782333026304",
                      "moduleName": "公共空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697764595314688",
                      "parentId": "1770697782333026304",
                      "moduleName": "后勤空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697764893110272",
                      "parentId": "1770697782333026304",
                      "moduleName": "停车场空间（不含车位）",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697765190905856",
                      "parentId": "1770697782333026304",
                      "moduleName": "各类办公类空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697765480312832",
                      "parentId": "1770697782333026304",
                      "moduleName": "餐饮类空间",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697765778108416",
                      "parentId": "1770697782333026304",
                      "moduleName": "其他空间",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782341414912",
                  "parentId": "1726865285715353600",
                  "moduleName": "场景功能",
                  "children": [
                    {
                      "id": "1770697766075904000",
                      "parentId": "1770697782341414912",
                      "moduleName": "供配电关系图",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697771700465664",
                      "parentId": "1770697782341414912",
                      "moduleName": "漏水排查",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697772392525824",
                      "parentId": "1770697782341414912",
                      "moduleName": "消防联动",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697773566930944",
                      "parentId": "1770697782341414912",
                      "moduleName": "空间概览-停车管理（车位视角）",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                },
                {
                  "id": "1770697782349803520",
                  "parentId": "1726865285715353600",
                  "moduleName": "弱电专业-精板",
                  "children": [
                    {
                      "id": "1770697774040887296",
                      "parentId": "1770697782349803520",
                      "moduleName": "变配电监测系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697774498066432",
                      "parentId": "1770697782349803520",
                      "moduleName": "母线温度监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697774795862016",
                      "parentId": "1770697782349803520",
                      "moduleName": "冷源监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697775110434816",
                      "parentId": "1770697782349803520",
                      "moduleName": "热源监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697775412424704",
                      "parentId": "1770697782349803520",
                      "moduleName": "冷热源监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697775718608896",
                      "parentId": "1770697782349803520",
                      "moduleName": "空调末端监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697776020598784",
                      "parentId": "1770697782349803520",
                      "moduleName": "通风监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697776318394368",
                      "parentId": "1770697782349803520",
                      "moduleName": "厨房排油烟监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697776611995648",
                      "parentId": "1770697782349803520",
                      "moduleName": "给排水监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697776913985536",
                      "parentId": "1770697782349803520",
                      "moduleName": "照明监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697777207586816",
                      "parentId": "1770697782349803520",
                      "moduleName": "电梯监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697777513771008",
                      "parentId": "1770697782349803520",
                      "moduleName": "燃气监控系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697777811566592",
                      "parentId": "1770697782349803520",
                      "moduleName": "能源管理系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697778105167872",
                      "parentId": "1770697782349803520",
                      "moduleName": "无线对讲系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697778394574848",
                      "parentId": "1770697782349803520",
                      "moduleName": "电梯五方对讲系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697778692370432",
                      "parentId": "1770697782349803520",
                      "moduleName": "本地网络系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697778985971712",
                      "parentId": "1770697782349803520",
                      "moduleName": "电视信号系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697779275378688",
                      "parentId": "1770697782349803520",
                      "moduleName": "室内分布系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697779573174272",
                      "parentId": "1770697782349803520",
                      "moduleName": "背景音乐与紧急广播系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697779866775552",
                      "parentId": "1770697782349803520",
                      "moduleName": "多媒体信息发布系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697780168765440",
                      "parentId": "1770697782349803520",
                      "moduleName": "停车管理系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697780458172416",
                      "parentId": "1770697782349803520",
                      "moduleName": "客流监测系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697780755968000",
                      "parentId": "1770697782349803520",
                      "moduleName": "环境监测系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697781053763584",
                      "parentId": "1770697782349803520",
                      "moduleName": "租户能源收费管理系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697781347364864",
                      "parentId": "1770697782349803520",
                      "moduleName": "楼宇智能化系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697781645160448",
                      "parentId": "1770697782349803520",
                      "moduleName": "气象监测系统",
                      "children": [],
                      "selector": true
                    },
                    {
                      "id": "1770697781947150336",
                      "parentId": "1770697782349803520",
                      "moduleName": "漏水监测系统",
                      "children": [],
                      "selector": true
                    }
                  ],
                  "selector": false
                }
              ],
              "selector": false
            }
          ],
          "selector": false
        }
      ]

      transferData.treeData = resData

      findSelected(transferData.treeData)
    }, 300)

    const handleChange = (data,data2) => {
      console.log('选中：',data,data2)
    }

    return {transferData,handleChange};
  }
});
</script>
