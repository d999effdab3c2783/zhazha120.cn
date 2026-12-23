import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['主力开发', '稳定交付'].join(' / '),
	know: ['基础掌握', '脚本辅助'].join(' / '),
	used: ['独立编写', '项目落地'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.backend,
	items: [
		{
			href: 'https://php.net',
			icon: 'i-logos:php',
			level: levels.core,
			name: 'PHP'
		},
		{
			href: 'https://laravel.com',
			icon: 'i-logos:laravel',
			level: levels.core,
			name: 'Laravel'
		},
		{
			href: 'https://getcomposer.org',
			icon: 'i-logos:composer',
			level: levels.core,
			name: 'Composer'
		},
		{
			href: 'https://nodejs.org',
			icon: 'i-devicon:nodejs',
			level: levels.used,
			name: 'Node.js'
		},
		{
			href: 'https://java.com',
			icon: 'i-logos:java',
			level: levels.used,
			name: 'Java'
		},
		{
			href: 'https://go.dev',
			icon: 'i-logos:go',
			level: levels.used,
			name: 'Go'
		},
		{
			href: 'https://learn.microsoft.com/zh-cn/dotnet/csharp',
			icon: 'i-devicon:csharp',
			level: levels.know,
			name: 'C#'
		},
		{
			href: 'https://python.org',
			icon: 'i-logos:python',
			level: levels.know,
			name: 'Python'
		}
	] as const,
	sort: 3
} as const satisfies DevStack