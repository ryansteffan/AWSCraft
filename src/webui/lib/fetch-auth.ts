import AuthConfig from "@/types/authConfig";

export let authConfig: AuthConfig;

export async function getAuthConfig(): Promise<AuthConfig> {
	if (authConfig) {
		console.log("Using cached auth config");
		return authConfig;
	}
	try {
		const response = await fetch("/auth-config.json");
		if (!response.ok) {
			throw new Error(
				`Failed to fetch auth config: ${response.statusText}`,
			);
		}
		authConfig = await response.json();
		console.log("Fetched auth config:");
		return authConfig;
	} catch (error) {
		console.error("Error fetching auth config:", error);
		throw error;
	}
}
