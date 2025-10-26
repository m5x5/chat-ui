<script lang="ts">
	import { apiConfig } from "$lib/stores/apiConfig";
	import Switch from "$lib/components/Switch.svelte";
	import CarbonInformation from "~icons/carbon/information";

	let localApiKey = $state($apiConfig.apiKey);
	let localApiProvider = $state($apiConfig.apiProvider);
	let localEnabled = $state($apiConfig.enabled);

	let showApiKey = $state(false);
	let savedNotification = $state(false);

	function handleSave() {
		apiConfig.set({
			apiKey: localApiKey,
			apiProvider: localApiProvider,
			enabled: localEnabled,
		});

		savedNotification = true;
		setTimeout(() => {
			savedNotification = false;
		}, 3000);
	}

	function handleReset() {
		if (confirm("Are you sure you want to reset your API configuration?")) {
			apiConfig.reset();
			localApiKey = "";
			localApiProvider = "";
			localEnabled = false;
		}
	}
</script>

<div class="flex w-full flex-col gap-4">
	<h2 class="text-center text-lg font-semibold text-gray-800 dark:text-gray-200 md:text-left">
		API Configuration
	</h2>

	<div
		class="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm dark:border-blue-800 dark:bg-blue-900/20"
	>
		<div class="flex items-start gap-2">
			<CarbonInformation class="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400" />
			<div class="text-blue-800 dark:text-blue-200">
				<p class="font-medium">Custom API Configuration</p>
				<p class="mt-1 text-xs text-blue-700 dark:text-blue-300">
					Configure your own API key and provider endpoint. When enabled, your requests will use
					these credentials instead of the server defaults.
				</p>
			</div>
		</div>
	</div>

	{#if savedNotification}
		<div
			class="rounded-lg border border-green-200 bg-green-50 px-3 py-2 text-sm font-medium text-green-800 dark:border-green-800 dark:bg-green-900/20 dark:text-green-200"
		>
			Configuration saved successfully!
		</div>
	{/if}

	<div
		class="rounded-xl border border-gray-200 bg-white px-3 shadow-sm dark:border-gray-700 dark:bg-gray-800"
	>
		<div class="divide-y divide-gray-200 dark:divide-gray-700">
			<!-- Enable/Disable -->
			<div class="flex items-start justify-between py-3">
				<div>
					<div class="text-[13px] font-medium text-gray-800 dark:text-gray-200">
						Enable custom API
					</div>
					<p class="text-[12px] text-gray-500 dark:text-gray-400">
						Use your own API key and provider endpoint.
					</p>
				</div>
				<Switch name="enableCustomApi" bind:checked={localEnabled} />
			</div>

			<!-- API Provider -->
			<div class="py-3">
				<label for="apiProvider" class="block">
					<div class="mb-2 text-[13px] font-medium text-gray-800 dark:text-gray-200">
						API Provider URL
					</div>
					<input
						id="apiProvider"
						type="url"
						bind:value={localApiProvider}
						disabled={!localEnabled}
						placeholder="https://api.openai.com/v1"
						class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-400 dark:disabled:bg-gray-800"
					/>
					<p class="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
						OpenAI-compatible API endpoint (e.g., OpenAI, Anthropic, Together AI, etc.)
					</p>
				</label>
			</div>

			<!-- API Key -->
			<div class="py-3">
				<label for="apiKey" class="block">
					<div class="mb-2 text-[13px] font-medium text-gray-800 dark:text-gray-200">
						API Key
					</div>
					<div class="relative">
						<input
							id="apiKey"
							type={showApiKey ? "text" : "password"}
							bind:value={localApiKey}
							disabled={!localEnabled}
							placeholder="sk-..."
							class="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 pr-20 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500 dark:border-gray-600 dark:bg-gray-700 dark:text-gray-100 dark:placeholder:text-gray-500 dark:focus:border-blue-400 dark:disabled:bg-gray-800"
						/>
						<button
							type="button"
							onclick={() => (showApiKey = !showApiKey)}
							disabled={!localEnabled}
							class="absolute right-2 top-1/2 -translate-y-1/2 rounded px-2 py-1 text-[11px] font-medium text-gray-600 hover:bg-gray-100 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-600 dark:hover:text-gray-100"
						>
							{showApiKey ? "Hide" : "Show"}
						</button>
					</div>
					<p class="mt-1 text-[11px] text-gray-500 dark:text-gray-400">
						Your API key is stored locally in your browser and never sent to our servers.
					</p>
				</label>
			</div>
		</div>
	</div>

	<!-- Action Buttons -->
	<div class="flex gap-3">
		<button
			type="button"
			onclick={handleSave}
			class="flex-1 rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200"
		>
			Save Configuration
		</button>
		<button
			type="button"
			onclick={handleReset}
			class="rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700"
		>
			Reset
		</button>
	</div>

	<!-- Additional Info -->
	<div class="mt-4 rounded-lg border border-gray-200 bg-gray-50 p-3 dark:border-gray-700 dark:bg-gray-800/50">
		<p class="text-xs font-medium text-gray-700 dark:text-gray-300">Provider Examples:</p>
		<ul class="mt-2 space-y-1 text-[11px] text-gray-600 dark:text-gray-400">
			<li><strong>OpenAI:</strong> https://api.openai.com/v1</li>
			<li><strong>Together AI:</strong> https://api.together.xyz/v1</li>
			<li><strong>Anthropic (via proxy):</strong> https://your-proxy.com/v1</li>
			<li><strong>Local:</strong> http://localhost:1234/v1</li>
		</ul>
	</div>
</div>
