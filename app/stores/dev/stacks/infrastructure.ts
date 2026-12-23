import type { DevStack } from '~/types/dev'

import { groups } from '~/stores/dev/stacks'

// @unocss-include

const levels = {
	core: ['高频配置', '独立维护'].join(' / '),
	know: ['按需了解', '辅助集成'].join(' / '),
	used: ['项目常用', '熟练操作'].join(' / ')
} as const satisfies Record<string, string>

export default {
	group: groups.infrastructure,
	items: [
		{
			href: 'https://mysql.com',
			icon: 'i-devicon:mysql',
			level: levels.used,
			name: 'MySQL'
		},
		{
			href: 'https://redis.io',
			icon: 'i-devicon:redis',
			level: levels.used,
			name: 'Redis'
		},
		{
			href: 'https://nginx.org',
			icon: 'i-devicon:nginx',
			level: levels.know,
			name: 'Nginx'
		},
		{
			href: 'https://httpd.apache.org',
			icon: 'i-devicon:apache',
			level: levels.know,
			name: 'Apache'
		},
		{
			href: 'https://caddyserver.com',
			icon: 'i-catppuccin:caddy',
			level: levels.know,
			name: 'Caddy'
		},
		{
			href: 'https://mariadb.org',
			icon: 'i-devicon:mariadb',
			level: levels.know,
			name: 'MariaDB'
		},
		{
			href: 'https://postgresql.org',
			icon: 'i-logos:postgresql',
			level: levels.know,
			name: 'PostgreSQL'
		},
		{
			href: 'https://memcached.org',
			icon: 'i-devicon:memcached',
			level: levels.know,
			name: 'Memcached'
		},
		{
			href: 'https://oplist.org',
			icon: 'i-custom:openlist',
			level: levels.know,
			name: 'OpenList'
		}
	] as const,
	sort: 4
} as const satisfies DevStack