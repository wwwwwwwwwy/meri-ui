<template>
	<m-tips content='我是默认传入的'>
		<template #trigger>
			<m-button>默认传入的</m-button>
		</template>
	</m-tips>
	<m-tips>
		<template #content>
			<div>我是插槽传入的</div>
		</template>
		<template #trigger>
			<m-button>插槽传入的</m-button>
		</template>
	</m-tips>
	<m-tips>
		<template #content>
			<div>
				<div class='text'>品质优先</div>
				<div>976485.3 kW</div>
			</div>
		</template>
		<template #trigger>
			<m-button>多行展示的</m-button>
		</template>
	</m-tips>
</template>
<style lang="less" scope>
.text {
	position: relative;
	padding-left: 16px;
	&::before {
		position: absolute;
		content: '';
		width: 8px;
		height: 8px;
		background: #ffc737;
		border-radius: 90px;
		top: 8px;
		left: 0px;
	}
}
</style>