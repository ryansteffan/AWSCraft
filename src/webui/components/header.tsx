"use client";

import Link from "next/link";

export default function Header() {
	return (
		<Navigation>
			<Title />
			<div className="border border-cyan-500 rounded-md p-2 pl-3 pr-3 flex gap-8">
				<NavigationItem href="/" label="Home" />
				<NavigationItem href="/servers" label="Servers" />
				<NavigationItem href="/users" label="Users" />
				<NavigationItem href="/settings" label="Settings" />
			</div>
			<LogoutButton onClick={() => console.log("Logout pressed")} />
		</Navigation>
	);
}

function Navigation({ children }: { children: React.ReactNode }) {
	return (
		<nav>
			<ul className="flex items-center border-white border shadow-2xl shadow-blue-950 rounded-md ml-3 mr-3 mt-2 p-2 gap-4">
				{children}
			</ul>
		</nav>
	);
}

function Title() {
	return (
		<>
			<li>
				<h1 className="text-2xl font-bold mr-5 ml-2">AWSCraft</h1>
			</li>
		</>
	);
}

function NavigationItem({ href, label }: { href: string; label: string }) {
	return (
		<>
			<li className="hover:text-blue-500 transition-colors duration-200 underline underline-offset-4">
				<Link href={href}>{label}</Link>
			</li>
		</>
	);
}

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
