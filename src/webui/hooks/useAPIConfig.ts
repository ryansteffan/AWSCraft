import { getAPIConfig } from "@/lib/fetchAPI";
import APIConfig from "@/types/apiConfig";
import { useEffect, useState } from "react";

/**
 * Handles getting the API configuration from the server or cache.
 * @returns The API configuration or null if it's still loading.
 */
export default function useAPIConfig(): APIConfig | null {
	const [config, setConfig] = useState<APIConfig | null>(null);

	useEffect(() => {
		void (async () => {
			setConfig(await getAPIConfig());
		})();
	}, []);

	return config;
}
