import { addComponent, defineNuxtModule } from '@nuxt/kit'
import { isJSONArray, isNotNil, isPlainObject, isString, kebabCase, once } from 'es-toolkit'
import { access, mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

export default defineNuxtModule({
	meta: {
		name: 'vue-bits'
	},
	async setup(_, nuxt) {
		const cacheDir = resolve(nuxt.options.rootDir, 'node_modules/.cache/vue-bits')

		await mkdir(cacheDir, {
			recursive: true
		})

		await Promise.all(
			['DotGrid', 'ShapeGrid', 'FuzzyText'].map(async name => {
				const register = once(() => {
					addComponent({
						filePath,

						name: `Bits${name}`
					})
				})

				const kebabName = kebabCase(name)
				const filePath = resolve(cacheDir, `${kebabName}.vue`)

				try {
					await access(filePath)

					register()

					return
				} catch {
					//
				}

				const response = await fetch(`https://vue-bits.dev/r/${name}.json`)
				const data = await response.json()

				if (isPlainObject(data) && isNotNil(data.files) && isJSONArray(data.files) && data.files.length === 1) {
					const item = data.files[0]

					if (isPlainObject(item) && isNotNil(item.content) && isString(item.content)) {
						const code = item.content.replaceAll('prefers-reduced-motion: reduce', 'not all')

						await writeFile(filePath, code)

						register()
					}
				}
			})
		)
	}
})