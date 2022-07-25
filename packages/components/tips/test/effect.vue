<template>
	<m-tips content='我是提示文字'>
		<template #trigger>
			<m-button>Dark</m-button>
		</template>
	</m-tips>
	<m-tips :effect='"light"' content='我是提示文字'>
		<template #trigger>
			<m-button>Light</m-button>
		</template>
	</m-tips>
</template>