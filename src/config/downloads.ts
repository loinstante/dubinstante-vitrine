/**
 * DubInstante Download Configuration
 *
 * NOTE: To use your custom S3 bucket or CDN, simply update the URLs below
 * e.g., 'https://your-bucket.s3.amazonaws.com/releases/DubInstante-0.13.0-Setup.exe'
 */

export interface DownloadPlatform {
  id: "windows" | "linux" | "macos";
  name: string;
  osName: string;
  osNameEn: string;
  filename: string;
  sha256?: string;
  size?: string;
  sizeEn?: string;
  badge: string;
  badgeEn: string;
  requirements: string;
  requirementsEn: string;
  url: string;
  instructions: string;
  instructionsEn: string;
}

export interface CompanionPlatform {
  id: "android" | "ipados";
  name: string;
  osName: string;
  osNameEn: string;
  filename: string;
  badge: string;
  badgeEn: string;
  description: string;
  descriptionEn: string;
  instructions: string;
  instructionsEn: string;
  url: string;
}

export const CURRENT_VERSION = "v0.13.0";
export const RELEASE_TAG = "v0.13.0";
export const RELEASE_DATE = "2026-12-19";
export const GITHUB_REPO_URL = "https://github.com/loinstante/DubInstante";
export const GITHUB_RELEASES_URL =
  "https://github.com/loinstante/DubInstante/releases/latest";
export const CURRENT_RELEASE_TAG = "v0.13.0";
export const CURRENT_RELEASE_URL =
  "https://github.com/loinstante/DubInstante/releases/tag/v0.13.0";

// Official GitHub Release assets base for v0.13.0
const GITHUB_ASSET_BASE = `https://github.com/loinstante/DubInstante/releases/download/${CURRENT_RELEASE_TAG}`;

// Update filename, url (and optional size/sha256 once published) on each release.
export const DOWNLOAD_PLATFORMS: Record<
  DownloadPlatform["id"],
  DownloadPlatform
> = {
  windows: {
    id: "windows",
    name: "Windows",
    osName: "Windows 10 & 11",
    osNameEn: "Windows 10 & 11",
    filename: "DubInstante-0.13.0-Setup.exe",
    badge: "64-bit",
    badgeEn: "64-bit",
    requirements: "Windows 10 / 11 (64-bit)",
    requirementsEn: "Windows 10 / 11 (64-bit)",
    url: `${GITHUB_ASSET_BASE}/DubInstante-0.13.0-Setup.exe`,
    instructions:
      'Lancez l\'installeur DubInstante-0.13.0-Setup.exe. Si Windows SmartScreen apparaît, cliquez sur « Informations complémentaires » puis « Exécuter quand même ».',
    instructionsEn:
      'Run the DubInstante-0.13.0-Setup.exe installer. If Windows SmartScreen appears, click "More info" then "Run anyway".',
  },
  linux: {
    id: "linux",
    name: "Linux",
    osName: "AppImage x86_64 (Debian, Ubuntu, Arch, Fedora…)",
    osNameEn: "AppImage x86_64 (Debian, Ubuntu, Arch, Fedora…)",
    filename: "DubInstante-0.13.0-x86_64.AppImage",
    badge: "AppImage",
    badgeEn: "AppImage",
    requirements: "Linux x86_64 (glibc 2.35+, FUSE)",
    requirementsEn: "Linux x86_64 (glibc 2.35+, FUSE)",
    url: `${GITHUB_ASSET_BASE}/DubInstante-0.13.0-x86_64.AppImage`,
    instructions:
      "Rendez l'AppImage exécutable (chmod +x DubInstante-0.13.0-x86_64.AppImage) puis lancez-la.",
    instructionsEn:
      "Make the AppImage executable (chmod +x DubInstante-0.13.0-x86_64.AppImage) and run it.",
  },
  macos: {
    id: "macos",
    name: "macOS",
    osName: "macOS (non signé)",
    osNameEn: "macOS (unsigned)",
    filename: "DubInstante-0.13.0-macOS.dmg",
    badge: "Non signé",
    badgeEn: "Unsigned",
    requirements: "macOS (en attente de notarisation Apple Developer)",
    requirementsEn: "macOS (pending Apple Developer notarization)",
    url: `${GITHUB_ASSET_BASE}/DubInstante-0.13.0-macOS.dmg`,
    instructions:
      "Ouvrez le .dmg et glissez DubInstante dans Applications. La signature officielle et la notarisation sont en attente d'une licence Apple Developer : Gatekeeper peut bloquer le lancement et l'accès aux micros peut être restreint.",
    instructionsEn:
      "Open the .dmg and drag DubInstante to Applications. Official signing and notarization are pending an Apple Developer licence: Gatekeeper may warn on launch and microphone permissions may be restricted.",
  },
};

export const COMPANION_PLATFORMS: CompanionPlatform[] = [
  {
    id: "android",
    name: "Android",
    osName: "Tablettes Android (Kotlin / Compose 2.0)",
    osNameEn: "Android Tablets (Kotlin / Compose 2.0)",
    filename: "DubInstante-0.13.0-arm64.apk",
    badge: "Bêta",
    badgeEn: "Beta",
    description:
      "Refonte complète de l'application studio pour tablettes Android en Kotlin / Compose 2.0.",
    descriptionEn:
      "Complete studio rewrite for Android tablets built with Kotlin / Compose 2.0.",
    instructions:
      "Installez l'APK directement sur votre tablette (autorisez les sources inconnues). Tests matériels et publication Google Play à venir.",
    instructionsEn:
      "Install the APK directly on your tablet (allow unknown sources). Hardware testing and Google Play release coming next.",
    url: `${GITHUB_ASSET_BASE}/DubInstante-0.13.0-arm64.apk`,
  },
  {
    id: "ipados",
    name: "iPadOS",
    osName: "iPad (Swift / SwiftUI)",
    osNameEn: "iPad (Swift / SwiftUI)",
    filename: "DubInstante-0.13.0-iPadOS.ipa",
    badge: "Bêta · non signé",
    badgeEn: "Beta · unsigned",
    description:
      "Nouvelle application compagnon native pour iPad développée en Swift / SwiftUI.",
    descriptionEn:
      "New native companion app for iPad built with Swift / SwiftUI.",
    instructions:
      "Archive .ipa non signée (sideloading requis). Tests matériels et publication App Store à venir.",
    instructionsEn:
      "Unsigned .ipa archive (sideloading required). Hardware testing and App Store release coming next.",
    url: `${GITHUB_ASSET_BASE}/DubInstante-0.13.0-iPadOS.ipa`,
  },
];

/**
 * Detect client operating system from browser user agent.
 * Returns null when there is no signed desktop auto-download to offer: Android, iOS/iPadOS and macOS.
 * Browser-only: call it through useClientPlatform, never during render.
 */
export function detectClientOS(): DownloadPlatform["id"] | null {
  const ua = window.navigator.userAgent.toLowerCase();
  const platform =
    (
      window.navigator as unknown as { userAgentData?: { platform?: string } }
    ).userAgentData?.platform?.toLowerCase() || "";

  if (
    /android|iphone|ipad|ipod|macintosh|mac os x/.test(ua) ||
    platform.includes("mac")
  ) {
    return null;
  }
  if (
    platform.includes("linux") ||
    ua.includes("linux") ||
    ua.includes("x11")
  ) {
    return "linux";
  }
  return "windows";
}
