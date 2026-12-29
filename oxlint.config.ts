import { defineConfig } from 'oxlint'

export default defineConfig({
	categories: {
		correctness: 'error',
		nursery: 'allow',
		pedantic: 'allow',
		perf: 'warn',
		restriction: 'allow',
		style: 'allow',
		suspicious: 'error'
	},
	ignorePatterns: [
		'nuxt.config.ts' // eslint.config.ts:10
	],
	options: {
		typeAware: true,
		typeCheck: true
	},
	plugins: ['eslint', 'typescript', 'unicorn', 'oxc', 'import', 'jsdoc', 'node', 'promise', 'vue'],
	rules: {
		'arrow-body-style': ['warn', 'always'],
		curly: 'warn',
		'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
		'sort-imports': [
			'warn',
			{
				allowSeparatedGroups: true,
				ignoreDeclarationSort: true
			}
		],
		'sort-keys': ['warn']
	}
})