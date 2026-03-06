import UsersOverview from "@/components/users-overview";

/**
 * The users page for the AWSCraft web UI. Allows for management of players.
 * @returns The users page component.
 */
export default function UsersPage() {
	return (
		<main className="p-4 space-y-4">
			<section className="rounded-xl border border-amber-700 bg-amber-950/40 px-4 py-3 text-sm text-amber-100">
				The Users view is still powered by placeholder data. The next
				implementation pass will replace this with a Cognito-backed
				admin listing.
			</section>
			<UsersOverview />
		</main>
	);
}
