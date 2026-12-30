import { useLingui } from "@lingui/react/macro";
import { isMachineSize } from "@superset/shared/billing";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useMachineSizeOptions } from "@/hooks/useMachineSizeOptions";
import { HeaderToolbar } from "@/lib/navigation";
import { posthog } from "@/lib/posthog";
import { useNewSessionPreferencesStore } from "@/screens/(authenticated)/(home)/home/components/NewChatWidget/stores/newSessionPreferencesStore";
import { MachineSizeList } from "@/screens/(authenticated)/components/MachineSizeList";

/** Picks the machine the next cloud workspace runs on, for that workspace only. */
export function MachineSizePickerScreen() {
	const { t } = useLingui();
	const router = useRouter();
	const insets = useSafeAreaInsets();
	const { selectedSize } = useLocalSearchParams<{ selectedSize?: string }>();
	const setMachineSize = useNewSessionPreferencesStore(
		(state) => state.setMachineSize,
	);
	const { options, failed, refetch } = useMachineSizeOptions();

	return (
		<ScrollView
			className="bg-background flex-1 px-6"
			contentContainerStyle={{ flexGrow: 1, paddingBottom: insets.bottom + 8 }}
		>
			<HeaderToolbar placement="left">
				<HeaderToolbar.Button
					icon="close"
					accessibilityLabel={t({ message: "Close" })}
					onPress={() => router.back()}
				/>
			</HeaderToolbar>
			<MachineSizeList
				options={options}
				selectedSize={isMachineSize(selectedSize) ? selectedSize : null}
				failed={failed}
				onRetry={refetch}
				onSelect={({ size }) => {
					setMachineSize(size);
					posthog.capture("new_session_machine_size_selected", {
						machine_size: size,
					});
					router.back();
				}}
			/>
		</ScrollView>
	);
}
