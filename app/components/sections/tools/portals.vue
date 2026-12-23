<script lang="ts" setup>
	import type { ToolPortal } from '~/types/tool'

	import { useResponsive } from '~/composables/responsive'
	import { useToolsStore } from '~/stores/tools'
	import { generateKey } from '~/utils/identity'

	const toolsStore = useToolsStore()

	const { isMobile } = useResponsive()
</script>

<template>
	<n-card
		size="small"
		title="探索"
	>
		<n-flex
			class="n-button__patch"
			size="small"
			:vertical="isMobile"
		>
			<template
				v-for="{ icon, name, href } in toolsStore.portals as ToolPortal[]"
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