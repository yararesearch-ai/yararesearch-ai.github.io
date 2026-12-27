#!/bin/sh
set -eu

# YARA Studio macOS Installer
# Usage: curl -fsSL https://yararesearch.com/install.sh | sh
#
# Verifies SHA-256 before installing and never modifies Gatekeeper flags.

VERSION="1.0.0"
TAG="v1.0.0"

AARCH64_FILE="YARA-Studio_1.0.0_aarch64.dmg"
AARCH64_URL="https://github.com/yara-releases/yara-studio-releases/releases/download/v1.0.0/YARA-Studio_1.0.0_aarch64.dmg"
AARCH64_SHA256="deb508597b03e39208c3f75e4a092275714496fcf86fe49ddf373112d1c26f53"

X64_FILE="YARA-Studio_1.0.0_x64.dmg"
X64_URL="https://github.com/yara-releases/yara-studio-releases/releases/download/v1.0.0/YARA-Studio_1.0.0_x64.dmg"
X64_SHA256="09a9735d326b5bde22c89b7f172f1bb281a98ca228ff34594673bbd453479816"

say() {
  printf '%s\n' "$1"
}

fail() {
  printf 'Error: %s\n' "$1" >&2
  exit 1
}

OS="$(uname -s)"
if [ "$OS" != "Darwin" ]; then
  fail "This installer currently supports macOS only. See https://yararesearch.com/studio#downloads for platform updates."
fi

ARCH="$(uname -m)"
case "$ARCH" in
  arm64)
    DMG_FILE="$AARCH64_FILE"
    DMG_URL="$AARCH64_URL"
    EXPECTED_SHA256="$AARCH64_SHA256"
    ARCH_LABEL="Apple Silicon (arm64)"
    ;;
  x86_64)
    DMG_FILE="$X64_FILE"
    DMG_URL="$X64_URL"
    EXPECTED_SHA256="$X64_SHA256"
    ARCH_LABEL="Intel (x86_64)"
    ;;
  *)
    fail "Unsupported architecture: $ARCH"
    ;;
esac

TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/yara-studio-install.XXXXXX")"
MOUNT_DIR="$TMP_DIR/mnt"
DMG_PATH="$TMP_DIR/$DMG_FILE"

cleanup() {
  if [ -d "$MOUNT_DIR" ]; then
    hdiutil detach "$MOUNT_DIR" -quiet >/dev/null 2>&1 || true
  fi
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

say "Installing YARA Studio $TAG for macOS ($ARCH_LABEL)..."
say "Downloading $DMG_FILE..."
curl --proto '=https' --tlsv1.2 -fL --progress-bar "$DMG_URL" -o "$DMG_PATH" || fail "Download failed."

say "Verifying SHA-256 checksum..."
ACTUAL_SHA256="$(shasum -a 256 "$DMG_PATH" | awk '{print $1}')"
if [ "$ACTUAL_SHA256" != "$EXPECTED_SHA256" ]; then
  fail "SHA-256 mismatch! Expected $EXPECTED_SHA256, got $ACTUAL_SHA256."
fi
say "Checksum verified."

mkdir -p "$MOUNT_DIR"
say "Mounting installer image..."
hdiutil attach "$DMG_PATH" -mountpoint "$MOUNT_DIR" -readonly -nobrowse -noidme -quiet || fail "Failed to mount disk image."

APP_SRC=""
for candidate in "$MOUNT_DIR/YARA Studio.app" "$MOUNT_DIR/YARA AI Studio.app"; do
  if [ -d "$candidate" ]; then
    APP_SRC="$candidate"
    break
  fi
done

if [ -z "$APP_SRC" ]; then
  fail "Could not locate app bundle inside disk image."
fi

APP_NAME="$(basename "$APP_SRC")"
INSTALL_DIR="/Applications"
if [ ! -w "$INSTALL_DIR" ]; then
  INSTALL_DIR="$HOME/Applications"
  mkdir -p "$INSTALL_DIR"
  say "/Applications is not writable; installing into $INSTALL_DIR instead."
fi

DEST_APP="$INSTALL_DIR/$APP_NAME"
STAGE_APP="$INSTALL_DIR/.${APP_NAME}.new.$$"
BACKUP_APP="$INSTALL_DIR/.${APP_NAME}.bak.$$"
rm -rf "$STAGE_APP" "$BACKUP_APP"

say "Copying $APP_NAME to $INSTALL_DIR (atomic staging)..."
ditto "$APP_SRC" "$STAGE_APP" || { rm -rf "$STAGE_APP"; fail "Failed to copy $APP_NAME into $INSTALL_DIR."; }

if [ -d "$DEST_APP" ]; then
  say "Swapping existing $DEST_APP..."
  mv "$DEST_APP" "$BACKUP_APP" || { rm -rf "$STAGE_APP"; fail "Failed to move existing app aside."; }
fi

if mv "$STAGE_APP" "$DEST_APP"; then
  rm -rf "$BACKUP_APP"
else
  if [ -d "$BACKUP_APP" ]; then
    mv "$BACKUP_APP" "$DEST_APP" || true
  fi
  rm -rf "$STAGE_APP"
  fail "Failed to activate new $APP_NAME."
fi

say ""
say "Installed: $DEST_APP ($TAG)"
say ""
say "First launch note:"
say "  Beta builds may show a one-time macOS Gatekeeper prompt."
say "  If prompted, open System Settings -> Privacy & Security -> Open Anyway."
say ""
say "Docs: https://yararesearch.com/studio/docs"
