type User = {
	email: string;
	role: string;
};

const demoUsers: User[] = [
	{ email: "example@example.com", role: "Admin" },
	{ email: "user1@example.com", role: "User" },
	{ email: "user2@example.com", role: "User" },
];

export default function UsersOverview({
	users = demoUsers,
}: {
	users?: User[];
}) {
	const isPlaceholder = users === demoUsers;

	return (
		<div className="bg-black border-cyan-800 border-2 p-4 rounded-md text-white w-full">
			<div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
				<h2 className="text-xl font-bold underline">Users Overview</h2>
				{isPlaceholder && (
					<p className="text-sm text-amber-300">
						Showing placeholder records until the Cognito users API
						is wired.
					</p>
				)}
			</div>
			<div className="border-2 bg-blue-900 border-white p-4 rounded-md">
				<div className="flex gap-4 border-b-2 border-b-white font-bold text-center justify-around pb-2 mb-2">
					<div>Email</div>
					<div>Role</div>
				</div>
				<div className="flex flex-col gap-4 text-center justify-around">
					{users.map((user) => (
						<UserCard key={user.email} user={user} />
					))}
				</div>
			</div>
		</div>
	);
}

function UserCard({ user }: { user: User }) {
	return (
		<div className="flex gap-4 text-center justify-around border-2 border-white p-2 rounded-md">
			<div>{user.email}</div>
			<div>{user.role}</div>
		</div>
	);
}
