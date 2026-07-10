# Agent Notes

## 前端 UI 构建

前端为静态构建产物，由后端 Express 从 `frontend/dist/` 托管（见 `backend/server.ts` 的 `DIST_DIR`）。

**修改 `frontend/src/` 下的任何 UI 代码（TSX/TS/CSS）后，必须重新构建才能在浏览器生效：**

```bash
cd frontend && npm run build
```

- 构建无需重启后端服务——刷新浏览器即可（产物文件名带哈希，`index.html` 会自动指向新文件）。
- 后端代码（`backend/`）通过 `tsx` 直接运行，改动后需用 `./restart.sh` 重启服务。
- 验证改动是否进入产物：`rg "<新类名/字符串>" frontend/dist/assets/*.js`
