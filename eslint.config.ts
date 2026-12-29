import { createConfigForNuxt as defineConfig } from '@nuxt/eslint-config'
import unocss from '@unocss/eslint-config/flat'
import oxlint from 'eslint-plugin-oxlint'

import oxlintConfig from './oxlint.config'

export default defineConfig({
	features: {
		nuxt: {
			sortConfigKeys: true
		},
		standalone: true,
		typescript: true
	}
})
	.append({
		rules: {
			'vue/attributes-order': [
				'warn',
				{
					alphabetical: true,
					ignoreVBindObject: false
				}
			],
			'vue/block-order': 'error',
			'vue/multi-word-component-names': 'off',
			'vue/no-multiple-template-root': 'off',
			'vue/valid-template-root': 'off'
		}
	})
	.append([...oxlint.buildFromOxlintConfig(oxlintConfig), unocss])