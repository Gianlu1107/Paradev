import { useLingui } from "@lingui/react/macro";
import type { MachineSize } from "@superset/shared/billing";
import { ActivityIndicator, View } from "react-native";
import { Text } from "@/components/ui/text";
import type { MachineSizeOption } from "@/hooks/useMachineSizeOptions";
import { ListRow } from "../ListRow";
import { ListRowCheck } from "../ListRowCheck";
import { LoadFailedNotice } from "../LoadFailedNotice";

/** The machine sizes a plan offers. `pendingSize` is being applied, and locks the list. */
export function MachineSizeList({
	options,
	selectedSize,
	suggestedSize = null,
	pendingSize = null,
	failed,
	onRetry,
	onSelect,
}: {
	options: MachineSizeOption[];
	selectedSize: MachineSize | null;
	suggestedSize?: MachineSize | null;
	pendingSize?: MachineSize | null;
	failed: boolean;
	onRetry: () => void;
	onSelect: (option: MachineSizeOption) => void;
}) {
	const { t } = useLingui();

	if (options.length === 0) {
		return failed ? (
			<LoadFailedNotice
				message={t({ message: "Could not load machine sizes" })}
				onRetry={onRetry}
			/>
		) : (
			<View className="items-center py-8">
				<ActivityIndicator />
			</View>
		);
	}

	return options.map((option, index) => (
		<ListRow
			key={option.size}
			label={option.name}
			subtitle={option.spec}
			isLast={index === options.length - 1}
			onPress={pendingSize === null ? () => onSelect(option) : undefined}
			trailing={
				option.size === pendingSize ? (
					<ActivityIndicator />
				) : (
					<>
						{option.size === suggestedSize && option.size !== selectedSize ? (
							<Text className="text-muted-foreground text-sm">
								{t({ message: "Suggested", context: "machine size" })}
							</Text>
						) : null}
						<ListRowCheck visible={option.size === selectedSize} />
					</>
				)
			}
		/>
	));
}
