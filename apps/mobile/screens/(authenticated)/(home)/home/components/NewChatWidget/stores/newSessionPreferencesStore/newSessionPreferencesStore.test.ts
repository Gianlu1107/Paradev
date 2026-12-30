import { expect, test } from "bun:test";
import { useNewSessionPreferencesStore } from "./newSessionPreferencesStore";

test("clearing the draft picks forgets the branch and the size, not the saved places", () => {
	const store = useNewSessionPreferencesStore.getState();
	store.setProject("cloud", "acme/web");
	store.setBaseBranch("release/2.0");
	store.setMachineSize("small");

	store.clearDraftPicks();

	expect(useNewSessionPreferencesStore.getState()).toMatchObject({
		baseBranch: null,
		machineSize: null,
		placeId: "cloud",
		projectByPlace: { cloud: "acme/web" },
	});
});
