import Instance from "./instances";

export interface ListInstancesResponse {
	success: boolean;
	message: string;
	instances: Instance[];
}
