import type {
	BoxPressure,
	BoxPressureMessage,
} from "@superset/shared/box-pressure";
import { create } from "zustand";

interface BoxPressureStore {
	workspaces: Record<string, BoxPressure>;
	/** Kept while the box stays critical, forgotten when that ends. */
	dismissed: Record<string, true>;
	apply: (message: BoxPressureMessage) => void;
	dismiss: (workspaceId: string) => void;
	clear: () => void;
}

export const useBoxPressureStore = create<BoxPressureStore>()((set) => ({
	workspaces: {},
	dismissed: {},
	apply: (message) =>
		set((state) => {
			const workspaces = message.snapshot ? {} : { ...state.workspaces };
			for (const [workspaceId, pressure] of Object.entries(
				message.workspaces,
			)) {
				if (pressure) workspaces[workspaceId] = pressure;
				else delete workspaces[workspaceId];
			}
			const dismissed = Object.fromEntries(
				Object.entries(state.dismissed).filter(
					([workspaceId]) => workspaces[workspaceId]?.level === "critical",
				),
			);
			return { workspaces, dismissed };
		}),
	dismiss: (workspaceId) =>
		set((state) => ({
			dismissed: { ...state.dismissed, [workspaceId]: true },
		})),
	clear: () => set({ workspaces: {}, dismissed: {} }),
}));
