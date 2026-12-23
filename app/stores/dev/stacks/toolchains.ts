import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['日常高频', '规范使用'].join(' / '),
	know: ['基础认知', '简单配合'].join(' / '),
	used: ['项目使用', '常规操作'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.toolchains,
	items: [
		{
			href: 'https://git-scm.com',
			icon: 'i-devicon:git',
			level: levels.core,
			name: 'Git'
		},
		{
			href: 'https://apifox.com',
			icon: 'i-thesvg-color:apifox',
			level: levels.used,
			name: 'Apifox'
		},
		{
			href: 'https://commonmark.org',
			icon: 'i-devicon:markdown',
			level: levels.used,
			name: 'Markdown'
		},
		{
			href: 'https://mise.jdx.dev',
			icon: 'i-devicon:mise',
			level: levels.used,
			name: 'mise'
		},
		{
			href: 'https://github.com/features/actions',
			icon: 'i-devicon:githubactions',
			level: levels.used,
			name: 'GitHub Actions'
		}
	] as const,
	sort: 6
} as const satisfies DevStack