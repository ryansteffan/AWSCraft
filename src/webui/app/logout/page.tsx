"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "react-oidc-context";

export default function LogoutPage() {
	const router = useRouter();
	const auth = useAuth();

	useEffect(() => {
		if (auth.isAuthenticated) {
			void auth.signoutRedirect();
			return;
		}

		router.replace("/");
	}, [auth.isAuthenticated, auth, router]);

	return (
		<div className="border-2 border-blue-600 bg-blue-500 text-white p-4 rounded-md w-fit mx-auto mt-10 text-center">
			Signing out...
		</div>
	);
}
