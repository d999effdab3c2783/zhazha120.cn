import { toValue } from 'vue'

import { defineNuxtPlugin, useHead, useRouter } from '#app'
import { useOwnerStore } from '~/stores/owner'

export default defineNuxtPlugin(() => {
	const router = useRouter()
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

	router.afterEach(route => {
		const title = toValue(route.meta.title)

		useHead({
			title: `${ownerStore.name} | ${title}`
		})
	})
})