<script setup lang="ts">
	import { sortBy } from 'es-toolkit'

	import { useResponsive } from '~/composables/responsive'
	import { useDevStore } from '~/stores/dev'
	import { generateKey } from '~/utils/identity'

	const devStore = useDevStore()

	const { isMobile } = useResponsive()

	devStore.loadStacks()
</script>

<template>
	<n-flex
		size="small"
		:vertical="isMobile"
	>
		<template
			v-for="item in sortBy(devStore.stacks, ['sort'])"
			:key="generateKey(item)"
		>
			<sections-dev-stacks-item :item="item" />
		</template>
	</n-flex>
</template>