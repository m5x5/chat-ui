import { browser } from "$app/environment";
import { writable } from "svelte/store";

export type ApiConfig = {
	apiKey: string;
	apiProvider: string;
	enabled: boolean;
};

const defaultConfig: ApiConfig = {
	apiKey: "",
	apiProvider: "",
	enabled: false,
};

function createApiConfigStore() {
	// Load initial value from localStorage
	const stored = browser ? localStorage.getItem("apiConfig") : null;
	const initial: ApiConfig = stored ? JSON.parse(stored) : defaultConfig;

	const { subscribe, set, update } = writable<ApiConfig>(initial);

	return {
		subscribe,
		set: (value: ApiConfig) => {
			if (browser) {
				localStorage.setItem("apiConfig", JSON.stringify(value));
			}
			set(value);
		},
		update: (fn: (value: ApiConfig) => ApiConfig) => {
			update((current) => {
				const newValue = fn(current);
				if (browser) {
					localStorage.setItem("apiConfig", JSON.stringify(newValue));
				}
				return newValue;
			});
		},
		reset: () => {
			if (browser) {
				localStorage.removeItem("apiConfig");
			}
			set(defaultConfig);
		},
	};
}

export const apiConfig = createApiConfigStore();
