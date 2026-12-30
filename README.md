# Ingress Mission Map Switcher

**Switch between Google Maps, OpenStreetMap and Amap Roads without moving your mission waypoints.**

[![Release](https://img.shields.io/badge/release-v1.4.0-0ea5e9?style=flat-square)](https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest)
[![Manifest V3](https://img.shields.io/badge/Chrome-Manifest_V3-4285f4?style=flat-square&logo=googlechrome&logoColor=white)](manifest.json)
[![Userscript](https://img.shields.io/badge/Userscript-Tampermonkey_·_Greasemonkey-00485b?style=flat-square)](ingress-mission-map-switcher.user.js)
[![License](https://img.shields.io/badge/license-MITNC--1.0-22c55e?style=flat-square)](LICENSE)
[![Privacy policy](https://img.shields.io/badge/privacy-policy-555555?style=flat-square)](PRIVACY.md)

Open the [Ingress Mission Authoring Tool](https://missions.ingress.com/) with the [Chrome extension](https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest) or [install the userscript](https://raw.githubusercontent.com/imisshoenn/ingress-mission-map-switcher/master/ingress-mission-map-switcher.user.js).

![The Mission maps selector beside a numbered sample mission in Shanghai](store/screenshot-popup-1280x800.png)

## Choose one installation

**Chrome or Brave** · Chrome 111 or a compatible Chromium browser is required for the extension.

1. Download the extension ZIP from the [latest release](https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest) and extract it into a folder you can keep.
2. Open **Manage Extensions**, enable **Developer mode** and choose **Load unpacked**. Select the folder containing [manifest.json](manifest.json).
3. Save any edits in the mission tab before reloading it. Open **Choose Waypoints** in a mission, then choose **Ingress Mission Map Switcher** from the browser toolbar or Extensions menu.

**Tampermonkey or Greasemonkey** · Use this option in a browser with a compatible script manager.

1. Open the [installable script](https://raw.githubusercontent.com/imisshoenn/ingress-mission-map-switcher/master/ingress-mission-map-switcher.user.js) and confirm installation.
2. Save your edits and reload the mission tab. Look for **Mission maps** in the bottom-right corner. If the script does not appear, check the manager’s [user script permission](https://www.tampermonkey.net/faq.php#Q209).

Keep only one version enabled on the page. Both versions use the editor’s Google Maps renderer, so wait for the original map to load.

## Pick a map for the route

| If you want to… | Choose |
| --- | --- |
| Keep the original controls or inspect satellite imagery | **Google Maps** |
| Check a footpath or pedestrian connection | **OpenStreetMap** |
| Read local street names in mainland China | **Amap Roads 高德** |

In mainland China, Google’s road and terrain layers can appear several hundred metres away from the portals. **Fix China offset** is on by default. It applies an approximate GCJ-02 projection locally to those layers and leaves satellite imagery alone. On satellite views with labels, the road labels can still appear offset. Switch the setting off to compare with the original projection.

[Amap Roads](store/screenshot-roads-1280x800.png) applies its own alignment automatically. Accuracy can vary near the boundary of the correction area. Its tile endpoint is unofficial and may change. No Amap API key or security code is needed. Older SDK selections now open Amap Roads.

## What changes when you switch

- **Map controls.** OpenStreetMap and Amap Roads hide Google’s map type, terrain and Street View controls. Select Google Maps to restore them.
- **Saved choices.** The extension or script manager remembers the layer and offset preference locally. Earlier extension versions may have left credentials in local storage. The current extension does not send them to Amap.
- **Network requests.** The selected provider receives tile requests for the visible area. Choosing **Open map center in Amap** in the extension sends the centre coordinates to Amap in a new tab. See the [privacy policy](PRIVACY.md).

## Update or develop

For an unpacked installation, update the files in the same directory, click **Reload** on the extension card, then save and refresh the mission tab. Check that the map selection survives a reload and switching back restores Google’s controls.

The extension loads the repository files directly. After changing shared logic or the [userscript sources](userscript/), regenerate the [installable file](ingress-mission-map-switcher.user.js) and run the tests from the repository root.

```sh
node userscript/build.mjs
node --test tests/*.test.mjs
```

## Credits and licence

This unofficial companion has no affiliation with Niantic Spatial. Map data comes from the selected provider. See the [OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/) and the [IITC-CE offset correction](https://github.com/IITC-CE/ingress-intel-total-conversion/blob/master/plugins/fix-china-map-offset.js).

The code uses [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). Earlier releases retain their [MIT terms](LICENSE-MIT). [gaode.js](gaode.js) retains the IITC-CE ISC licence in [NOTICE](NOTICE).
