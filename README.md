# STIB-MIVB Departures Card

A Home Assistant dashboard card for upcoming Brussels STIB-MIVB departures.
It shows the line, destination and wait time for each departure, follows your
Home Assistant theme, and includes English, French and Dutch interface text.

## Requirements

Install and configure the companion [STIB-MIVB integration](https://github.com/Antoninj/stib-mivb)
on Home Assistant 2026.12.0 or later. In the integration, create a departure
monitor for your stop. Find its sensor ID in **Settings → Devices & services → Entities**.
The card reads departures from that sensor.

## Install from HACS or Home Assistant Marketplace

[![Open in Home Assistant Marketplace][marketplace-badge]][marketplace-link]

Open the repository with the button above, add it as a custom repository when
prompted, and select **Install** or **Download**. You can also add
`https://github.com/Antoninj/stib-mivb-card` through **Custom repositories**
and select **Dashboard** as the category.

### Manual installation

1. Copy `stib-mivb-card.js` from the latest GitHub release into the `www`
   directory in your Home Assistant configuration. If you just created `www`,
   restart Home Assistant.
2. In **Settings → Dashboards → Resources**, add `/local/stib-mivb-card.js`
   as a **JavaScript module**. Enable **Advanced mode** in your profile if
   Resources is hidden.

## Add the card

Add a **Manual** card to your dashboard and replace the example entity ID with
your departure monitor's sensor ID.

```yaml
type: custom:stib-mivb-card
entity: sensor.esplanade
title: Esplanade
max_departures: 4
```

| Option | Description |
| --- | --- |
| `entity` | Required. The entity ID of a STIB-MIVB departure monitor sensor. |
| `title` | Optional. Defaults to the sensor's friendly name. |
| `max_departures` | Optional positive integer. Defaults to all departures supplied by the monitor. |

To update a manual installation, replace the file and reload the dashboard. If
your browser serves the old module, change the resource URL to
`/local/stib-mivb-card.js?v=2` and increment the version on later updates.

## Development

The card is a standalone JavaScript module and requires no build. Run
`node --check stib-mivb-card.js` for a syntax check.

## License

[MIT](LICENSE)

[marketplace-badge]: https://my.home-assistant.io/badges/marketplace_repository.svg
[marketplace-link]: https://my.home-assistant.io/redirect/marketplace_repository/?owner=Antoninj&repository=stib-mivb-card&category=plugin
