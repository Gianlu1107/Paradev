/** The branch query waits for its host, so until the host is known the host list speaks for it. */
export function hostBranchesState({
	hostKnown,
	hosts,
	branches,
}: {
	hostKnown: boolean;
	hosts: { isPending: boolean; isLoadingError: boolean };
	branches: { isLoading: boolean; isLoadingError: boolean };
}): { isLoading: boolean; failed: boolean } {
	return hostKnown
		? { isLoading: branches.isLoading, failed: branches.isLoadingError }
		: { isLoading: hosts.isPending, failed: hosts.isLoadingError };
}
