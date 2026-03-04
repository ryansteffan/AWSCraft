"use client";

import React from "react";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export default function AuthGateway({
	children,
	allowedPaths = [],
}: Readonly<{
	children: React.ReactNode;
	allowedPaths?: string[];
}>) {
	const auth = useAuth();
	const [error, setError] = React.useState<string | null>(null);
	const currentPath = window.location.pathname || "";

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

	if (error) {
		return (
			<div className="p-4 bg-red-500 border-red-600 border-2 text-white rounded-md w-2/3 mx-auto mt-10">
				{error}
			</div>
		);
	}

	return <>{children}</>;
}
