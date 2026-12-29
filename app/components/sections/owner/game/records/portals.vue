<script lang="ts" setup>
	import type { GameRecordPortal } from '~/types/game'

	import { useResponsive } from '~/composables/responsive'
	import { useGameStore } from '~/stores/game'
	import { generateKey } from '~/utils/identity'

	withDefaults(
		defineProps<
			Partial<{
				readonly title: string
			}>
		>(),
		{
			title: () => {
				return '探索'
			}
		}
	)

	const gameStore = useGameStore()

	const { isMobile } = useResponsive()
</script>

<template>
	<n-card
		size="small"
		:title="title"
	>
		<n-flex
			class="n-button__patch"
			size="small"
			:vertical="isMobile"
		>
			<template
				v-for="{ icon, name, href } in gameStore.records.portals as GameRecordPortal[]"
				:key="generateKey(href)"
			>
				<custom-redirect :href="href">
					<template #default="{ aProps, redirect }">
						<n-button
							:block="isMobile"
							tag="a"
							v-bind="aProps"
							@click.prevent="redirect"
						>
							<template #icon>
								<n-icon :class="icon" />
							</template>

							{{ name }}
						</n-button>
					</template>
				</custom-redirect>
			</template>
		</n-flex>
	</n-card>
</template>

<style lang="scss">
	@use '~/styles/patches';
</style>