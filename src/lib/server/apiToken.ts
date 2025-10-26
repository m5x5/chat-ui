import { config } from "$lib/server/config";

export function getApiToken(
	locals: App.Locals | undefined,
	requestHeaders?: Headers
): string | undefined {
	// Check for custom API key from frontend
	if (requestHeaders) {
		const customApiKey = requestHeaders.get("X-Custom-API-Key");
		if (customApiKey) {
			return customApiKey;
		}
	}

	if (config.USE_USER_TOKEN === "true") {
		if (!locals?.token) {
			throw new Error("User token not found");
		}
		return locals.token;
	}
	return config.OPENAI_API_KEY || config.HF_TOKEN;
}

export function getApiProvider(requestHeaders?: Headers): string | undefined {
	// Check for custom API provider from frontend
	if (requestHeaders) {
		const customApiProvider = requestHeaders.get("X-Custom-API-Provider");
		if (customApiProvider) {
			return customApiProvider;
		}
	}
	return undefined;
}
