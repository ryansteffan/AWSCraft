"use client";

import React from "react";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

/**
 * This component handles high level authentication logic across the application.
 * It checks for a user being logged in and if they are an admin.
 * Routes should do their own checks to be sure that users are authenticated as well
 * @param allowedPaths - An array of paths that should be accessible without authentication (e.g. callback and logout pages)
 * @returns The children components if the user is authenticated and has the required permissions, otherwise it shows an error message or redirects to login
 */
export default function AuthGateway({
	children,
	allowedPaths = [],
}: Readonly<{
	children: React.ReactNode;
	allowedPaths?: string[];
}>) {
	const auth = useAuth();
	const [error, setError] = React.useState<string | null>(null);
	const currentPath =
		typeof window !== "undefined" ? window.location.pathname : "";

	useEffect(() => {
		if (allowedPaths.includes(currentPath)) {
			return;
		}

		if (auth.isLoading) {
			return;
		}

		if (auth.error) {
			console.error("Authentication error:", auth.error);
			void (async function () {
				setError(
					"Authentication error: " +
						(auth.error?.message || "Unknown error"),
				);
			})();
			return;
		}

		if (!auth.isAuthenticated) {
			try {
				auth.signinRedirect();
			} catch (error) {
				console.error("Error during signin redirect:", error);
				void (async function () {
					setError(
						"Error during signin redirect: " +
							(error instanceof Error
								? error.message
								: String(error)),
					);
				})();
				return;
			}
		}
	}, [allowedPaths, auth, currentPath, setError]);

	useEffect(() => {
		if (auth.isAuthenticated) {
			const userGroups =
				(auth.user?.profile["cognito:groups"] as string[] | undefined) ?? [];
			if (!userGroups.includes("MinecraftAdminsGroup")) {
				setError(
					"Access denied: You do not have permission to view this page.",
				);
			} else {
				setError(null);
			}
		}
	}, [auth.isAuthenticated, auth.user?.profile]);

	if (error) {
		return (
			<div className="p-4 bg-red-500 border-red-600 border-2 text-white rounded-md w-2/3 mx-auto mt-10">
				{error}
			</div>
		);
	}

	return <>{children}</>;
}
