import type { Meta, StoryObj } from "@storybook/react-native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { View } from "react-native";
import { action } from "storybook/actions";
import type { CloudWorkspaceRow } from "@/hooks/useCloudWorkspaces";
import { CloudWorkspaceOutOfMemoryState } from "./CloudWorkspaceOutOfMemoryState";

const queryClient = new QueryClient();

const cloudRow = (overrides: Partial<CloudWorkspaceRow>) =>
	({
		id: "6f1c2a9e-4b7d-4e15-9a3c-2d8e5f0b7c41",
		name: "Fix relay reconnect",
		branch: "kiet/relay-reconnect",
		...overrides,
	}) as CloudWorkspaceRow;

const meta = {
	title: "workspace/CloudWorkspaceOutOfMemoryState",
	component: CloudWorkspaceOutOfMemoryState,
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
	args: { cloud: cloudRow({}), onRetry: action("retry"), retrying: false },
} satisfies Meta<typeof CloudWorkspaceOutOfMemoryState>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Retrying: Story = { args: { retrying: true } };
