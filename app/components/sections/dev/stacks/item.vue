<script setup lang="ts">
	import type { DevStack } from '~/types/dev'

	import { groupBy } from 'es-toolkit'
	import { computed, toValue } from 'vue'
	import { shallowRef } from 'vue'

	import { useArrayFilter } from '~/composables/filter'
	import { useResponsive } from '~/composables/responsive'
	import { generateKey } from '~/utils/identity'

	const props = defineProps<{
		readonly item: DevStack
	}>()

	const showItemsFilter = shallowRef(false)

	const { isMobile } = useResponsive()

	const itemsFilter = useArrayFilter(props.item.items)

	const items = computed(() => {
		if (!showItemsFilter.value) {
			return toValue(itemsFilter.input)
		}

		return itemsFilter.output.value
	})

	const groupedLevels = computed(() => {
		return groupBy(items.value, item => {
			return item.level
		})
	})
</script>

<template>
	<n-card
		size="small"
		:title="item.group"
	>
		<template #header-extra>
			<n-button
				text
				type="primary"
				@click="showItemsFilter = !showItemsFilter"
			>
				过滤
			</n-button>
		</template>

		<n-flex
			size="small"
			:vertical="isMobile"
		>
			<n-collapse-transition :show="showItemsFilter">
				<custom-shared-filter-input :filter="itemsFilter" />
			</n-collapse-transition>

			<n-grid
				class="!gap-4"
				:cols="isMobile ? 1 : Object.entries(groupedLevels).length"
			>
				<template
					v-for="(levelItems, level) in groupedLevels"
					:key="generateKey(level)"
				>
					<n-grid-item>
						<n-flex
							size="small"
							vertical
						>
							<n-text
								class="text-[.8em]"
								:depth="3"
								>{{ level }}</n-text
							>

							<n-flex
								size="small"
								:vertical="isMobile"
							>
								<transition-group
									appear
									name="v-fade"
								>
									<template
										v-for="{ icon, name, href } in levelItems"
										:key="generateKey(name)"
									>
										<n-element
											class="n-button__patch"
											:style="{ '--v-fade-leave-duration': 0 }"
										>
											<custom-redirect
												#="{ aProps, redirect }"
												:href="href"
											>
												<n-button
													:block="isMobile"
													secondary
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
										</n-element>
									</template>
								</transition-group>
							</n-flex>
						</n-flex>
					</n-grid-item>
				</template>
			</n-grid>
		</n-flex>
	</n-card>
</template>

<style lang="scss">
	@use '~/styles/patches';
	@use '~/styles/transitions/fade';
</style>