---
title: "串口调试"
slug: "/get-started/uart-debug"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

1. 将串口模块一端连接电脑，另一端连接到 Pico_DM_FPC032MRA003 主板背部的引脚标识TX、RX、GND上，注意按板上标识接线。

2. 下载并安装 [Tabby](https://github.com/Eugeny/tabby/releases/latest)。

3. 打开 Tabby 软件，点击如下按钮，找到对应串口，设置波特率为115200

   <img src={useBaseUrl('/assets/uart-debug-0.png')} alt="Tabby 串口配置步骤 1" loading="lazy" decoding="async" />

   <img src={useBaseUrl('/assets/uart-debug-1.png')} alt="Tabby 串口配置步骤 2" loading="lazy" decoding="async" />

   <img src={useBaseUrl('/assets/uart-debug-2.png')} alt="Tabby 串口配置步骤 3" loading="lazy" decoding="async" />

   <img src={useBaseUrl('/assets/uart-debug-3.png')} alt="Tabby 串口配置步骤 4" loading="lazy" decoding="async" />


4. 复位板子，可以看到串口日志输出

   <img src={useBaseUrl('/assets/uart-debug-4.png')} alt="Tabby 中显示的串口日志" loading="lazy" decoding="async" />
