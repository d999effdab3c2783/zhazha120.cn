<script setup lang="ts">
	import type { SupportChannel } from '~/types/support'

	import { generateKey } from '~/utils/identity'

	defineProps<{
		readonly items: SupportChannel[]
	}>()
</script>

<template>
	<n-tabs
		animated
		type="segment"
	>
		<template
			v-for="{ name, methods } in items"
			:key="generateKey(name)"
		>
			<n-tab-pane
				:name="name"
				:tab="name"
			>
				<n-flex
					size="small"
					vertical
				>
					<template
						v-for="methodItem in methods"
						:key="generateKey(methodItem)"
					>
						<n-card
							size="small"
							:title="methodItem.name"
						>
							<sections-support-methods :item="methodItem" />
						</n-card>
					</template>
				</n-flex>
			</n-tab-pane>
		</template>
	</n-tabs>
</template>