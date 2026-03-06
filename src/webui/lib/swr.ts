interface APIResponseLike {
	message?: string;
}

function mergeHeaders(headers: HeadersInit | undefined, accessToken?: string) {
	const mergedHeaders = new Headers(headers);
	mergedHeaders.set("Accept", "application/json");

	if (accessToken) {
		mergedHeaders.set("Authorization", `Bearer ${accessToken}`);
	}

	return mergedHeaders;
}

export async function fetchJSON<T>(
	input: RequestInfo | URL,
	init?: RequestInit,
): Promise<T> {
	const response = await fetch(input, init);
	if (!response.ok) {
		let message = `Request failed with status ${response.status}`;

		try {
			const errorResponse = (await response.json()) as APIResponseLike;
			if (errorResponse.message) {
				message = errorResponse.message;
			}
		} catch {
			message = response.statusText || message;
		}

		throw new Error(message);
	}

	return (await response.json()) as T;
}

export function createAuthenticatedFetcher(accessToken?: string) {
	return function authenticatedFetcher<T>(
		input: RequestInfo | URL,
		init?: RequestInit,
	): Promise<T> {
		return fetchJSON<T>(input, {
			...init,
			headers: mergeHeaders(init?.headers, accessToken),
		});
	};
}

export function fetchWithAccessToken<T>(
	input: RequestInfo | URL,
	accessToken: string,
	init?: RequestInit,
): Promise<T> {
	return fetchJSON<T>(input, {
		...init,
		headers: mergeHeaders(init?.headers, accessToken),
	});
}
