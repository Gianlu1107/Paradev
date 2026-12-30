import { Trans, useLingui } from "@lingui/react/macro";
import { useRouter } from "expo-router";
import { MemoryStick } from "lucide-react-native";
import { ActivityIndicator, View } from "react-native";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { CloudWorkspaceRow } from "@/hooks/useCloudWorkspaces";
import { BranchLine } from "../BranchLine";
import { Frame } from "../Frame";
import { Heading } from "../Heading";

/** The box stopped answering while it was out of memory: a larger one is the way back. */
export function CloudWorkspaceOutOfMemoryState({
	cloud,
	onRetry,
	retrying,
}: {
	cloud: CloudWorkspaceRow;
	onRetry: () => void;
	retrying: boolean;
}) {
	const { t } = useLingui();
	const router = useRouter();

	return (
		<Frame icon={MemoryStick} iconClassName="text-destructive">
			<Heading
				title={t({
					message: "Out of memory",
					context: "machine pressure",
				})}
				name={cloud.name}
			/>
			<BranchLine branch={cloud.branch} />
			<Text className="text-muted-foreground max-w-[300px] text-center text-[13px] leading-relaxed">
				<Trans>
					The machine ran out of memory and stopped answering. A larger size
					restarts it with more.
				</Trans>
			</Text>
			<View className="flex-row gap-2">
				<Button
					onPress={() =>
						router.push({
							pathname: "/(authenticated)/workspace/[id]/machine-size",
							params: { id: cloud.id },
						})
					}
				>
					<Text>
						<Trans>Change machine size</Trans>
					</Text>
				</Button>
				<Button
					variant="secondary"
					onPress={onRetry}
					disabled={retrying}
					accessibilityState={{ busy: retrying }}
				>
					{retrying ? <ActivityIndicator size={12} /> : null}
					<Text>
						<Trans>Try again</Trans>
					</Text>
				</Button>
			</View>
		</Frame>
	);
}
