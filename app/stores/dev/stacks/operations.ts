import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['主力使用', '环境维护'].join(' / '),
	know: ['概念了解', '辅助排查'].join(' / '),
	used: ['常规使用', '独立部署'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.operations,
	items: [
		{
			href: 'https://docker.com',
			icon: 'i-devicon:docker',
			level: levels.used,
			name: 'Docker'
		},
		{
			href: 'https://docs.docker.com/compose',
			icon: 'i-catppuccin:docker-compose',
			level: levels.used,
			name: 'Docker Compose'
		},
		{
			href: 'https://podman.io',
			icon: 'i-devicon:podman',
			level: levels.used,
			name: 'Podman'
		}
	] as const,
	sort: 5
} as const satisfies DevStack