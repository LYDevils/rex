# Mia 首页包

纯引用版：包内只有 `rex-manifest.json` + `rex-home.json` + `rex-layout.json`，不带任何模块脚本。layout 按 widgetId（模块 metadata id）+ widgetURL（模块 raw 地址）+ functionId（入口标题 MD5）引用合集订阅里的 21 站模块，模块更新跟合集走、不用重新打包。欧美 8 站的日韩国产入口已加进合集模块本身。

导入顺序：先刷新合集订阅，删旧首页，再导入首页包（两种 .rex 不同：合集用订阅链接添加，首页包下载后导入）。

`home/` 是源文件，`build-home.py` 从 `rex-layout.json` + `collection.rex` 生成 `mia-home.rex`；`mia-home.rex.b64` 是打包结果的 base64 文本版（连接器推不了二进制）。仓库根目录 `mia-home.rex` 导入链接：

https://raw.githubusercontent.com/LYDevils/rex/main/mia-home.rex

`rex-scripts/` 是旧打包版的脚本副本，纯引用版不再使用。
