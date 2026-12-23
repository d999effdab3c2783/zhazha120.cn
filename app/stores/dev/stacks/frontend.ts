import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['高频主力', '快速实现'].join(' / '),
	know: ['语法熟悉', '按需查阅'].join(' / '),
	used: ['项目实践', '熟练应用'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.frontend,
	items: [
		{
			href: 'https://bun.sh',
			icon: 'i-devicon:bun',
			level: levels.core,
			name: 'Bun'
		},
		{
			href: 'https://typescriptlang.org',
			icon: 'i-devicon:typescript',
			level: levels.core,
			name: 'TypeScript'
		},
		{
			href: 'https://vitejs.dev',
			icon: 'i-logos:vitejs',
			level: levels.core,
			name: 'Vite'
		},
		{
			href: 'https://unocss.dev',
			icon: 'i-logos:unocss',
			level: levels.core,
			name: 'UnoCSS'
		},
		{
			href: 'https://vuejs.org',
			icon: 'i-logos:vue',
			level: levels.core,
			name: 'Vue'
		},
		{
			href: 'https://nuxt.com',
			icon: 'i-devicon:nuxtjs',
			level: levels.core,
			name: 'Nuxt'
		},
		{
			href: 'https://naiveui.com',
			icon: 'i-logos:naiveui',
			level: levels.core,
			name: 'Naive UI'
		},
		{
			href: 'https://pnpm.io',
			icon: 'i-logos:pnpm',
			level: levels.used,
			name: 'Pnpm'
		},
		{
			href: 'https://yarnpkg.com',
			icon: 'i-logos:yarn',
			level: levels.used,
			name: 'Yarn'
		},
		{
			href: 'https://react.dev',
			icon: 'i-logos:react',
			level: levels.used,
			name: 'React'
		},
		{
			href: 'https://sass-lang.com',
			icon: 'i-logos:sass',
			level: levels.used,
			name: 'Sass & Scss'
		},
		{
			href: 'https://tailwindcss.com',
			icon: 'i-devicon:tailwindcss',
			level: levels.used,
			name: 'TailwindCSS'
		}
	] as const,
	sort: 2
} as const satisfies DevStack