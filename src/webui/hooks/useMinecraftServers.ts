"use client";

import useAPIConfig from "@/hooks/useAPIConfig";
import { createAuthenticatedFetcher, fetchWithAccessToken } from "@/lib/swr";
import { ListInstancesResponse, MutationResponse } from "@/types/responses";
import { useMemo, useState } from "react";
import { useAuth } from "react-oidc-context";
import useSWR from "swr";

export default function useMinecraftServers() {
	const auth = useAuth();
	const apiConfig = useAPIConfig();
	const [startingInstanceId, setStartingInstanceId] = useState<string | null>(
		null,
	);
	const accessToken = auth.user?.id_token ?? auth.user?.access_token;
	const listEndpoint =
		apiConfig?.baseURL && accessToken
			? `${apiConfig.baseURL}/api/list-instances`
			: null;
	const authenticatedFetcher = useMemo(
		() => createAuthenticatedFetcher(accessToken),
		[accessToken],
	);
	const { data, error, isLoading, isValidating, mutate } =
		useSWR<ListInstancesResponse>(listEndpoint, authenticatedFetcher, {
			refreshInterval: 15000,
			revalidateOnFocus: true,
		});

	async function startServer(instanceId: string) {
		if (!apiConfig?.baseURL || !accessToken) {
			throw new Error("Authentication token unavailable.");
		}

		setStartingInstanceId(instanceId);
		try {
			await fetchWithAccessToken<MutationResponse>(
				`${apiConfig.baseURL}/api/start`,
				accessToken,
				{
					method: "POST",
					headers: {
						"Content-Type": "application/json",
					},
					body: JSON.stringify({ instanceId }),
				},
			);
			await mutate();
		} finally {
			setStartingInstanceId(null);
		}
	}

	return {
		auth,
		apiConfig,
		accessToken,
		instances: data?.instances ?? [],
		error,
		isLoading: Boolean(listEndpoint) && isLoading,
		isRefreshing: isValidating,
		isConfigLoading: !apiConfig,
		isMissingToken: !auth.isLoading && auth.isAuthenticated && !accessToken,
		message: data?.message,
		mutate,
		startServer,
		startingInstanceId,
	};
}
