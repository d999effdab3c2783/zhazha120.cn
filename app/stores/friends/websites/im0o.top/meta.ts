import type { FriendWebsite } from '~/types/friend'

import logo from '~/stores/friends/websites/im0o.top/assets/logo.bin?url'

export default {
	description: '光阴如梦，昨日随风！',
	href: 'https://blog.im0o.top',
	logo,
	name: "Hello I'm 0o酱"
} as const satisfies FriendWebsite