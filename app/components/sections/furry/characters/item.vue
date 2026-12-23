<script setup lang="ts">
	import type { FurryCharacterEntry } from '~/types/furry'

	import { clsx } from 'clsx'
	import { isNotNil } from 'es-toolkit'
	import { computed } from 'vue'

	import { useResponsive } from '~/composables/responsive'
	import { generateKey } from '~/utils/identity'

	defineProps<{
		readonly item: FurryCharacterEntry
	}>()

	const { isMobile } = useResponsive()

	const informationClassNames = computed(() => {
		return clsx(
			{
				'mt-4': isMobile.value
			},
			{
				'ml-2': !isMobile.value
			}
		)
	})
</script>

<template>
	<n-card size="small">
		<n-flex
			size="small"
			vertical
		>
			<n-split
				:key="generateKey(isMobile)"
				:default-size="0.2"
				:direction="isMobile ? 'vertical' : undefined"
			>
				<template #1>
					<sections-furry-characters-illustration :item="item" />
				</template>

				<template #2>
					<n-flex
						class="pl-2 flex-1 size-full"
						:class="informationClassNames"
						size="small"
						vertical
					>
						<n-flex
							size="large"
							vertical
						>
							<sections-furry-characters-title :item="item" />
							<sections-furry-characters-species :item="item" />
						</n-flex>

						<sections-furry-characters-description :item="item" />
					</n-flex>
				</template>
			</n-split>

			<slot name="extra" />
		</n-flex>

		<template
			v-if="isNotNil(item.owner)"
			#action
		>
			<sections-furry-characters-owner :item="item" />
		</template>
	</n-card>
</template>