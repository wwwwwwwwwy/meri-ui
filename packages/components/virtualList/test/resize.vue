<template>
	<div style="width: 100%">
		<m-virtual-list style="max-height: 240px" :item-size="42" :items="items" item-resizable>
			<template #default="{ item, index }">
				<div :key="item.key">
					<div class="item" style="padding: 8px;">
						<img class="avatar" :src="item.avatar" alt="" />
						<span> {{ index }} - {{ item.message }}</span>
					</div>
				</div>
			</template>
		</m-virtual-list>
	</div>
</template>

<script setup>
const avatars = [
	'https://coding-net-production-static-ci.codehub.cn/43de9922-b359-49c8-bfb8-d918b0cce2fc.jpg?imageView2/1/w/0/h/0',
	'https://coding-net-production-static-ci.codehub.cn/00931aa3-380c-4652-8a75-75e2ce55a1b1.png?imageMogr2/cut/554x554x4x0',
	'https://coding-net-production-static-ci.codehub.cn/80e29e0c-3c58-4660-9c39-104b6eee1906.png?imageMogr2/cut/496x496x0x0',
	'https://coding-net-production-static-ci.codehub.cn/3e617825-5384-4eab-8a4e-b7faa48c67ad.png?imageMogr2/cut/200x200x0x0',
	'https://coding-net-production-static-ci.codehub.cn/c5e22dfb-69cb-496c-95bf-1d2f39074a16.png?imageMogr2/cut/800x800x0x0',
	'https://coding-net-production-static-ci.codehub.cn/da2d370d-0c0a-49f1-a999-e15d02a850d5.png?imageMogr2/cut/288x288x0x0',
	'https://coding-net-production-static-ci.codehub.cn/af171dcb-b579-42e0-8f97-53281e47cb7d.png?imageMogr2/cut/578x578x0x0'
]

const messages = [
	'“落霞与孤鹜齐飞，秋水共长天一色。”—— 王勃《滕王阁序》。',
	'“问君能有几多愁？恰似一江春水向东流。”—— 李煜《虞美人・春花秋月何时了》。李煜以水喻愁，将无形的愁绪具象化，如那滔滔不绝、奔腾不息的一江春水，永无尽头。深切地表达出他亡国后的愁苦与悔恨，情感浓烈而深沉，以其独特的感染力触动着读者的心灵，使人们能深切感受到他内心无尽的悲怆，在诗词史上成为表达愁情的经典之笔，引发无数人对命运无常和家国变迁的感慨。',
	'“长风破浪会有时，直挂云帆济沧海。”—— 李白《行路难・其一》。诗人在仕途不顺、遭遇困境之际，仍坚信总有一天能乘风破浪，扬起高帆渡过茫茫大海。',
	'“千磨万击还坚劲，任尔东西南北风。”—— 郑燮《竹石》。此句描绘了竹子在经历无数次磨难与打击后依然坚韧不拔，无论何种方向的风都无法使其屈服。诗人以竹自喻，托物言志，展现出自己坚守高洁品性、不屈不挠的精神品质',
	'“纸上得来终觉浅，绝知此事要躬行。”—— 陆游《冬夜读书示子聿》。陆游强调仅仅从书本上获取知识是不够的，还需要亲身去实践、去体验，才能真正深刻地理解事物。这一名句揭示了理论与实践相结合的重要性，告诫人们不能只停留在书本知识的学习，要积极投身于实践活动，在实践中检验和深化所学知识，培养实际操作能力和解决问题的能力，避免成为只会纸上谈兵的书呆子，对教育、学习以及人们自我提升等方面都有着极为重要的指导意义。'
]

const items = Array.from({ length: 10000 }, (_, i) => ({
	key: `${i}`,
	value: i,
	avatar: avatars[i % avatars.length],
	message: messages[Math.floor(Math.random() * messages.length)]
}))
</script>

<style scoped>
.item {
	display: flex;
	align-items: flex-start;
}
.avatar {
	width: 28px;
	height: 28px;
	border-radius: 50%;
	margin-right: 10px;
}
</style>
