<template>
	<MTreeSelect v-model="filterValues.floorIds" :size="240" :prefix="'所在楼层：'" :data="buildingListOptions"
		:clearable="true" :multiple="true" :hasConfirm="true" :panelSearchable="true" :searchAsTree="true"
		:hasCheckAll="true" :props="{
			label: 'localName',
			children: 'floorList'
		}" />
</template>


<script lang="ts" setup>
import { defineComponent, reactive, watch, ref } from "vue";

const filterValues = reactive({
	floorIds: []
})

const buildingListOptions = ref([
	{
		"bimId": null,
		"id":1,
		"bimLocation": null,
		"buildDirectAngle": "0",
		"buildId": "Bd61011220109396782598344e14b546aaa58430fddd",
		"buildName": "2#楼",
		"classCode": "building",
		"className": null,
		"floorId": null,
		"floorList": [{
			"area": "1187.40",
			"bimId": null,
			"bimIdPre": "Pj9909990007Fl610112201066066618864e486ca998fc733b6e7179",
			"bimLocation": null,
			"buildingName": "2#楼",
			"classCode": "floor",
			"className": null,
			"floorElevation": "152.70",
			"floorId": null,
			"floorLocalId": null,
			"floorMap": "06225ff7d764481f866ff03df1e95b7b.jsonz",
			"floorName": null,
			"floorSequenceID": 36,
			"floorType": "4",
			"groupId": null,
			"groupName": null,
			"height": "11.00",
			"iconType": null,
			"id": "Fl610112201066066618864e486ca998fc733b6e7179",
			"localId": "机房层屋面",
			"localName": "机房层屋面",
			"name": "机房层屋面",
			"netHeight": null,
			"nodeCode": null,
			"objType": "floor",
			"outline": [],
			"projectName": null,
			"skeletonLine": [],
			"spaceId": null
		}],
		"floorLocalId": null,
		"floorName": null,
		"groupId": null,
		"groupName": null,
		"iconType": null,
		"id": "Bd61011220109396782598344e14b546aaa58430fddd",
		"localId": "9909990007",
		"localName": "2#楼",
		"name": "2#楼",
		"nodeCode": null,
		"objType": "building",
		"outline": [],
		"skeletonLine": [],
		"spaceId": null
	},
	{
		"bimId": null,
		"bimLocation": null,
		"id":2,
		"buildDirectAngle": "0.0",
		"buildId": "Bd6101122010ef8c274593954a229d600dd9983955dc",
		"buildName": "2#楼外广场",
		"classCode": "building",
		"className": null,
		"floorId": null,
		"floorList": [
			{
				"area": "17175.50",
				"bimId": null,
				"bimIdPre": "Pj9909990007Fl61011220104d04e64160f2455f86c8b71b4218fa22",
				"bimLocation": null,
				"buildingName": "2#楼外广场",
				"classCode": "floor",
				"className": null,
				"floorElevation": "0.00",
				"floorId": null,
				"floorLocalId": null,
				"floorMap": "0eb8928df1f6464fa845338732bfcc0d.jsonz",
				"floorName": null,
				"floorSequenceID": 1,
				"floorType": "99",
				"groupId": null,
				"groupName": null,
				"height": "6.00",
				"iconType": null,
				"id": "Fl61011220104d04e64160f2455f86c8b71b4218fa22",
				"localId": "外广场",
				"localName": "外广场",
				"name": "外广场",
				"netHeight": null,
				"nodeCode": null,
				"objType": "floor",
				"outline": [],
				"projectName": null,
				"skeletonLine": [],
				"spaceId": null
			}
		],
		"floorLocalId": null,
		"floorName": null,
		"groupId": null,
		"groupName": null,
		"iconType": null,
		"id": "Bd6101122010ef8c274593954a229d600dd9983955dc",
		"localId": "990999000701",
		"localName": "2#楼外广场",
		"name": "2#楼外广场",
		"nodeCode": null,
		"objType": "building",
		"outline": [],
		"skeletonLine": [],
		"spaceId": null
	}
]
)

</script>
