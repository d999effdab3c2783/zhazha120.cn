import { defineNuxtPlugin, useHead } from '#app'
import { useOwnerStore } from '~/stores/owner'

export default defineNuxtPlugin(() => {
	const ownerStore = useOwnerStore()

	useHead({
		link: [
			{
				href: ownerStore.avatar,
				rel: 'icon'
			}
		],
		title: ownerStore.name
	})
})