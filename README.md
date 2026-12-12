# BlazeAndCave's Advancements Pack 数据包汉化版

> 基于官方 [BlazeAndCave's Advancements Pack](https://modrinth.com/datapack/blazeandcaves-advancements-pack) 各 MC 版本最高支持的数据包版本，完成**玩家可见文本全汉化（成就、进度、界面文本）**。
>
> 本仓库当前发布 **Minecraft 1.17 ~ 26.4 系列（35 个游戏版本 / 22 个数据包版本）**

## 为什么使用汉化数据包（而非官方资源包）

官方通常通过**资源包（resource pack）**发布语言文件来实现汉化。但资源包需要每位玩家在客户端下载并启用，进服时还要额外加载；服务器一旦执行 `/reload`，客户端资源包与数据包内容容易出现不同步，部署和维护都比较麻烦。

本项目改为把汉化文本直接写进**数据包（datapack）**的 JSON / mcfunction（成就标题、描述、提示文本全部替换为中文文本），玩家**无需下载任何资源包**，服务器端 `/reload` 即可生效，多人游戏也不依赖客户端资源包，部署维护更简单。

## 版本与数据包对应表（完整 35 个版本）

> 每个 MC 版本只取它「最高支持」的 BACAP 数据包版本；同一数据包覆盖的多个游戏版本各自建一个目录、内容相同。

| Minecraft | 数据包版本 | 文件名 |
|---|---|---|
| 1.17 | 1.12.4 | `BACAP-1.12.4-zh_cn.zip` |
| 1.17.1 | 1.12.4 | `BACAP-1.12.4-zh_cn.zip` |
| 1.18 | 1.13.3 | `BACAP-1.13.3-zh_cn.zip` |
| 1.18.1 | 1.13.3 | `BACAP-1.13.3-zh_cn.zip` |
| 1.18.2 | 1.13.8 | `BACAP-1.13.8-zh_cn.zip` |
| 1.19 | 1.14.6 | `BACAP-1.14.6-zh_cn.zip` |
| 1.19.1 | 1.15.3 | `BACAP-1.15.3-zh_cn.zip` |
| 1.19.2 | 1.15.3 | `BACAP-1.15.3-zh_cn.zip` |
| 1.19.3 | 1.15.3 | `BACAP-1.15.3-zh_cn.zip` |
| 1.19.4 | 1.15.4 | `BACAP-1.15.4-zh_cn.zip` |
| 1.20 | 1.16.2 | `BACAP-1.16.2-zh_cn.zip` |
| 1.20.1 | 1.16.2 | `BACAP-1.16.2-zh_cn.zip` |
| 1.20.2 | 1.16.3 | `BACAP-1.16.3-zh_cn.zip` |
| 1.20.3 | 1.16.7 | `BACAP-1.16.7-zh_cn.zip` |
| 1.20.4 | 1.16.7 | `BACAP-1.16.7-zh_cn.zip` |
| 1.20.5 | 1.16.9 | `BACAP-1.16.9-zh_cn.zip` |
| 1.20.6 | 1.16.9 | `BACAP-1.16.9-zh_cn.zip` |
| 1.21 | 1.17.2 | `BACAP-1.17.2-zh_cn.zip` |
| 1.21.1 | 1.17.2 | `BACAP-1.17.2-zh_cn.zip` |
| 1.21.2 | 1.17.3 | `BACAP-1.17.3-zh_cn.zip` |
| 1.21.3 | 1.17.3 | `BACAP-1.17.3-zh_cn.zip` |
| 1.21.4 | 1.18.1 | `BACAP-1.18.1-zh_cn.zip` |
| 1.21.5 | 1.18.3 | `BACAP-1.18.3-zh_cn.zip` |
| 1.21.6 | 1.19 | `BACAP-1.19-zh_cn.zip` |
| 1.21.7 | 1.19.1 | `BACAP-1.19.1-zh_cn.zip` |
| 1.21.8 | 1.19.1 | `BACAP-1.19.1-zh_cn.zip` |
| 1.21.9 | 1.20.1 | `BACAP-1.20.1-zh_cn.zip` |
| 1.21.10 | 1.20.1 | `BACAP-1.20.1-zh_cn.zip` |
| 1.21.11 | 1.20.2 | `BACAP-1.20.2-zh_cn.zip` |
| 26.1 | 1.20.3 | `BACAP-1.20.3-zh_cn.zip` |
| 26.1.1 | 1.20.3 | `BACAP-1.20.3-zh_cn.zip` |
| 26.1.2 | 1.20.3 | `BACAP-1.20.3-zh_cn.zip` |
| 26.2 | 1.21 | `BACAP-1.21-zh_cn.zip` |
| 26.3 | 1.21.1 | `BACAP-1.21.1-zh_cn.zip` |
| 26.4 | 1.22 | `BACAP-1.22-zh_cn.zip` |

## 目录结构

```
BACAP/
├─ source/<游戏版本>/     汉化后的数据包源码（可直接编辑的 JSON / mcfunction）
├─ 成品/<游戏版本>/       可直接使用的汉化 zip
└─ 工作文件/              汉化工具链（bacap.js + 词典 + 下载清单）
```

## 使用方法

把 `成品/<游戏版本>/` 里的 zip 放进 `worlds/<世界名>/datapacks/`（单人）或 `world/datapacks/`（服务器），然后重启游戏 / 执行 `/reload` 即可。

## 许可协议

本项目基于官方 BlazeAndCave's Advancements Pack，遵循其原有许可协议。翻译改动同样遵循该协议。

## 支持我们

如果这些汉化版对您有帮助，欢迎点亮右上角的 Star 支持我们！
