<script lang="ts" setup>
	import { colordx } from '@colordx/core'
	import { useThemeVars } from 'naive-ui'

	const themeVars = useThemeVars()

	const generateColor = (input: string) => {
		return colordx(input).alpha(1)
	}
</script>

<template>
	<n-element class="h-screen position-relative">
		<bits-dot-grid
			:active-color="generateColor(themeVars.primaryColor).toHex()"
			:base-color="generateColor(themeVars.baseColor).lighten(0.12).toHex()"
			class-name="size-full pointer-events-none position-(inset-0 absolute)"
		/>

		<n-element class="grid grid-(rows-3 place-items-center) size-full inset-0 position-absolute z-120">
			<sections-home-hero-profile class="grid-row-2" />
			<sections-home-hero-down-indicator class="grid-row-3" />
		</n-element>
	</n-element>
</template>