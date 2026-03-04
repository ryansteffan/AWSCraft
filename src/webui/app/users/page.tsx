import UsersOverview from "@/components/users-overview";

/**
 * The users page for the AWSCraft web UI. Allows for management of players.
 * @returns The users page component.
 */
export default function UsersPage() {
	return (
		<main className="p-4">
			<UsersOverview />
		</main>
	);
}
