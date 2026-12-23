<script lang="ts" setup>
	import type { OwnerBirthdayCongratulation } from '~/types/owner'

	import { generateKey } from '~/utils/identity'

	defineProps<{
		readonly items: OwnerBirthdayCongratulation[]
	}>()
</script>

<template>
	<n-card
		size="small"
		title="祝贺"
	>
		<n-flex
			align="center"
			size="small"
			vertical
		>
			<n-image-group>
				<template
					v-for="{ src } in items"
					:key="generateKey(src)"
				>
					<n-image
						class="[&>img]:w-full"
						:src="src"
					/>
				</template>
			</n-image-group>
		</n-flex>
	</n-card>
</template>