<script setup lang="ts">
	import { useResponsive } from '~/composables/responsive'
	import { useFurryStore } from '~/stores/furry'
	import { generateKey } from '~/utils/identity'

	const { isMobile } = useResponsive()

	const furryStore = useFurryStore()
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
				v-for="{ icon, name, href } in furryStore.portals"
				:key="generateKey(href)"
			>
				<custom-redirect
					#="{ aProps, redirect }"
					:href="href"
				>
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
				</custom-redirect>
			</template>
		</n-flex>
	</n-card>
</template>

<style lang="scss">
	@use '~/styles/patches';
</style>