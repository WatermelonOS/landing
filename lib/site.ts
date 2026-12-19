export const REPO = "https://github.com/Git-Crew/watermelon";
export const RELEASES = `${REPO}/releases/latest`;
export const VERSION = "0.1.0";

const asset = (file: string) => `${REPO}/releases/latest/download/${file}`;

export type Os = "windows" | "mac" | "linux";

export type Target = {
  id: string;
  os: Os;
  label: string;
  detail: string;
  mark: "windows" | "apple" | "linux" | "ubuntu" | "debian" | "fedora" | "arch" | "appimage";
  href: string;
  command?: string;
};

export const TARGETS: Target[] = [
  { id: "win", os: "windows", label: "Windows", detail: "Installer · x64 · Windows 10 and 11", mark: "windows", href: asset(`Watermelon-Setup-${VERSION}.exe`) },
  { id: "win-portable", os: "windows", label: "Windows portable", detail: "Single .exe, no install", mark: "windows", href: asset(`Watermelon-${VERSION}-portable.exe`) },
  { id: "mac-arm", os: "mac", label: "macOS", detail: "Apple Silicon · .dmg", mark: "apple", href: asset(`Watermelon-${VERSION}-arm64.dmg`) },
  { id: "mac-intel", os: "mac", label: "macOS Intel", detail: "x64 · .dmg", mark: "apple", href: asset(`Watermelon-${VERSION}-x64.dmg`) },
  { id: "deb", os: "linux", label: "Ubuntu / Debian", detail: ".deb · x86_64", mark: "ubuntu", href: asset(`watermelon_${VERSION}_amd64.deb`), command: "sudo apt install ./watermelon_amd64.deb" },
  { id: "rpm", os: "linux", label: "Fedora / RHEL", detail: ".rpm · x86_64", mark: "fedora", href: asset(`watermelon-${VERSION}.x86_64.rpm`), command: "sudo dnf install ./watermelon.x86_64.rpm" },
  { id: "aur", os: "linux", label: "Arch Linux", detail: "AUR · watermelon-bin", mark: "arch", href: "https://aur.archlinux.org/packages/watermelon-bin", command: "yay -S watermelon-bin" },
  { id: "appimage", os: "linux", label: "Any distro", detail: "AppImage · x86_64", mark: "appimage", href: asset(`Watermelon-${VERSION}.AppImage`), command: "chmod +x Watermelon.AppImage" },
];

export const NAV = [
  ["#workspaces", "Workspaces"],
  ["#how", "How it works"],
  ["#crew", "Crew"],
  ["#pricing", "Pricing"],
  ["#download", "Download"],
  ["#faq", "FAQ"],
] as const;
