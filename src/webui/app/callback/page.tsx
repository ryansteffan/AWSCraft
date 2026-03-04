"use client";

import { useRouter } from "next/navigation";
import { useAuth } from "react-oidc-context";

export default function CallbackPage() {
	const auth = useAuth();
	const router = useRouter();

	if (auth.isAuthenticated) {
		router.push("/");
	}
}
