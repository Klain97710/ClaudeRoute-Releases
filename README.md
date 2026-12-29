<p align="center">
  <img src="assets/clauderoute.png" width="100%" alt="ClaudeRoute · 切换其他 AI 的线路，不打断 Claude。">
</p>

<p align="center">
  <strong>macOS&nbsp;下载</strong>　<a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-arm64.dmg"><strong>Apple 芯片</strong></a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-x86_64.dmg"><strong>Intel</strong></a>
  　　<strong>Windows&nbsp;下载</strong>　<a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-amd64.zip"><strong>x64</strong></a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-arm64.zip"><strong>ARM64</strong></a>
</p>

<p align="center">
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest">更新说明</a> · <a href="#快速上手">快速上手</a> · <a href="#开源致谢">开源致谢</a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/issues">反馈问题</a>
</p>

**ClaudeRoute** 让 Claude 网页、桌面端和 Claude Code 共用你指定的线路。换网后自动核验出口，连接后可一键同步环境。在菜单栏或系统托盘即可查看剩余额度。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/home-dark.png">
  <img src="assets/home-light.png" width="100%" alt="ClaudeRoute 网络概览，Claude 使用东京线路，通用流量使用旧金山线路，下方显示服务连通性与系统环境">
</picture>

<p align="center"><sub>产品实景 · 截图中的节点、IP、延迟和额度均为演示数据</sub></p>

## 换网后，Claude 出口变了吗？

从办公室回到家，同一条线路的出口 IP 也可能变化。ClaudeRoute 检测到换网或唤醒后，会先暂停由它接管的 Claude 流量，再对照网页实测 IP 和绑定线路 IP。

- **回到已确认的出口**，核验通过后自动恢复。
- **两边都指向同一个新 IP**，你可以确认新出口，也可以切回原线路。
- **两边不一致或检测结果不完整**，保持暂停，直到重新核验通过。关掉提示框不会放行。

## 不同的 AI，各走哪条线？

比如，Claude 留在东京，ChatGPT 走新加坡，Codex CLI 单独走大阪。只切换其他 AI 的独立线路时，Claude 无需重连。在「AI 分流」里展开服务就能按客户端选节点，无法识别的客户端跟随网页线路。

<details>
<summary><strong>查看 AI 分流界面</strong>　按服务或客户端分配节点</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/routes-dark.png">
  <img src="assets/routes-light.png" width="100%" alt="AI 分流页展开 OpenAI，可分别为 ChatGPT、Codex 和 Codex CLI 设置线路">
</picture>

</details>

<details>
<summary><strong>查看连接检测界面</strong>　对照 Claude 出口、通用出口与本机直连 IP</summary>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/audit-dark.png">
  <img src="assets/audit-light.png" width="100%" alt="连接检测页并排显示三个出口，以及 DNS、WebRTC、Claude Code CLI 和本机环境检查结果">
</picture>

</details>

| 想做什么 | 从这里开始 |
| --- | --- |
| 换个节点试试 | 在「订阅与节点」里测速，点「分配给」选择服务。 |
| 一次添加多个网站 | 在「地址规则」粘贴网址、域名或 IP，选好出口后统一应用。更新内置规则时保留个人配置。 |
| 检查本机环境 | 连接后首页自动检查时区、语言和浏览器设置。先核对差异，再决定是否一键同步。 |
| 追查某个请求 | 在「分流记录」搜索域名，对照预期和实际线路。日志仅保留在本机，最长 7 天，可手动导出。 |

## 快速上手

1. **选安装包**　Mac 需要 macOS 13 或更高版本，M 系列选 Apple 芯片版。Windows 电脑通常选 x64，ARM 设备选 ARM64。
2. **导入线路**　在「订阅与节点」添加订阅或手动节点。ClaudeRoute 不提供代理节点或 AI 账号。
3. **连接并确认出口**　在「AI 分流」选好 Claude 和通用出口，回首页连接。按系统提示完成必要授权，首次核对出口后点「确认并使用」。

<details>
<summary>安装、更新与文件校验</summary>

- **macOS**　打开 DMG，把 ClaudeRoute 拖到「应用程序」。当前版本使用 Apple Development 签名，未经 Apple 公证。
- **Windows**　完整解压 ZIP，保留旁边的 `RunwayNetwork` 文件夹，再运行 `ClaudeRoute.exe`。当前便携包未使用 Authenticode 签名。
- **已有用户**　可在应用内检查更新。有匹配的增量包时优先下载补丁。手动覆盖安装前，请先暂停 AI 请求并完全退出旧版。
- **下载校验**　[最新版本 SHA-256 清单](https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/SHA256SUMS) · [全部历史版本](https://github.com/Klain97710/ClaudeRoute-Releases/releases)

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
