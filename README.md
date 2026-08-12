# AI Canvas (Day 0)

跨 Mac + Windows 的 AI 無限畫布 — 採用 Electron + Konva + React。

## Day 0 已驗證

- Electron 32 + Vite + React 18 + TypeScript 5
- Konva 9 + react-konva:Stage / Layer / Rect / Text / Arrow + wheel zoom + drag camera(無限畫布核心)
- IPC 通道:preload → `window.electronAPI`(後續 native feature 從這裡長)
- 打包:electron-builder Mac(dmg)/ Win(nsis)

## 開發

```bash
npm install
npm run dev          # 開 Electron + Vite HMR
npm run check        # tsc --noEmit
npm run package:mac  # 產 .dmg
npm run package:win  # 產 .exe(在 Mac 上可產 NSIS,需 wine;原生 Win 上跑最穩)
```

## 設計依據

研究報告:`~/.hermes/reports/20260812-AI無限畫布/AI無限畫布研究與設計報告.md`(49KB,8 章節 + 附錄)
SP 決策:`/tmp/ai-canvas-sp/canvas-paradigm-decision.md`

## 後續路線

W1: 7 節點 CLI(基於 `~/Documents/libtv製作平台/libtv知識庫索引/` 38 份文件)
W2: zustand Document Store + JSON Canvas 1.0 序列化
W3: 多模式 view switch(Shot Grid / Free Canvas / Timeline / Storyboard)
W4: Yjs 協作 + electron-builder 雙平台封裝
