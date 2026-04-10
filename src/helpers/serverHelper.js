import { getPort } from './enums/networkData'
import { fetchWithId } from './FileLoader'

const getServerState = () => {
	if (typeof window === 'undefined') {
		return null
	}
	return window.__bodymovinServerState || null
}

const ping = async() => {
	const serverState = getServerState()
	if (serverState && serverState.started === false) {
		return serverState.error || 'server-unavailable'
	}
	const response = await fetchWithId(`http://localhost:${getPort()}/ping/`);
	const textResponse = await response.text();
	return textResponse
}

export {
	ping
}
