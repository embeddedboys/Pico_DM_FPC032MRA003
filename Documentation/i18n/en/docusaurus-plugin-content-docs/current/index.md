---
title: "Pico DM FPC032MRA003"
slug: "/"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

<span id="introduction" />

A 3.2-inch display add-on for Raspberry Pi Pico with a 480 × 320 TFT and resistive touch. Use it to learn LVGL, evaluate a display and touch interface, or develop an embedded GUI.

**[Get started →](get-started/_index.md)** · [Download test firmware](get-started/firmware.md#_1) · [View the source](https://github.com/embeddedboys/Pico_DM_FPC032MRA003)

## Technical specifications {#technical-specifications}

| Part | Specification |
| --- | --- |
| Core board | Raspberry Pi Pico or a pin-compatible board (not included by default) |
| Display | 3.2-inch non-IPS TFT, 480 × 320, R61581, 8-bit 8080 parallel interface |
| Touch | 3.2-inch resistive touchscreen with TSC2007 controller |
| Backlight | MP3302D |
| Exposed GPIO | GP8–GP15 |

<span id="demo" />

## Demo {#_1}

<img src={useBaseUrl('/assets/dm_fpc032mra003_1-doc.webp')} alt="The display running a dashboard for CPU, memory, disk, and network activity" width="1920" height="1080" decoding="async" />

<details>
<summary>More board photos</summary>

<img src={useBaseUrl('/assets/dm_fpc032mra003_0-doc.webp')} alt="The display showing a sample profile UI with an avatar and action buttons" width="1920" height="1080" loading="lazy" decoding="async" />

<img src={useBaseUrl('/assets/board-doc.webp')} alt="Back of the display board, with an installed Pico and labeled GPIO and serial pins" width="1920" height="1080" loading="lazy" decoding="async" />

</details>

Photos show a demonstration unit; components may vary.

## Documentation

- [Prepare the hardware](get-started/preparations.md) and [select a compatible Pico](get-started/core-board.md).
- [Flash the firmware](get-started/firmware.md) over USB or with a Debug Probe.
- [Set up a development environment](env-setup/index.md) for Pico SDK, FreeRTOS, or MicroPython.
- [View the schematics](hardware/schematic.md) and download the [PCB project](hardware/pcb.md).

## License {#license}

This project uses the [MIT License](license.md).

## Thanks {#thanks}

A project by [embeddedboys](https://embeddedboys.github.io/). Thanks to everyone who contributed.
