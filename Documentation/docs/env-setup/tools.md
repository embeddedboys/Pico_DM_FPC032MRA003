---
title: "安装工具（可选）"
slug: "/env-setup/tools"
---

import useBaseUrl from '@docusaurus/useBaseUrl';

正所谓工欲善其事必先利其器，本文将介绍一些主流的开发工具。

如果您已有习惯使用的工具，可跳过本章节。

## 通用 {#_1}

### Oh My Zsh {#oh-my-zsh}

强大无比的终端

1. 安装本体

```shell
sudo apt install zsh -y

# 通过curl
sh -c "$(curl -fsSL https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh)"

# 通过wget
sh -c "$(wget https://raw.githubusercontent.com/ohmyzsh/ohmyzsh/master/tools/install.sh -O -)"
```

2. 安装主题

```shell
git clone --depth=1 https://github.com/romkatv/powerlevel10k.git ~/.powerlevel10k
echo 'source ~/.powerlevel10k/powerlevel10k.zsh-theme' >>~/.zshrc
```

中国用户可以使用 gitee.com 上的官方镜像加速下载.

```shell
git clone --depth=1 https://gitee.com/romkatv/powerlevel10k.git ~/.powerlevel10k
echo 'source ~/.powerlevel10k/powerlevel10k.zsh-theme' >>~/.zshrc
```

3. 配置主题

执行完上一步之后，输入如下指令，会弹出配置窗口，根据提示选择即可。

```shell
source ~/.zshrc
```

简单配置完成后效果如下：

<img src={useBaseUrl('/assets/powerlevel10k.png')} alt="Powerlevel10k 终端主题示例" loading="lazy" decoding="async" />

4. 安装插件

zsh-autosuggestions - zsh 的 Fish-like 的自动建议

```shell
git clone https://github.com/zsh-users/zsh-autosuggestions ~/.zsh-autosuggestions
echo "source ${(q-)PWD}/.zsh-autosuggestions/zsh-autosuggestions.zsh" >> ${ZDOTDIR:-$HOME}/.zshrc
```

<img src={useBaseUrl('/assets/zsh-autosuggestions.png')} alt="Zsh 历史命令自动建议示例" loading="lazy" decoding="async" />

--------

zsh-syntax-highlighting - zsh 的 Fish-like 的语法高亮

```shell
git clone https://github.com/zsh-users/zsh-syntax-highlighting.git ~/.zsh-syntax-highlighting
echo "source ${(q-)PWD}/.zsh-syntax-highlighting/zsh-syntax-highlighting.zsh" >> ${ZDOTDIR:-$HOME}/.zshrc
```

<img src={useBaseUrl('/assets/zsh-syntax.png')} alt="Zsh 命令语法高亮示例" loading="lazy" decoding="async" />

5. 使配置生效

```shell
source ~/.zshrc
```

### fzf {#fzf}

命令行模糊查找器

```shell
git clone --depth 1 https://github.com/junegunn/fzf.git ~/.fzf
~/.fzf/install
```

选项默认选y即可

使用方法：`CTRL + R` 唤出历史命令记录，此时键入字符可进行过滤。

更多用法参考[usage](https://github.com/junegunn/fzf?tab=readme-ov-file#usage)

<img src={useBaseUrl('/assets/fzf.png')} alt="fzf 模糊查找命令历史" loading="lazy" decoding="async" />
<img src={useBaseUrl('/assets/fzf2.png')} alt="fzf 命令历史筛选结果" loading="lazy" decoding="async" />

## VScode相关 {#vscode}

### clangd（未完） {#clangd}

本项目的所有cmake工程都开启了`compile_commands.json`支持，可以使用clangd来进行代码索引

**1. 打开VScode，安装clangd插件**

<img src={useBaseUrl('/assets/clangd-search-result.png')} alt="VS Code 扩展搜索中的 clangd" loading="lazy" decoding="async" />

**2. 安装clangd服务器**

2.1 方式1：使用插件内置功能安装

按住`ctrl+shift+p`，输入clangd，找到如下选项，回车执行

<img src={useBaseUrl('/assets/download-clangd-server.png')} alt="VS Code 中的 clangd 服务器下载命令" loading="lazy" decoding="async" />

此方式可能对网络环境有要求

2.2 方式2：手动安装clangd服务器



**3. 手动触发clangd生成代码索引**

按住`ctrl+shift+p`，输入clangd，找到如下选项，回车执行
<img src={useBaseUrl('/assets/trigger-clangd-server.png')} alt="VS Code 中触发 clangd 索引的命令" loading="lazy" decoding="async" />

**4. 测试功能**

## Pico相关 {#pico}

### picotool {#picotool}

树莓派官方开发的用于pico的工具集，可用于查看binary info，load/dump二进制等。

```shell
git clone https://github.com/raspberrypi/picotool
```

用法示例：

```shell
$ picotool load blink.uf2
Loading into Flash: [==============================]  100%
```

:::note[说明]

此方法同样需要RP2040处于下载模式

:::
