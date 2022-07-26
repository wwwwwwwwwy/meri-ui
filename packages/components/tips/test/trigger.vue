<template>
	<m-tips :effect='"light"' content='我是提示文字'>
		<template #trigger>
			<m-button>Hover</m-button>
		</template>
	</m-tips>
	<m-tips content='我是提示文字' :trigger='"click"'>
		<template #trigger>
			<m-button>Click</m-button>
		</template>
	</m-tips>
</template>