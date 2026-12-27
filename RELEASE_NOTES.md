# Potts Fact Ages 1.0.3-beta.3

Compatibility test build for Potts Modern 1.3+ / 1.4 alpha.

## Fixed

- Restores age labels on Potts Modern Facts and events title tiles.
- Adds age labels to custom dated event tiles such as **Photo** and **Family Photo**, not just the built-in event names.
- Uses Potts Modern's semantic fact markers to recognise genuine event tiles safely instead of maintaining a fixed list of visible event labels.
- Keeps conservative matching on other themes so metadata such as `_FSFTID`, record-change dates, notes and source material are not treated as life events.
- Allows the Birth tile to receive the safe fallback age when server rows are unavailable.
- Keeps server-calculated ages as the preferred source whenever they are available.

## Test

Replace the existing `modules_v4/potts_fact_ages` folder with this build, clear the webtrees cache and reload an individual **Facts and events** page using Potts Modern. Check standard events and custom dated events such as Photo.
