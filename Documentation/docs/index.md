---
title: "Pico DM FPC032MRA003"
slug: "/"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

面向树莓派 Pico 的 3.2 英寸显示扩展板，分辨率为 480 × 320，带电阻触摸，可用于学习、评估和开发 LVGL 或其他 GUI 应用。

**[开始使用 →](get-started/index.md)** · [下载测试固件](get-started/firmware.md#_1) · [查看项目源码](https://github.com/embeddedboys/Pico_DM_FPC032MRA003)

## 技术规格 {#_2}

| 组件 | 规格 |
| --- | --- |
| 核心板 | 树莓派 Pico 或引脚兼容的核心板，默认不随屏附带 |
| 显示屏 | 3.2 英寸非 IPS TFT，480 × 320，R61581，8 位 8080 并口 |
| 触摸屏 | 3.2 英寸电阻触摸屏，TSC2007 控制器 |
| 背光 | MP3302D |
| 引出的 GPIO | GP8–GP15 |

## 实机演示 {#_1}

<img src={useBaseUrl('/assets/dm_fpc032mra003_1-doc.webp')} alt="模组屏幕显示 CPU、内存、磁盘和网络监控界面" width="1920" height="1080" decoding="async" />

<details>
<summary>更多实物照片</summary>

<img src={useBaseUrl('/assets/dm_fpc032mra003_0-doc.webp')} alt="模组屏幕显示带有头像和操作按钮的资料页" width="1920" height="1080" loading="lazy" decoding="async" />

<img src={useBaseUrl('/assets/board-doc.webp')} alt="显示板背面，装有 Pico 核心板，旁边印有 GPIO 和串口标识" width="1920" height="1080" loading="lazy" decoding="async" />

</details>

以上为演示照片，器件以实物为准。

## 文档导航

- [硬件准备](get-started/preparations.md)：准备所需器材，[选择并安装 Pico 核心板](get-started/core-board.md)。
- [固件烧录](get-started/firmware.md)：使用 UF2 或 Debug Probe 烧录，或通过[串口](get-started/uart-debug.md)查看日志。
- [开发环境](env-setup/index.md)：安装 Pico SDK、选择工程，再编译裸机、FreeRTOS 或 MicroPython 固件。
- [硬件资料](hardware/schematic.md)：查看原理图，下载 [PCB 工程](hardware/pcb.md)和[芯片手册](hardware/datasheets.md)。

## 许可证 {#_3}

本项目采用 [MIT 许可证](license.md)。

## 致谢 {#_4}

本项目由 [embeddedboys](https://embeddedboys.github.io/) 提供。感谢所有[贡献者](credits.md)。
