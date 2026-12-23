<script setup lang="ts">
	import type { RenderableText } from '~/types/render'

	import { isNil, isPlainObject, pick } from 'es-toolkit'

	import { generateKey } from '~/utils/identity'

	defineProps<{
		readonly items: RenderableText[]
	}>()

	defineOptions({
		inheritAttrs: false
	})
</script>

<template>
	<n-flex
		:size="0"
		vertical
	>
		<template
			v-for="item in items"
			:key="generateKey(item)"
		>
			<template v-if="isNil(item)">
				<n-text class="select-none">&nbsp;</n-text>
			</template>

			<template v-else>
				<n-text
					v-bind="{
						...$attrs,
						...(isPlainObject(item) ? pick(item, ['type', 'depth', 'class']) : {})
					}"
				>
					{{ isPlainObject(item) ? item.text : item }}
				</n-text>
			</template>
		</template>
	</n-flex>
</template>