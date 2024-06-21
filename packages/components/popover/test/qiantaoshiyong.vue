<template>
	<m-popover trigger="click">
		<template #content>
			<m-popover trigger="click">
				<template #content>
					<m-popover content="三层" trigger="click">
						<span>点我打开第三层</span>
					</m-popover>
				</template>
				<span>点我打开第二层</span>
			</m-popover>
		</template>
		<m-button>click</m-button>
	</m-popover>
</template>

<script lang="ts" setup></script>
