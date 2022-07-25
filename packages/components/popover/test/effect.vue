<template>
	<m-popover content='我是提示文字' placement='top-start' text='eeeeee'>
		<template #trigger>
			<m-button>Dark</m-button>
		</template>
	</m-popover>
	<m-popover :effect='"light"' content='我是提示文字'>
		<template #trigger>
			<m-button>Light</m-button>
		</template>
	</m-popover>
</template>