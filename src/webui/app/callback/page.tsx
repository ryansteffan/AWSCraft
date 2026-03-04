"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";

export default function CallbackPage() {
	const auth = useAuth();
	const router = useRouter();

	useEffect(() => {
		if (auth.isAuthenticated) {
			router.replace("/");
		}
	}, [auth.isAuthenticated, router]);

	return (
		<div className="border-2 border-blue-600 bg-blue-500 text-white p-4 rounded-md w-fit mx-auto mt-10 text-center">
			Completing sign-in...
		</div>
	);
}
