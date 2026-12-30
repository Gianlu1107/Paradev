import { useBoxPressureStore } from "./stores/boxPressureStore";

/** The realtime hub says this workspace's box is close to not responding. */
export function useBoxOutOfMemory(workspaceId: string): boolean {
	return useBoxPressureStore(
		(state) => state.workspaces[workspaceId]?.level === "critical",
	);
}
