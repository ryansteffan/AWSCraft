export default interface AuthState {
	isLoggedIn: boolean;
	refreshToken?: string;
	login: (authorizationCode: string) => Promise<void>;
	logout: () => void;
}
