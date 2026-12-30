import { msg } from "@lingui/core/macro";
import { i18n } from "@superset/i18n";
import { Alert, Linking } from "react-native";

/**
 * Opens an external URL. The OS can refuse — web browsing is blockable by
 * parental controls or a management profile — so surface that instead of
 * leaving an unhandled rejection and a tap that looks dead.
 */
export function openUrl(url: string) {
	if (!isExternalUrl(url)) {
		Alert.alert(i18n._(msg({ message: "Could not open link" })), url);
		return;
	}
	Linking.openURL(url).catch(() => {
		Alert.alert(i18n._(msg({ message: "Could not open link" })), url);
	});
}

const EXTERNAL_PROTOCOLS = new Set(["http:", "https:", "mailto:", "tel:"]);

function isExternalUrl(url: string): boolean {
	try {
		return EXTERNAL_PROTOCOLS.has(new URL(url).protocol);
	} catch {
		return false;
	}
}
