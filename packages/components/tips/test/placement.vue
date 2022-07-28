<template>
	<div class='container'>
		<div class='top'>
			<m-tips :effect='"light"' content='我是提示文字' placement='top-start'>
				<template #trigger>
					<m-button>top-start</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='top'>
				<template #trigger>
					<m-button>top</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='top-end'>
				<template #trigger>
					<m-button>top-end</m-button>
				</template>
			</m-tips>
		</div>
		<div class='left'>
			<m-tips :effect='"light"' content='我是提示文字' placement='left-start'>
				<template #trigger>
					<m-button style='margin-top:32px'>left-start</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='left'>
				<template #trigger>
					<m-button style='margin-top:32px'>left</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='left-end'>
				<template #trigger>
					<m-button style='margin-top:32px'>left-end</m-button>
				</template>
			</m-tips>
		</div>
		<div class='right'>
			<m-tips
				:effect='"light"'
				content='我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字'
				placement='right-start'
			>
				<template #trigger>
					<m-button style='margin-top:32px'>right-start</m-button>
				</template>
			</m-tips>
			<m-tips
				:effect='"light"'
				content='我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字'
				placement='right'
			>
				<template #trigger>
					<m-button style='margin-top:32px'>right</m-button>
				</template>
			</m-tips>
			<m-tips
				:effect='"light"'
				content='我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字我是提示文字'
				placement='right-end'
			>
				<template #trigger>
					<m-button style='margin-top:32px'>right-end</m-button>
				</template>
			</m-tips>
		</div>
		<div class='bottom'>
			<m-tips :effect='"light"' content='我是提示文字' placement='bottom-start'>
				<template #trigger>
					<m-button>bottom-start</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='bottom'>
				<template #trigger>
					<m-button>bottom</m-button>
				</template>
			</m-tips>
			<m-tips :effect='"light"' content='我是提示文字' placement='bottom-end'>
				<template #trigger>
					<m-button>bottom-end</m-button>
				</template>
			</m-tips>
		</div>
	</div>
</template>

<style lang="less">
.container {
	margin: 0 auto;
	.top,
	.bottom {
		margin: 0 auto;
		width: 70%;
		display: flex;
		justify-content: space-around;
	}
	.bottom {
		width: 80%;
	}
	.left {
		height: 232px;
		float: left;
		width: 100px;
	}
	.right {
		height: 232px;
		float: right;
		text-align: right;
		width: 100px;
	}
}
</style>