import { beforeEach, expect, test } from "bun:test";
import type { BoxPressure } from "@superset/shared/box-pressure";
import { useBoxPressureStore } from "./boxPressureStore";

const critical: BoxPressure = {
	level: "critical",
	limitedBy: ["memory"],
	at: 1,
};

beforeEach(() => useBoxPressureStore.getState().clear());

test("a snapshot replaces the map and a change merges into it", () => {
	const { apply } = useBoxPressureStore.getState();
	apply({
		type: "box-pressure",
		snapshot: true,
		workspaces: { a: critical, b: critical },
	});
	apply({
		type: "box-pressure",
		snapshot: false,
		workspaces: { b: null, c: critical },
	});
	expect(Object.keys(useBoxPressureStore.getState().workspaces).sort()).toEqual(
		["a", "c"],
	);
	apply({ type: "box-pressure", snapshot: true, workspaces: {} });
	expect(useBoxPressureStore.getState().workspaces).toEqual({});
});

test("a dismissal survives a reconnect while the box is critical and ends with it", () => {
	const { apply, dismiss } = useBoxPressureStore.getState();
	apply({ type: "box-pressure", snapshot: true, workspaces: { a: critical } });
	dismiss("a");
	apply({ type: "box-pressure", snapshot: true, workspaces: { a: critical } });
	expect(useBoxPressureStore.getState().dismissed).toEqual({ a: true });
	apply({ type: "box-pressure", snapshot: false, workspaces: { a: null } });
	expect(useBoxPressureStore.getState().dismissed).toEqual({});
});
