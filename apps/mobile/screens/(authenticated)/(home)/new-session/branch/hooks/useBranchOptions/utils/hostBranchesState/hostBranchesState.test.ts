import { expect, test } from "bun:test";
import { hostBranchesState } from "./hostBranchesState";

const notAsked = { isLoading: false, isLoadingError: false };

test("a host list that failed is a failure, not an empty branch list", () => {
	expect(
		hostBranchesState({
			hostKnown: false,
			hosts: { isPending: false, isLoadingError: true },
			branches: notAsked,
		}),
	).toEqual({ isLoading: false, failed: true });
});

test("a host missing from the loaded list does not load forever", () => {
	expect(
		hostBranchesState({
			hostKnown: false,
			hosts: { isPending: false, isLoadingError: false },
			branches: notAsked,
		}),
	).toEqual({ isLoading: false, failed: false });
});

test("a host that does not answer for its branches is a failure", () => {
	expect(
		hostBranchesState({
			hostKnown: true,
			hosts: { isPending: false, isLoadingError: false },
			branches: { isLoading: false, isLoadingError: true },
		}),
	).toEqual({ isLoading: false, failed: true });
});
