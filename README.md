<p align="center">
  <a href="https://klain97710.github.io/ClaudeRoute-Releases/">
    <picture>
      <source media="(max-width: 520px) and (prefers-color-scheme: dark)" srcset="assets/route-pass-mobile-dark.png">
      <source media="(max-width: 520px)" srcset="assets/route-pass-mobile-light.png">
      <source media="(prefers-color-scheme: dark)" srcset="assets/route-pass-dark.png">
      <img src="assets/route-pass-light.png" width="100%" alt="访问 ClaudeRoute 官网 · Claude，只走这一条路。请求分流、出口守门、环境检测、一键同步。">
    </picture>
  </a>
</p>

<p align="center">
  <strong>让 Claude 网页版、桌面端和 Claude Code 共用你指定的线路。</strong><br>
  出口 IP 变了，先暂停请求，核对后再放行。
</p>

<p align="center">
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-arm64.dmg"><picture><source media="(max-width: 610px)" srcset="assets/get-mac-arm64.png" width="44%"><img src="assets/get-mac-arm64.png" width="21%" alt="下载 Mac 版 · Apple 芯片"></picture></a>
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-macos-x86_64.dmg"><picture><source media="(max-width: 610px)" srcset="assets/get-mac-intel.png" width="44%"><img src="assets/get-mac-intel.png" width="21%" alt="下载 Mac 版 · Intel"></picture></a>
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-amd64.zip"><picture><source media="(max-width: 610px)" srcset="assets/get-win-x64.png" width="44%"><img src="assets/get-win-x64.png" width="21%" alt="下载 Windows x64 版"></picture></a>
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/ClaudeRoute-windows-arm64.zip"><picture><source media="(max-width: 610px)" srcset="assets/get-win-arm64.png" width="44%"><img src="assets/get-win-arm64.png" width="21%" alt="下载 Windows ARM64 版"></picture></a>
</p>

<p align="center">
  <a href="https://klain97710.github.io/ClaudeRoute-Releases/"><strong>官网</strong></a> · <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest">更新说明</a> · <a href="#从导入到放行">快速上手</a> · <a href="#常见问题">常见问题</a> · <a href="#交流与反馈"><strong>交流群</strong></a>
</p>

**ClaudeRoute 免费开源，无需注册。** 请自备代理订阅或节点，以及自己的 Claude 账号。Mac 需要 macOS 13 或更高版本，M 系列选 Apple 芯片版。大多数 Windows 电脑选 x64。

<details>
<summary><strong>安装、更新与文件校验</strong></summary>

