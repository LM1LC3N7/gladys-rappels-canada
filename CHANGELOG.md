# Changelog

All notable changes to this integration are documented in this file. The format
follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project
uses [semantic versioning](https://semver.org/).

Describe each change under `## [Unreleased]` as you make it. The Release
workflow moves that section under the version it ships, and the section becomes
the notes of the version's GitHub Release.

## [Unreleased]

## [0.1.3] - 2026-12-30

### Fixed

- Memory growth: the date formatters are now created once and reused. A new one at every call kept native memory that
  was freed too late for a container limited to 256 MB.

## [0.1.2] - 2026-12-03

### Security

- `ws` 8.23.1 in the lock (GHSA-37g9-w4hg-h9qr, memory exhaustion from unbounded pong replies; dependency of the integration SDK).

### Changed

- Declared for Canada only (`countries: ["CA"]`): the Gladys catalog of an
  instance located elsewhere no longer lists it in its browse views (the
  search still finds it). Requires Gladys 5.3.0 or later.

## [0.1.1] - 2026-10-29

### Added

- Recalls and safety alerts of Canada from the open data of Health Canada
  (English or French file), checked every 3 to 24 hours with conditional
  requests and read as a stream (bounded memory).
- A device: recalls of the selection over 7 days, latest recall.
- Selection by category (food, consumer products, vehicles, health products,
  medical devices, other) and by brands or words.
- Scene trigger `new_recall` (a new sheet in the selection), scene action
  `read_recalls`, widget `recalls`, configuration action `check_now`.
- Status of the source in words: unreachable (with retries and pauses kept
  across restarts), stale file, file of another format, `/data` unreadable or
  unwritable.
- Recalls not up to date (last check too old, stale file) are never given as
  current: the scene action fails with the reason, the button and the widget
  say it.
- A copy per language, configurations applied in order, a restart publishing
  the fresh copy kept, a download given up at once on stop.
- A configuration saved during a reconnection is never overwritten by the
  configuration read for it; a failed check while the recalls are still up to
  date adds a warning to them.

[Unreleased]: https://github.com/LM1LC3N7/gladys-rappels-canada/compare/v0.1.3...HEAD
[0.1.3]: https://github.com/LM1LC3N7/gladys-rappels-canada/compare/v0.1.2...v0.1.3
[0.1.2]: https://github.com/LM1LC3N7/gladys-rappels-canada/compare/v0.1.1...v0.1.2
[0.1.1]: https://github.com/LM1LC3N7/gladys-rappels-canada/releases/tag/v0.1.1
