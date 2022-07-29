<template>
	<m-popover content='我是提示文字'>
		<template #trigger>
			<m-button>Hover</m-button>
		</template>
	</m-popover>
	<m-popover content='我是提示文字' trigger='click'>
		<template #trigger>
			<m-button>Click</m-button>
		</template>
	</m-popover>
</template>