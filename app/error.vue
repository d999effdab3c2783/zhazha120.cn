<script setup lang="ts">
	import { isNuxtError } from '#app'
	import { definePageMeta } from '#app/composables/pages'

	defineProps<{
		readonly error: unknown
	}>()

	definePageMeta({
		title: '404'
	})
</script>

<template>
	<nuxt-layout name="app">
		<n-element class="utils__center--grid min-h-screen">
			<template v-if="isNuxtError(error) && error.status === 404">
				<sections-404 />
			</template>

			<template v-else>
				<app-error v-bind="$props" />
			</template>
		</n-element>
	</nuxt-layout>
</template>

<style scoped lang="scss">
	@use '~/styles/utils';
</style>