"use client";

import { getAuthConfig } from "@/lib/fetchAuth";
import Link from "next/link";
import { SignoutRedirectArgs } from "oidc-client-ts";
import { useAuth } from "react-oidc-context";

/**
 * Header component for the AWSCraft web UI. Displays the application title and navigation links.
 * @returns The header component.
 */
export default function Header() {
	const auth = useAuth();

	const handleLogout = async () => {
		if (auth.isAuthenticated) {
			const config = await getAuthConfig();
			const clientId = config.client_id;
			const logoutUri = config.post_logout_redirect_uri;
			const cognitoDomain = config.authority;
			window.location.href = `${cognitoDomain}/logout?client_id=${clientId}&logout_uri=${encodeURIComponent(logoutUri)}`;
		}
	};

	return (
		<Navigation>
			<Title />
			<div className="border border-cyan-500 rounded-md p-2 pl-3 pr-3 flex gap-8">
				<NavigationItem href="/" label="Home" />
				<NavigationItem href="/servers" label="Servers" />
				<NavigationItem href="/users" label="Users" />
			</div>
			<LogoutButton onClick={handleLogout} />
		</Navigation>
	);
}

/**
 * Navigation component that wraps the header content. Provides styling for the navigation bar.
 * @param children The child components to be rendered within the navigation bar.
 * @returns The navigation component.
 */
function Navigation({ children }: { children: React.ReactNode }) {
	return (
		<nav>
			<ul className="flex items-center border-white border shadow-xl shadow-blue-950 rounded-md ml-3 mr-3 mt-2 p-2 gap-4">
				{children}
			</ul>
		</nav>
	);
}

/**
 * Title component that displays the application name in the header.
 * @returns The title component.
 */
function Title() {
	return (
		<>
			<li>
				<h1 className="text-2xl font-bold mr-5 ml-2">AWSCraft</h1>
			</li>
		</>
	);
}

/**
 * Navigation item component that represents a single link in the navigation bar.
 * @param href The URL the navigation item links to.
 * @param label The text label for the navigation item.
 * @returns The navigation item component.
 */
function NavigationItem({ href, label }: { href: string; label: string }) {
	return (
		<>
			<li className="hover:text-blue-500 transition-colors duration-200 underline underline-offset-4">
				<Link href={href}>{label}</Link>
			</li>
		</>
	);
}

/**
 * Logout button component that allows the user to sign out.
 * @param onClick The function to call when the button is clicked.
 * @returns The logout button component.
 */
function LogoutButton({ onClick }: { onClick?: () => void }) {
	return (
		<li className="ml-auto mr-2">
			<button
				className="bg-blue-700 border-blue-600 border rounded-md p-1 hover:bg-blue-600 hover:border-blue-500 transition-colors duration-200"
				onClick={onClick}
			>
				Logout
			</button>
		</li>
	);
}
