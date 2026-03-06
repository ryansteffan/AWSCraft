import APIConfig from "@/types/apiConfig";

export let apiConfig: APIConfig;

export async function getAPIConfig(): Promise<APIConfig> {
	if (apiConfig) {
		console.log("Using cached API config");
		return apiConfig;
	}
	try {
		const response = await fetch("/api-config.json");
		if (!response.ok) {
			throw new Error(
				`Failed to fetch API config: ${response.statusText}`,
			);
		}
		apiConfig = await response.json();
		return apiConfig;
	} catch (error) {
		console.error("Error fetching auth config:", error);
		throw error;
	}
}
