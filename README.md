# STIB-MIVB Departures Card

<img src="stib-mivb-logo.png" width="220" alt="STIB-MIVB logo">

A Home Assistant dashboard card for upcoming Brussels STIB-MIVB departures.
It combines departures from multiple monitors in one sortable table, follows your
Home Assistant theme, and includes English, French and Dutch interface text.

## Requirements

Install and configure the companion [STIB-MIVB integration](https://github.com/Antoninj/stib-mivb)
on Home Assistant 2026.12.0 or later. In the integration, create a departure
monitor for your stop. The card reads departures from the monitor's sensor.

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

1. Edit your dashboard, select **Add card**, and search for **STIB-MIVB Departures**.
2. In **Departure monitors**, select the sensors to include in the table.
3. Choose **Grouping** to organize departures by **Line and destination** (the
   default), by **Stop**, or with **None** for one uninterrupted list.
4. Use **Columns** to choose and reorder the visible columns. The default
   columns omit the information already shown in each group heading.
5. Optionally enter a **Title** or set **Maximum departures per monitor**, then
   select **Save**.

Line-and-destination groups are ordered by line and destination. Stop groups
are ordered by stop name. Within each group, departures are ordered by line,
stop, and shortest wait as applicable. Select a column heading to sort by it,
and select it again to reverse the order.

Known lines show a bus, tram, or metro icon based on the June 2026 STIB-MIVB
timetable. The card also uses that timetable to look up stop names when the
real-time feed omits them. Arrival times use Brussels local time. If you have a card from a
release before 0.3.0, edit it and reselect its monitor in **Departure monitors**.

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
