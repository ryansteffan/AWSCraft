"use client";

import useMinecraftServers from "@/hooks/useMinecraftServers";
import { useAuth } from "react-oidc-context";

/**
 * Home page for the AWSCraft web UI. Displays a welcome message and provides overview.
 * @returns The home page component.
 */
export default function Home() {
	const auth = useAuth();
	const {
		auth: serverAuth,
		error,
		instances,
		isConfigLoading,
		isLoading,
	} = useMinecraftServers();
	const username =
		(auth.user?.profile["cognito:username"] as string) || "Unknown User";
	const groups =
		(auth.user?.profile["cognito:groups"] as string[] | undefined) ?? [];
	const runningCount = instances.filter(
		(instance) => instance.status === "running",
	).length;
	const pendingCount = instances.filter(
		(instance) => instance.status === "pending",
	).length;
	const stoppedCount = instances.filter(
		(instance) => instance.status === "stopped",
	).length;
	const stats = [
		{
			label: "Tracked servers",
			value: String(instances.length),
			detail:
				isLoading || isConfigLoading
					? "Syncing inventory..."
					: "EC2 instances tagged for AWSCraft",
		},
		{
			label: "Running now",
			value: String(runningCount),
			detail:
				pendingCount > 0
					? `${pendingCount} still starting`
					: "Ready for players",
		},
		{
			label: "Stopped",
			value: String(stoppedCount),
			detail: "Can be started from the Servers page",
		},
		{
			label: "Admin groups",
			value: String(groups.length || 1),
			detail:
				groups.length > 0
					? groups.join(", ")
					: "Authenticated as AWSCraft admin",
		},
	];

	return (
		<main className="p-4 space-y-4">
			<section className="rounded-xl border border-cyan-800 bg-slate-950/70 p-4 md:p-6">
				<p className="text-cyan-300 text-sm uppercase tracking-[0.2em]">
					Command Deck
				</p>
				<h1 className="mt-2 text-3xl font-semibold text-white">
					Welcome back, {username}
				</h1>
				<p className="mt-3 max-w-3xl text-sm leading-6 text-slate-300">
					Use this dashboard to see how many Minecraft servers are
					available, which ones are already online, and where to jump
					next when a server needs attention.
				</p>
			</section>

			{serverAuth.isLoading || isLoading || isConfigLoading ? (
				<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
					{Array.from({ length: 4 }).map((_, index) => (
						<div
							className="min-h-32 animate-pulse rounded-xl border border-slate-800 bg-slate-950/60 p-5"
							key={index}
						/>
					))}
				</div>
			) : (
				<section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
					{stats.map((stat) => (
						<div
							className="rounded-xl border border-slate-800 bg-slate-950/70 p-5"
							key={stat.label}
						>
							<p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
								{stat.label}
							</p>
							<p className="mt-4 text-4xl font-semibold text-white">
								{stat.value}
							</p>
							<p className="mt-3 text-sm text-slate-400">
								{stat.detail}
							</p>
						</div>
					))}
				</section>
			)}

			<section className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
				<div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
					<div className="flex items-center justify-between gap-3">
						<h2 className="text-xl font-semibold text-white">
							Server pulse
						</h2>
						<span className="text-xs uppercase tracking-[0.2em] text-slate-500">
							Live from the Instances API
						</span>
					</div>
					{error ? (
						<p className="mt-4 rounded-lg border border-red-800 bg-red-950/50 px-4 py-3 text-sm text-red-100">
							{error.message}
						</p>
					) : instances.length === 0 ? (
						<p className="mt-4 text-sm text-slate-400">
							No tagged Minecraft instances are available yet.
						</p>
					) : (
						<div className="mt-4 space-y-3">
							{instances.slice(0, 4).map((instance) => (
								<div
									className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3"
									key={instance.instanceId}
								>
									<div>
										<p className="font-medium text-white">
											{instance.name}
										</p>
										<p className="text-sm text-slate-400">
											{instance.description}
										</p>
									</div>
									<p className="text-sm uppercase tracking-[0.18em] text-cyan-200">
										{instance.status}
									</p>
								</div>
							))}
						</div>
					)}
				</div>

				<div className="rounded-xl border border-slate-800 bg-slate-950/70 p-5">
					<h2 className="text-xl font-semibold text-white">
						Operator notes
					</h2>
					<ul className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
						<li>
							Use the Servers page to wake stopped hosts and
							refresh live state.
						</li>
						<li>
							The Users page is next in line for Cognito-backed
							data instead of demo records.
						</li>
						<li>
							Deploy-time config comes from Terraform, and local
							development can fall back to `NEXT_PUBLIC_` web UI
							settings.
						</li>
					</ul>
				</div>
			</section>
		</main>
	);
}
