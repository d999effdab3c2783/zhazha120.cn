<script setup lang="ts">
	import { navigateTo, useRouter } from '#app'

	const router = useRouter()

	const withHistory = history.length > 1

	const handleBack = async () => {
		if (withHistory) {
			router.back()
			return
		}

		await navigateTo({
			path: '/'
		})
	}
</script>

<template>
	<n-flex
		align="center"
		size="small"
		vertical
	>
		<sections-404-text>无内容</sections-404-text>

		<n-button
			class="mt-10"
			type="primary"
			@click="handleBack"
		>
			<template #icon>
				<template v-if="withHistory">
					<n-icon class="i-ant-design:rollback-outlined" />
				</template>

				<template v-else>
					<n-icon class="i-ant-design:home-outlined" />
				</template>
			</template>

			{{ withHistory ? '返回上一页' : '返回首页' }}
		</n-button>
	</n-flex>
</template>