# Ingress Mission Map Switcher privacy policy

Last updated December 29, 2026

This policy describes the Chrome extension operated by the publisher of Ingress Mission Map Switcher. The extension switches the basemap and displays mission waypoints in the Ingress Mission Authoring Tool.

## Data used by the extension

- The extension reads the map center and zoom level from `missions.ingress.com`.
- Local extension storage saves the basemap and Google Maps offset preference. The extension no longer asks for Amap credentials. Previously saved Amap credentials remain in local storage and are never sent to Amap. Updates remove legacy Baidu and custom tile settings.

## Map requests

- OpenStreetMap or Amap (高德, AutoNavi) receives tile coordinates for the visible map area. Amap Roads and the Google Maps offset fix compute their map projection on the device and send nothing extra.
- Selecting **Open map center in Amap** sends the center coordinates to Amap in a new tab.
- Google Maps is provided by the Ingress Mission Authoring Tool. Each map provider processes its requests under its own privacy policy. Network requests may include information normally sent by the browser, such as IP address and referrer.

The extension uses this information to display the selected map and its waypoints. It has no developer-operated data collection endpoint or analytics integration. Its use and transfer of user data adhere to the Chrome Web Store User Data Policy, including the Limited Use requirements.

## Retention and control

Removing the extension clears its local storage, including any legacy credentials. Switching basemaps controls where new tile requests go.

## Contact

Questions about the extension can be raised in the project’s [GitHub Issues](https://github.com/imisshoenn/ingress-mission-map-switcher/issues). Keep credentials and private mission details out of public issue reports.