- **macOS**　打开 DMG，把 ClaudeRoute 拖到「应用程序」。目前使用 Apple Development 签名，未经 Apple 公证。
- **Windows**　完整解压 ZIP，保留与 `ClaudeRoute.exe` 同目录的 `RunwayNetwork` 文件夹，再运行程序。便携包未使用 Authenticode 签名。
- **已有用户**　在应用内检查更新，有匹配的补丁时优先下载增量包。手动覆盖安装前，请暂停 AI 请求并完全退出旧版。
- **校验与历史版本**　[最新 SHA-256 清单](https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest/download/SHA256SUMS) · [全部发行版本](https://github.com/Klain97710/ClaudeRoute-Releases/releases)

</details>

## 从导入到放行

1. **给 Claude 选线路。** 在「订阅与节点」导入订阅或添加节点，点节点旁的「分配给」→「Claude」→「应用更改」。日常上网可以另选通用出口。
2. **首次连接，核对出口。** 回到首页点「连接」，按系统提示完成授权。打开「核对 Claude 出口」，对照网页实测 IP 和绑定线路 IP。两边一致且是你预期的出口，再点「确认并使用」。
3. **检查环境，按需同步。** 连接后自动检查时区、语言与地区、浏览器语言、Chrome WebRTC 和 IPv6。点「一键同步」先看预览，点「确认同步」才会修改。需要恢复时，在「系统环境」点「还原」。

<p align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="assets/dialogs-mobile.png">
    <img src="assets/dialogs.png" width="100%" alt="实际界面。核对网页实测 IP 和绑定线路 IP，预览要同步的时区、语言、WebRTC 和 IPv6 设置。图中使用演示数据。">
  </picture>
</p>

## 换了网络，先停下来验票

从公司回到家，节点名称没变，出口 IP 却可能变了。检测到换网、电脑唤醒或切换 Claude 线路时，**出口守门**会先暂停接管的 Claude 请求，再把网页实测 IP、绑定线路 IP 和上次确认的 IP 放在一起核对。

<p align="center">
  <picture>
    <source media="(max-width: 520px)" srcset="assets/gate-mobile.png">
    <img src="assets/gate.png" width="100%" alt="三个出口核验示例。两边都与上次一致时自动放行。两边变成同一个新 IP 时等待你确认。两边不一致时继续暂停，可重新检测或切换线路。">
  </picture>
</p>

检测结果不完整时，请求会继续暂停。关闭提示框不会放行。你可以在首页重新检测，或切回原来的线路。

## 常见问题

<details>
<summary><strong>怎么确认某个请求走了哪条线路？</strong></summary>

在首页打开「分流记录」，搜索域名，例如 `claude.ai`，展开记录就能对照预期线路、实际线路和命中规则。分流日志只保存在本机，最长保留 7 天，可以导出排查。

想比较网络出口，打开「连接检测」即可并排查看 Claude 出口、通用出口和本机直连 IP，也能检查 DNS、WebRTC 和 Claude Code CLI。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/audit-dark.png">
  <img src="assets/audit-light.png" width="100%" alt="连接检测页的三种出口和环境检查结果，均为演示数据">
</picture>

</details>

<details>
<summary><strong>可以给其他网站或 AI 单独选线路吗？</strong></summary>

可以。在「地址规则」一次粘贴多个网址、域名或 IP，选好出口后统一应用。更新内置规则时会保留个人配置。

ChatGPT、Codex 和 Gemini 也可以在「AI 分流」里单独选线路。只切换它们的独立线路时，Claude 不用重连。

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/routes-dark.png">
  <img src="assets/routes-light.png" width="100%" alt="AI 分流页可分别为 ChatGPT、Codex 和 Codex CLI 指定线路">
</picture>

</details>

<details>
<summary><strong>用了 ClaudeRoute，账号就不会受限吗？</strong></summary>

不能保证。ClaudeRoute 帮你控制请求走哪条线路、发现出口变化和环境差异。账号限制由 Anthropic 决定，请遵守服务条款与所在地区的使用要求。

</details>

## 交流与反馈

想讨论使用问题或分享配置经验？[加入 QQ 交流群](https://qm.qq.com/q/QhDpALC4sE)，也可以用 QQ 扫码或搜索群号 `798711103`。

<p align="center">
  <a href="https://qm.qq.com/q/QhDpALC4sE"><img src="assets/qq-group-ticket.png" width="272" alt="点击或用 QQ 扫码加入 ClaudeRoute 使用交流群，群号 798711103"></a>
</p>

报告故障请[提交 Issue](https://github.com/Klain97710/ClaudeRoute-Releases/issues/new)，附上系统、软件版本和复现步骤。在群里或 GitHub 分享截图、日志前，请遮住 IP、域名、订阅链接和账号信息。

## 开源致谢

**感谢 [Licoy](https://github.com/Licoy) 和 [Quosparr](https://github.com/Licoy/Quosparr) 的每一位贡献者。** ClaudeRoute 的账号管理与额度监控基于 Quosparr 开发。打开面板就能看到 Codex 的 5 小时和每周剩余额度、Token 用量热力图，也能切换到 Claude、Gemini 或 Grok 查看额度。

<details>
<summary>查看基于 Quosparr 的额度面板</summary>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/quota-dark.png">
    <img src="assets/quota-light.png" width="340" alt="Codex 额度面板，展示五小时、每周剩余额度和 Token 用量热力图，均为演示数据">
  </picture>
</p>

</details>

如果你主要想看额度和用量，推荐试试 [Quosparr](https://github.com/Licoy/Quosparr)，也欢迎给原项目点一颗 Star。感谢 [Mihomo](https://github.com/MetaCubeX/mihomo) 提供代理与分流内核，[mygo](https://github.com/egoist/mygo) 提供桌面界面框架，标题字体来自 [Noto Serif SC](https://github.com/notofonts/noto-cjk)。

<p align="center">
  <a href="https://github.com/Klain97710/ClaudeRoute-Releases/releases/latest">
    <picture>
      <source media="(max-width: 520px)" srcset="assets/download-ticket-mobile.png">
      <img src="assets/download-ticket.png" width="100%" alt="免费下载 ClaudeRoute 最新正式版，支持 macOS 和 Windows">
    </picture>
  </a>
</p>

**源码与许可**　应用采用 [AGPL-3.0](https://www.gnu.org/licenses/agpl-3.0.html) 许可。在[对应版本的发布页](https://github.com/Klain97710/ClaudeRoute-Releases/releases)下载 `ClaudeRoute-<版本号>-source.zip`，里面包含应用源码、构建说明和第三方声明。GitHub 自动生成的 `Source code` 只包含本分发仓库的文件。

<sub>ClaudeRoute 是独立开源项目，与 Anthropic 无关联。Claude 是 Anthropic 的商标。</sub>
