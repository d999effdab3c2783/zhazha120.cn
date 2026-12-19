import { isNotNil } from 'es-toolkit'
import { toValue, watch } from 'vue'

import { defineNuxtPlugin, useHead, useRoute } from '#app'
import { useOwnerStore } from '~/stores/owner'

export default defineNuxtPlugin(() => {
	const route = useRoute()
	const ownerStore = useOwnerStore()

	useHead({
		link: [
			{
				href: ownerStore.avatar,
				rel: 'icon'
			}
		]
	})

	watch(
		route,
		newRoute => {
			if (isNotNil(newRoute.meta.title)) {
				const title = toValue(newRoute.meta.title)

				useHead({
					title: `${ownerStore.name} | ${title}`
				})

				return
			}

			useHead({
				title: ownerStore.name
			})
		},
		{
			immediate: true
		}
	)
})