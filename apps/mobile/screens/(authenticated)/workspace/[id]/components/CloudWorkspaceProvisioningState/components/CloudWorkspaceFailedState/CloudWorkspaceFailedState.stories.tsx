import type { Meta, StoryObj } from "@storybook/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { View } from "react-native";
import type { CloudWorkspaceRow } from "@/hooks/useCloudWorkspaces";
import { CloudWorkspaceFailedState } from "./CloudWorkspaceFailedState";

const queryClient = new QueryClient();

const cloudRow = (overrides: Partial<CloudWorkspaceRow>) =>
	({
		id: "6f1c2a9e-4b7d-4e15-9a3c-2d8e5f0b7c41",
		name: "Fix relay reconnect",
		branch: "kiet/relay-reconnect",
		...overrides,
	}) as CloudWorkspaceRow;

const meta = {
	title: "workspace/CloudWorkspaceFailedState",
	component: CloudWorkspaceFailedState,
	parameters: { fullBleed: true },
	decorators: [
		(Story) => (
			<QueryClientProvider client={queryClient}>
				<View className="h-[520px] w-full">
					<Story />
				</View>
			</QueryClientProvider>
		),
	],
	args: { cloud: cloudRow({ failureReason: "create_failed" }) },
} satisfies Meta<typeof CloudWorkspaceFailedState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const CreateFailed: Story = {};

export const HostNotReady: Story = {
	args: { cloud: cloudRow({ failureReason: "host_not_ready" }) },
};

export const UsageLimit: Story = {
	args: { cloud: cloudRow({ failureReason: "usage_limit" }) },
};

export const NeedsPaidPlan: Story = {
	args: { cloud: cloudRow({ failureReason: "needs_paid_plan" }) },
};

/** Rows that failed before reasons were recorded. */
export const UnknownReason: Story = {
	args: { cloud: cloudRow({ failureReason: null }) },
};
