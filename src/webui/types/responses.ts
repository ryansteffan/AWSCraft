import Instance from "./instances";

export interface ListInstancesResponse {
	success: boolean;
	message: string;
	instances: Instance[];
}

export interface MutationResponse {
	success: boolean;
	message: string;
}
