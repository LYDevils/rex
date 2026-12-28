# Mia 首页包

`home/` 是 Rex 首页包的源文件：`rex-manifest.json` + `rex-home.json` + `rex-layout.json` + `rex-scripts/`（21 站模块副本，metadata id 已改成文件名 stem，与 layout 的 widgetId 对齐）。

`mia-home.rex.b64` 是打包好的 `mia-home.rex` 的 base64 文本版（连接器推不了二进制）。还原：`base64 -d mia-home.rex.b64 > mia-home.rex`，或直接把 `home/` 里三个 json + `rex-scripts/` 压成 zip 改名 `.rex`。

仓库根目录有 `mia-home.rex` 后，导入链接（Rex 里用链接导入，或下载后导入）：

https://raw.githubusercontent.com/LYDevils/rex/main/mia-home.rex

注意：包内脚本是打包时版本，模块更新后要同步 `home/rex-scripts/` 再推，才会重新打包。
