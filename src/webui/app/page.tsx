"use client";

import { useAuth } from "react-oidc-context";

/**
 * Home page for the AWSCraft web UI. Displays a welcome message and provides overview.
 * @returns The home page component.
 */
export default function Home() {
	const auth = useAuth();
	const username =
		(auth.user?.profile["cognito:username"] as string) || "Unknown User";

	console.log("Authenticated user:", auth.user);

	return (
		<>
			<h1 className="mt-4 text-2xl ml-4 pl-2 pr-2 font-bold text-white border-2 border-cyan-800 rounded-md w-fit">
				Welcome, {username}!
			</h1>
			<div className="p-4 grid gap-2 mt-2 grid-cols-1 lg:grid-cols-2"></div>
		</>
	);
}
