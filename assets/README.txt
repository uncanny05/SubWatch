SubWatch brand assets

Files
- icon.png: 1024 x 1024 RGB PNG. Use as the primary app icon.
- splash-icon.png: 1024 x 1024 RGBA PNG. Use as the centered splash illustration.
- android-adaptive-foreground.png: 1024 x 1024 transparent PNG. Derived white emblem, centered with generous safe-zone padding. Review on real Android launchers before release.
- android-monochrome.png: 1024 x 1024 transparent white emblem for Android themed icons.

Suggested Expo config (adjust to your existing app.json/app.config.ts):
{
  "expo": {
    "icon": "./assets/images/icon.png",
    "android": {
      "adaptiveIcon": {
        "foregroundImage": "./assets/images/android-adaptive-foreground.png",
        "backgroundColor": "#2413C5",
        "monochromeImage": "./assets/images/android-monochrome.png"
      }
    },
    "plugins": [
      [
        "expo-splash-screen",
        {
          "image": "./assets/images/splash-icon.png",
          "imageWidth": 180,
          "backgroundColor": "#F8F6FF"
        }
      ]
    ]
  }
}

Notes
- The iOS / App Store icon should be a full-bleed square; do not bake in rounded corners. This generated icon is flattened to a square background.
- Android adaptive icons are layered; the OS applies its own mask. Check the adaptive foreground on multiple launcher shapes.
- Expo's splash image setting currently expects PNG. imageWidth is a logical display width, not the source pixel dimensions.
- The APK/AAB/IPA packages contain generated platform-specific assets. You normally provide source PNGs once in Expo config; Expo prebuild/EAS generates the required density variants.
- This is a starter visual asset pack, not a complete App Store submission package. Store listing graphics and screenshots are separate deliverables.
