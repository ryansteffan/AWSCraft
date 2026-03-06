"use client";

import useMinecraftServers from "@/hooks/useMinecraftServers";
import Instance from "@/types/instances";
import InstanceStatus from "@/types/instanceStatus";
import { useMemo, useState } from "react";

export default function ServersPage() {
	const {
		accessToken,
		auth,
		error,
		instances,
		isConfigLoading,
		isLoading,
		isMissingToken,
		isRefreshing,
		mutate,
		startServer,
		startingInstanceId,
	} = useMinecraftServers();
	const [actionError, setActionError] = useState<string | null>(null);
	const orderedInstances = useMemo(
		() =>
			[...instances].sort((left, right) =>
				left.name.localeCompare(right.name),
			),
		[instances],
	);

	async function handleStartServer(instanceId: string) {
		setActionError(null);
		try {
			await startServer(instanceId);
		} catch (startError) {
			setActionError(
				startError instanceof Error
					? startError.message
					: "Failed to start the selected server.",
			);
		}
	}

	const isBusy = auth.isLoading || isConfigLoading || isLoading;

	return (
		<main className="p-4 space-y-4">
			<section className="border border-cyan-800 rounded-xl bg-slate-950/70 p-4 md:p-6">
				<div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
					<div>
						<p className="text-cyan-300 text-sm uppercase tracking-[0.2em]">
							Server Control
						</p>
						<h1 className="text-3xl font-semibold text-white">
							Minecraft Instances
						</h1>
						<p className="mt-2 max-w-2xl text-sm text-slate-300">
							Monitor instance state, refresh the inventory, and
							start stopped servers without leaving the admin
							panel.
						</p>
					</div>
					<div className="flex items-center gap-3">
						<button
							className="rounded-lg border border-cyan-700 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-500 hover:bg-cyan-950 disabled:cursor-not-allowed disabled:opacity-60"
							disabled={isBusy || !accessToken}
							onClick={() => void mutate()}
						>
							{isRefreshing ? "Refreshing..." : "Refresh list"}
						</button>
					</div>
				</div>
			</section>

			{isMissingToken && (
				<Banner
					tone="error"
					message="Authentication token unavailable. Sign out and sign back in to continue."
				/>
			)}
			{actionError && <Banner tone="error" message={actionError} />}
			{error && <Banner tone="error" message={error.message} />}

			{isBusy ? (
				<div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
					{Array.from({ length: 3 }).map((_, index) => (
						<div
							className="min-h-52 animate-pulse rounded-xl border border-slate-800 bg-slate-950/60 p-5"
							key={index}
						/>
					))}
				</div>
			) : orderedInstances.length === 0 ? (
				<section className="rounded-xl border border-dashed border-slate-700 bg-slate-950/60 p-8 text-center text-slate-300">
					<p className="text-lg font-medium text-white">
						No Minecraft servers found.
					</p>
					<p className="mt-2 text-sm">
						Instances need the `IsMinecraftServer=true` tag before
						they will appear here.
					</p>
				</section>
			) : (
				<section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
					{orderedInstances.map((instance) => (
						<ServerCard
							instance={instance}
							isStarting={
								startingInstanceId === instance.instanceId
							}
							key={instance.instanceId}
							onStart={() =>
								void handleStartServer(instance.instanceId)
							}
						/>
					))}
				</section>
			)}
		</main>
	);
}

function Banner({ message, tone }: { message: string; tone: "error" }) {
	const className =
		tone === "error"
			? "border-red-700 bg-red-950/60 text-red-100"
			: "border-cyan-700 bg-cyan-950/60 text-cyan-100";

	return (
		<div className={`rounded-lg border px-4 py-3 text-sm ${className}`}>
			{message}
		</div>
	);
}

function ServerCard({
	instance,
	isStarting,
	onStart,
}: {
	instance: Instance;
	isStarting: boolean;
	onStart: () => void;
}) {
	const canStart = instance.status === "stopped";

	return (
		<article className="flex h-full flex-col rounded-xl border border-slate-800 bg-slate-950/70 p-5 text-slate-100 shadow-[0_12px_40px_rgba(8,15,31,0.25)]">
			<div className="flex items-start justify-between gap-3">
				<div>
					<p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
						{instance.instanceId}
					</p>
					<h2 className="mt-2 text-xl font-semibold text-white">
						{instance.name}
					</h2>
				</div>
				<StatusBadge status={instance.status} />
			</div>

			<p className="mt-3 text-sm leading-6 text-slate-300">
				{instance.description}
			</p>

			<dl className="mt-5 grid gap-3 text-sm text-slate-300">
				<DetailRow
					label="Public IP"
					value={instance.ipAddress ?? "Pending assignment"}
				/>
				<DetailRow
					label="Public DNS"
					value={instance.publicDNS || "Pending assignment"}
				/>
			</dl>

			<div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-800 pt-4">
				<p className="text-xs uppercase tracking-[0.18em] text-slate-500">
					{canStart ? "Ready to wake" : "Status managed by AWS"}
				</p>
				<button
					className="rounded-lg border border-cyan-700 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-500 hover:bg-cyan-950 disabled:cursor-not-allowed disabled:border-slate-700 disabled:text-slate-500"
					disabled={!canStart || isStarting}
					onClick={onStart}
				>
					{isStarting
						? "Starting..."
						: canStart
							? "Start server"
							: "Already active"}
				</button>
			</div>
		</article>
	);
}

function DetailRow({ label, value }: { label: string; value: string }) {
	return (
		<div className="flex items-center justify-between gap-4 rounded-lg border border-slate-800 bg-slate-900/60 px-3 py-2">
			<dt className="text-slate-500">{label}</dt>
			<dd className="text-right text-slate-200">{value}</dd>
		</div>
	);
}

function StatusBadge({ status }: { status: InstanceStatus }) {
	const tone = {
		pending: "border-amber-500/40 bg-amber-500/10 text-amber-200",
		running: "border-emerald-500/40 bg-emerald-500/10 text-emerald-200",
		"shutting-down":
			"border-orange-500/40 bg-orange-500/10 text-orange-200",
		stopping: "border-orange-500/40 bg-orange-500/10 text-orange-200",
		stopped: "border-slate-600 bg-slate-800/80 text-slate-200",
		terminated: "border-red-500/40 bg-red-500/10 text-red-200",
	}[status];

	return (
		<span
			className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${tone}`}
		>
			{status}
		</span>
	);
}
