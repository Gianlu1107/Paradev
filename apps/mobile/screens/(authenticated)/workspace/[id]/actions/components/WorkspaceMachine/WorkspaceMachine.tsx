import {
	isAwakeCloudWorkspaceStatus,
	isLiveCloudWorkspaceStatus,
} from "@superset/shared/cloud-workspace-status";
import { useRouter } from "expo-router";
import type { CloudWorkspaceRow } from "@/hooks/useCloudWorkspaces";
import { useMachineSizeOptions } from "@/hooks/useMachineSizeOptions";
import { useMachineControls } from "../../../hooks/useMachineControls";
import { MachineActions } from "./components/MachineActions";

/** The controls of a cloud workspace's box; a box being made or gone has none. */
export function WorkspaceMachine({ cloud }: { cloud: CloudWorkspaceRow }) {
	const router = useRouter();
	const { options } = useMachineSizeOptions();
	const { busy, confirmSleep, confirmRestart } = useMachineControls(cloud.id);

	if (!isLiveCloudWorkspaceStatus(cloud.status)) return null;
	return (
		<MachineActions
			sizeName={
				options.find((option) => option.size === cloud.machineSize)?.name ??
				null
			}
			awake={isAwakeCloudWorkspaceStatus(cloud.status)}
			busy={busy}
			onResize={() =>
				router.push({
					pathname: "/(authenticated)/workspace/[id]/machine-size",
					params: { id: cloud.id },
				})
			}
			onRestart={() => confirmRestart(() => router.back())}
			onSleep={confirmSleep}
		/>
	);
}
