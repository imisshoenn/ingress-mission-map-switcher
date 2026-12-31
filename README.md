<p align="center">
  <img src="icons/icon-128.png" width="96" alt="Ingress Mission Map Switcher">
</p>

<h1 align="center">Ingress Mission Map Switcher</h1>

<p align="center">
  Switch between Google Maps, OpenStreetMap and Amap Roads without moving your Ingress mission waypoints.
</p>

<p align="center">
  <a href="https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest"><img src="https://img.shields.io/github/v/release/imisshoenn/ingress-mission-map-switcher?style=flat-square&amp;label=release" alt="Latest GitHub release"></a>
  <a href="manifest.json"><img src="https://img.shields.io/badge/Chrome-111%2B-1565c0?style=flat-square" alt="Chrome 111+"></a>
  <a href="manifest.json"><img src="https://img.shields.io/badge/Manifest-V3-48596c?style=flat-square" alt="Manifest V3"></a>
  <a href="ingress-mission-map-switcher.user.js"><img src="https://img.shields.io/badge/userscript-available-177665?style=flat-square" alt="userscript available"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MITNC--1.0-40754c?style=flat-square" alt="license MITNC-1.0"></a>
</p>

<p align="center">
  <a href="https://imisshoenn.com/projects/ingress-mission-map-switcher/#demo">Compare road alignment</a> &nbsp;·&nbsp;
  <a href="https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest">Chrome extension</a> &nbsp;·&nbsp;
  <a href="https://raw.githubusercontent.com/imisshoenn/ingress-mission-map-switcher/master/ingress-mission-map-switcher.user.js">Userscript</a> &nbsp;·&nbsp;
  <a href="PRIVACY.md">Privacy</a>
</p>

<p align="center">
  <img src="store/screenshot-popup-1280x800.png" width="850" alt="Google Maps selected with the China offset correction enabled">
</p>

## Choose one installation

Use the extension or the userscript, one at a time. Both run inside the [Ingress Mission Authoring Tool](https://missions.ingress.com/). Save any edits before reloading, then let the original map load.

### Chrome or Brave

Use Chrome 111 or a compatible Chromium browser.

1. Download the extension ZIP from the [latest release](https://github.com/imisshoenn/ingress-mission-map-switcher/releases/latest) and extract it into a folder you can keep.
2. Open **Manage Extensions**, enable **Developer mode** and choose **Load unpacked**. Select the folder containing [manifest.json](manifest.json).
3. Reload the mission tab. Open **Choose Waypoints** in a mission, then choose **Ingress Mission Map Switcher** from the browser toolbar or Extensions menu.

### Tampermonkey or Greasemonkey

1. Open the [installable script](https://raw.githubusercontent.com/imisshoenn/ingress-mission-map-switcher/master/ingress-mission-map-switcher.user.js) and confirm installation.
2. Reload the mission tab. Look for **Mission maps** in the bottom-right corner. If the script does not appear, check the manager’s [user script permission](https://www.tampermonkey.net/faq.php#Q209).

## Pick a map for the route

Try switching to OpenStreetMap at a waypoint near a footpath. Compare the approach on foot, then switch back to Google Maps to check satellite imagery.

| If you want to… | Choose |
| --- | --- |
| Keep the original controls or inspect satellite imagery | **Google Maps** |
| Check a footpath or pedestrian connection | **OpenStreetMap** |
| Read local street names in mainland China | **Amap Roads 高德** |

### When roads and portals disagree

In mainland China, Google’s road and terrain layers can appear several hundred metres away from the portals. **Fix China offset** is on by default. It applies an approximate GCJ-02 projection locally to those layers and leaves satellite imagery alone.

On satellite views with labels, the road labels can still appear offset. Switch the setting off to compare with the original projection.

**Amap Roads** applies its own alignment automatically. Accuracy can vary near the boundary of the correction area.

Its tile endpoint is unofficial and may change. No Amap API key or security code is needed. Older SDK selections now open Amap Roads.

<p align="center">
  <img src="store/screenshot-roads-1280x800.png" width="780" alt="Mission maps menu with Amap Roads selected">
</p>

## What changes when you switch

- **Map controls.** OpenStreetMap and Amap Roads hide Google’s map type, terrain and Street View controls. Select Google Maps to restore them.
- **Saved choices.** The extension or script manager remembers the layer and offset preference locally. Earlier extension versions may have left credentials in local storage. The current extension does not send them to Amap.
- **Network requests.** The selected provider receives tile requests for the visible area. Choosing **Open map center in Amap** in the extension sends the centre coordinates to Amap in a new tab. See the [privacy policy](PRIVACY.md).

<details>
<summary>Update the extension or rebuild the userscript</summary>

## Update an unpacked extension

For an unpacked installation, update the files in the same directory, click **Reload** on the extension card, then save and refresh the mission tab. Check that the map selection survives a reload and switching back restores Google’s controls.

## Build the userscript and run tests

The extension loads the repository files directly. After changing shared logic or the [userscript sources](userscript/), regenerate the [installable file](ingress-mission-map-switcher.user.js) and run the tests from the repository root.

```sh
node userscript/build.mjs
node --test tests/*.test.mjs
```

</details>

## Credits and licence

This unofficial companion has no affiliation with Niantic Spatial. Map data comes from the selected provider. See the [OpenStreetMap tile policy](https://operations.osmfoundation.org/policies/tiles/) and the [IITC-CE offset correction](https://github.com/IITC-CE/ingress-intel-total-conversion/blob/master/plugins/fix-china-map-offset.js).

The code uses [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). Earlier releases retain their [MIT terms](LICENSE-MIT). [gaode.js](gaode.js) retains the IITC-CE ISC licence in [NOTICE](NOTICE).
