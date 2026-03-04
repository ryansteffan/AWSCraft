"use client";

import { getAuthConfig } from "@/lib/fetchAuth";
import AuthConfig from "@/types/authConfig";
import React from "react";
import { AuthProvider } from "react-oidc-context";
import AuthGateway from "./auth-gateway";

/**
 * Providers component that wraps the application with necessary context providers, such as authentication. It fetches the authentication configuration and initializes the AuthProvider with it.
 * @param children The child components to be rendered within the providers.
 * @returns The providers component.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
	const [authConfigState, setAuthConfigState] = React.useState<
		AuthConfig | undefined
	>();

	React.useEffect(() => {
		if (!authConfigState) {
			getAuthConfig()
				.then((config) => {
					setAuthConfigState(config);
				})
				.catch((error) => {
					console.error("Failed to load auth config:", error);
				});
		}
	}, [authConfigState]);

	if (!authConfigState) {
		return (
			<div className="border-2 border-blue-600 bg-blue-500 text-white p-4 rounded-md w-fit mx-auto mt-10 text-center">
				Loading...
			</div>
		);
	}

	return (
		<AuthProvider {...authConfigState}>
			<AuthGateway allowedPaths={["/callback", "/logout"]}>
				{children}
			</AuthGateway>
		</AuthProvider>
	);
}
