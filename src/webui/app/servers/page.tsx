"use client";

import { useAuth } from "react-oidc-context";
import useSWR from "swr";

export default function ServersPage() {
	const auth = useAuth();

	return (
		<main className="p-4">
			<h1 className="text-2xl font-bold mb-4">Servers</h1>
		</main>
	);
}
