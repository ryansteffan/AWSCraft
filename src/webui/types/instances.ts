import InstanceStatus from "./instanceStatus";

export default interface Instance {
	instanceId: string;
	name: string;
	description: string;
	status: InstanceStatus;
	ipAddress: string | undefined;
	publicDNS: string | undefined;
}
