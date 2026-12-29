import { isNotNil, isPlainObject } from 'es-toolkit'
import { nanoid } from 'nanoid'

const objectMap = new WeakMap<object, string>()
const primitiveMap = new Map<string, string>()

export const generateKey = (value: unknown): string => {
	if (isPlainObject(value) && isNotNil(value)) {
		const cachedKey = objectMap.get(value)

		if (isNotNil(cachedKey)) {
			return cachedKey
		}

		const key = nanoid()
		objectMap.set(value, key)
		return key
	}

	const primitiveKey = [String(value), typeof value].join(':')
	const cachedKey = primitiveMap.get(primitiveKey)

	if (isNotNil(cachedKey)) {
		return cachedKey
	}

	const key = nanoid()
	primitiveMap.set(primitiveKey, key)
	return key
}