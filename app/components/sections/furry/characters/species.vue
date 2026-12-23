<script setup lang="ts">
	import type { FurryCharacter } from '~/types/furry'

	import { generateKey } from '~/utils/identity'

	defineProps<{
		readonly item: FurryCharacter
	}>()
</script>

<template>
	<n-flex size="small">
		<template
			v-for="{ name, percent } in item.species"
			:key="generateKey(name)"
		>
			<n-tag>{{ percent }}% {{ name }}</n-tag>
		</template>
	</n-flex>
</template>