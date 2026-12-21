---
title: "安装依赖"
slug: "/env-setup/requirements"
---

## 部署 pico-sdk {#pico-sdk}

### 1. 安装前置依赖 {#1}

```bash title="安装前置依赖"
sudo apt install cmake ninja-build gcc-arm-none-eabi libnewlib-arm-none-eabi libstdc++-arm-none-eabi-newlib
```

### 2. 下载 pico-sdk 源码 {#2-pico-sdk}

国内用户
```shell
git clone https://gitee.com/embeddedboys/pico-sdk $HOME/pico-sdk
```

国外用户
```shell
git clone https://github.com/raspberrypi/pico-sdk/ $HOME/pico-sdk
```

-------------


### 3. 拉取 pico-sdk 子仓库代码 {#3-pico-sdk}

```shell
cd ~/pico-sdk
git submodule update --init
```

### 4. 配置环境变量 {#pico-sdk-env}

对于bash

```shell
echo "export PICO_SDK_PATH=$HOME/pico-sdk" >> ~/.bashrc
source ~/.bashrc
```

对于zsh

```shell
echo "export PICO_SDK_PATH=$HOME/pico-sdk" >> ~/.zshrc
source ~/.zshrc
```
