<template>
	<div class="row">

		<div class="col-6">

			<draggable :list="list" item-key="name">
				<template #item="{ element }">
					<div class="list-group-item">
						{{ element.name }}
					</div>
				</template>
			</draggable>
		</div>

		<p>
		<div v-for="item of list">
			<span v-text="item.name"></span>
		</div>
		</p>
	</div>
</template>

<script lang="ts" setup>
import draggable from "vuedraggable";
import { ref } from "vue";

const list = ref([
	{ name: "John1111", id: 0 },
	{ name: "John2222", id: 1 },
	{ name: "John3333", id: 2 },
	{ name: "John4444", id: 3 },
	{ name: "Joao5555", id: 4 },
	{ name: "Jean6666", id: 5 }
]);

</script>
<style scoped>
.buttons {
	margin-top: 35px;
}

.ghost {
	opacity: 0.5;
	background: #c8ebfb;
}

.not-draggable {
	cursor: no-drop;
}
</style>