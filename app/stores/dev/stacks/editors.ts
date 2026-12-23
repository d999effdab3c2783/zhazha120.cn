import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['长期主用', '高效编码'].join(' / '),
	know: ['基础操作', '常规辅助'].join(' / '),
	used: ['按栈切换', '独立配置'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.editors,
	items: [
		{
			href: 'https://zed.dev',
			icon: 'i-devicon:zed',
			level: levels.core,
			name: 'Zed'
		},
		{
			href: 'https://www.jetbrains.com/idea',
			icon: 'i-logos:intellij-idea',
			level: levels.core,
			name: 'IntelliJ IDEA'
		},
		{
			href: 'https://code.visualstudio.com',
			icon: 'i-logos:visual-studio-code',
			level: levels.core,
			name: 'Visual Studio Code'
		},
		{
			href: 'https://www.jetbrains.com/phpstorm',
			icon: 'i-logos:phpstorm',
			level: levels.used,
			name: 'PhpStorm'
		},
		{
			href: 'https://www.jetbrains.com/webstorm',
			icon: 'i-logos:webstorm',
			level: levels.used,
			name: 'WebStorm'
		},
		{
			href: 'https://www.jetbrains.com/goland',
			icon: 'i-logos:goland',
			level: levels.used,
			name: 'GoLand'
		},
		{
			href: 'https://visualstudio.com',
			icon: 'i-logos:visual-studio',
			level: levels.used,
			name: 'Visual Studio'
		},
		{
			href: 'https://www.jetbrains.com/rider',
			icon: 'i-logos:rider',
			level: levels.used,
			name: 'Rider'
		},
		{
			href: 'https://www.jetbrains.com/pycharm',
			icon: 'i-logos:pycharm',
			level: levels.used,
			name: 'PyCharm'
		}
	] as const,
	sort: 1
} as const satisfies DevStack