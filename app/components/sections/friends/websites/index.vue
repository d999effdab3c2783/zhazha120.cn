<script lang="ts" setup>
	import { useResponsive } from '~/composables/responsive'
	import { useFriendsStore } from '~/stores/friends'
	import { generateKey } from '~/utils/identity'

	const friendsStore = useFriendsStore()

	const { isMobile } = useResponsive()

	friendsStore.loadWebsites()
</script>

<template>
	<n-grid
		class="!gap-2"
		:cols="isMobile ? 1 : 2"
	>
		<template
			v-for="item in friendsStore.websites"
			:key="generateKey(item)"
		>
			<n-grid-item>
				<sections-friends-websites-item :item="item" />
			</n-grid-item>
		</template>
	</n-grid>
</template>

<style lang="scss">
	@use '~/styles/patches';
</style>