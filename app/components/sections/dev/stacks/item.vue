<script setup lang="ts">
	import type { DevStack } from '~/types/dev'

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
</script>

<template>
	<n-card
		size="small"
		:title="item.name"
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

			<transition-group
				appear
				name="v-fade"
			>
				<template
					v-for="{ icon, name, href } in items"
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

		<template #footer>
			<n-flex
				:justify="isMobile ? 'center' : undefined"
				:size="0"
			>
				<n-text
					class="text-[.8em]"
					:depth="3"
				>
					仅供参考 不代表真实水平
				</n-text>
			</n-flex>
		</template>
	</n-card>
</template>

<style lang="scss">
	@use '~/styles/patches';
	@use '~/styles/transitions/fade';
</style>