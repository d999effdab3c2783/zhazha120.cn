export default defineNuxtConfig({
	modules: [
		'@nuxt/scripts',
		'@unocss/nuxt',
		'@pinia/nuxt',
		'pinia-plugin-persistedstate/nuxt',
		'@vueuse/nuxt',
		'@vueuse/motion/nuxt',
		'lenis/nuxt'
	],
	$production: {
		scripts: {
			registry: {
				clarity: {
					id: 'oegssgxsei',
					trigger: 'onNuxtReady'
				}
			}
		}
	},
	ssr: false,
	imports: {
		autoImport: false
	},
	app: {
		head: {
			htmlAttrs: {
				lang: 'zh-CN'
			}
		},
		pageTransition: {
			appear: true,
			mode: 'out-in',
			name: 'v-page'
		}
	},
	css: [
		'@chinese-fonts/yozai/dist/Yozai-Medium/result.css',
		'@chinese-fonts/xiaolai/dist/Xiaolai/result.css',
		'~/styles/global.scss',
		'~/styles/transitions/page.scss'
	],
	compatibilityDate: 'latest'
})