<script lang="ts" setup>
	import { useResponsive } from '~/composables/responsive'
	import { useGameStore } from '~/stores/game'
	import { generateKey } from '~/utils/identity'

	const gameStore = useGameStore()

	const { isMobile } = useResponsive()
</script>

<template>
	<n-card
		size="small"
		title="闪电战 / Blitz | 时间线"
	>
		<n-scrollbar
			class="overscroll-contain"
			data-lenis-prevent-horizontal
			x-scrollable
		>
			<n-timeline :horizontal="!isMobile">
				<template
					v-for="{ score, archived_at } in gameStore.records.tetrio.blitzTimelines"
					:key="generateKey(score)"
				>
					<n-timeline-item
						:time="archived_at.toLocaleDateString()"
						type="warning"
					>
						{{ score }}
					</n-timeline-item>
				</template>
			</n-timeline>
		</n-scrollbar>
	</n-card>
</template>