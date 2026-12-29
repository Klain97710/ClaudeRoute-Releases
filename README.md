<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="assets/clauderoute-mobile.png">
    <img src="assets/clauderoute.png" width="100%" alt="ClaudeRoute · 让 Claude 走你选的路。请求分流、出口守门、环境检测、一键同步。">
  </picture>
</p>

<p align="center">
  <strong>macOS&nbsp;下载</strong>　<a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-arm64.dmg"><strong>Apple 芯片</strong></a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-x86_64.dmg"><strong>Intel</strong></a>
  　　<strong>Windows&nbsp;下载</strong>　<a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-amd64.zip"><strong>x64</strong></a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-arm64.zip"><strong>ARM64</strong></a>
</p>

<p align="center">
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest">更新说明</a> · <a href="#快速上手">快速上手</a> · <a href="#开源致谢">开源致谢</a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/issues">反馈问题</a>
</p>

**Claude 网页、桌面端和 Claude Code，共用你选的线路。** 导入自己的代理订阅，ClaudeRoute 会按规则分流请求。检测到换网时，先暂停 Claude 请求，核验出口后再恢复。连接后自动检查时区、语言和浏览器设置，有差异可一键同步。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/home-dark.png">
    <img src="assets/home-light.png" width="100%" alt="ClaudeRoute 首页显示 Claude 指定线路、守门状态、出口核验结果和系统环境检查项">
  </picture>
</p>

<p align="center"><sub>ClaudeRoute 实际界面 · 截图中的节点、IP、延迟和额度均为演示数据</sub></p>

## 快速上手

Mac 需要 macOS 13 或更高版本，M 系列选 Apple 芯片版。Windows 电脑通常选 x64，ARM 设备选 ARM64。请自备代理节点和 Claude 账号。

<details>
<summary>安装、更新与文件校验</summary>

- **macOS**　打开 DMG，把 ClaudeRoute 拖到「应用程序」。当前版本使用 Apple Development 签名，未经 Apple 公证。
- **Windows**　完整解压 ZIP，保留旁边的 `RunwayNetwork` 文件夹，再运行 `ClaudeRoute.exe`。当前便携包未使用 Authenticode 签名。
- **已有用户**　可在应用内检查更新。有匹配的增量包时优先下载补丁。手动覆盖安装前，请先暂停 AI 请求并完全退出旧版。
- **下载校验**　[最新版本 SHA-256 清单](https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/SHA256SUMS) · [全部历史版本](https://github.com/Klain97710/ClaudeRoute-Releases/releases)

</details>

### 1. 给 Claude 指定一条线路

在「订阅与节点」导入订阅或添加节点，点节点旁的「分配给」→「Claude」，再点「应用更改」。回到首页连接，按系统提示完成必要授权。内置规则会将匹配的 Claude 请求送往指定线路，日常上网可以走另一个出口。

想确认某个请求走了哪条路？打开「分流记录」搜索域名，就能对照预期线路和实际线路。

### 2. 出口守门，换网后先核验

从办公室回到家，即使节点名称没变，出口 IP 也可能变化。首次连接时，打开「核对 Claude 出口」，对照**网页实测 IP** 和**绑定线路 IP**。点「确认并使用」后，ClaudeRoute 会以这个出口为准。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/exit-dark.png">
    <img src="assets/exit-light.png" width="584" alt="首次使用时，Claude 流量处于暂停状态。可核对网页实测 IP 和绑定线路 IP，再确认使用或切换线路">
  </picture>
</p>

切换 Claude 线路、检测到换网或电脑唤醒时，ClaudeRoute 会先暂停它接管的 Claude 流量，再核验出口。

- **还是原来的 IP**，两边都与上次确认的出口一致，自动恢复。
- **两边都变成同一个新 IP**，由你决定确认新出口，还是切回原线路。
- **两边不一致或结果不完整**，继续暂停。可以重新检测或切换线路，关掉提示框不会放行。

### 3. 自动检测环境，一键同步

如果 Claude 的出口在东京，电脑却还用着上海时区，首页就会标出这项差异。连接后，ClaudeRoute 会自动检查系统时区、语言与地区、浏览器语言、Chrome WebRTC 和 IPv6。

点「一键同步」先预览目标设置，包括时区、语言、Chrome WebRTC 限制和 IPv6 开关。只有点「确认同步」才会修改设置。需要恢复原有配置时，在首页「系统环境」点「还原」。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/sync-dark.png">
    <img src="assets/sync-light.png" width="524" alt="同步前可预览目标时区、系统语言与地区、浏览器语言、Chrome WebRTC 和 IPv6 设置">
  </picture>
</p>

<details>
<summary><strong>查看连接检测界面</strong>　对照 Claude 出口、通用出口与本机直连 IP</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/audit-dark.png">
    <img src="assets/audit-light.png" width="100%" alt="连接检测页展示三个出口，以及 DNS、WebRTC、Claude Code CLI 和本机环境检查结果">
  </picture>
</p>

</details>

## 其他功能

- **地址规则**　一次粘贴多个网址、域名或 IP，选好出口后统一应用。更新内置规则时保留个人配置。
- **日志导出**　分流日志保存在本机，最长 7 天，可按需导出。
- **其他 AI 分流**　也可以为 ChatGPT、Codex 或 Gemini 单独选路。只切换这些服务的独立线路时，Claude 无需重连。

<details>
<summary>查看其他 AI 的分流设置</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/routes-dark.png">
    <img src="assets/routes-light.png" width="100%" alt="AI 分流页中可分别为 ChatGPT、Codex 和 Codex CLI 选择线路">
  </picture>
</p>

</details>

## 开源致谢

**特别感谢 [Licoy](https://github.com/Licoy) 和 [Quosparr](https://github.com/Licoy/Quosparr) 的每一位贡献者。**

ClaudeRoute 的账号管理和额度监控面板基于 Quosparr 开发。我们很喜欢它把复杂的用量信息放进一个小面板的方式。打开面板就能看到 Codex 的 5 小时和每周剩余额度、Token 用量热力图，也可以切换到 Claude、Gemini 或 Grok 查看额度。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/quota-dark.png">
    <img src="assets/quota-light.png" width="340" alt="基于 Quosparr 的 Codex 额度面板，展示五小时、每周额度和 Token 用量热力图">
  </picture>
</p>

如果你主要想看额度和用量，推荐直接试试 [Quosparr](https://github.com/Licoy/Quosparr)，也欢迎去原项目点一颗 Star。感谢 [Mihomo](https://github.com/MetaCubeX/mihomo) 提供代理与分流内核，感谢 [mygo](https://github.com/egoist/mygo) 提供桌面界面框架。

### 源码与许可

本仓库提供 ClaudeRoute 安装包、更新清单和分流规则。应用沿用 [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) 许可。在[对应版本的发布页](https://github.com/Klain97710/ClaudeRoute-Releases/releases)下载 `ClaudeRoute-<版本号>-source.zip`，可获取应用源码、构建说明和第三方声明。GitHub 自动生成的 `Source code` 仅包含本分发仓库的文件。

---

如果 ClaudeRoute 帮你解决了选路问题，欢迎给这个仓库点一颗 **Star**。遇到问题请[提交反馈](https://github.com/Klain97710/ClaudeRoute-Releases/issues/new)，附上系统、软件版本和复现步骤。公开截图或日志前，请遮住 IP、域名、订阅链接和账号信息。
