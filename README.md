# STIB-MIVB Departures Card

A Home Assistant dashboard card for departure monitor sensors from the
[STIB-MIVB integration](https://github.com/Antoninj/stib-mivb). It shows the
line, destination and wait time for each departure, in the order supplied by
the sensor. The card follows your Home Assistant theme and includes English,
French and Dutch interface text.

## Install

1. Set up the integration and create a departure monitor. Find its sensor ID
   in **Settings → Devices & services → Entities**.
2. Copy `stib-mivb-card.js` into the `www` directory in your Home Assistant
   configuration. If you just created `www`, restart Home Assistant.
3. In **Settings → Dashboards → Resources**, add `/local/stib-mivb-card.js`
   as a **JavaScript module**. Enable **Advanced mode** in your profile if
   Resources is hidden.
4. Add a **Manual** card to your dashboard and use the YAML below.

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
