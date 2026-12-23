export const groups = {
	backend: '后端',
	editors: '开发工具',
	frontend: '前端',
	infrastructure: '基础设施',
	operations: '运维',
	toolchains: '工具链'
} as const satisfies Record<string, string>

export const levels = {
	core: ['精通', '核心攻坚'].join(' / '),
	know: ['掌握', '辅助开发'].join(' / '),
	used: ['熟练', '独立落地'].join(' / ')
} as const satisfies Record<string, string>