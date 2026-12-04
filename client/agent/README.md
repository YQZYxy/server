# 小鱼 Agent

独立的 LLM 聊天服务与前端, 不再集成在游戏 `client/webui` 中.

## 目录

```
client/agent/
  agent/             Agent 执行器 / 技能 / 工具 / 会话
  config/            服务配置
  routes/            HTTP 与 SSE 接口
  services/          业务服务层
  webui/             独立前端源码 (React + Vite)
  static/            前端构建产物 (Flask 直接托管, 不入库)
  server.py          服务入口
```

## 构建前端

```bash
cd client/agent/webui
npm install
npm run build
```

构建产物输出到 `client/agent/static`.

## 启动服务

```bash
cd client/agent
pip install -r requirements.txt
python server.py
```

默认地址 `http://127.0.0.1:9527`, 根路径直接打开聊天界面.

### 指定参数

```bash
python server.py --host 0.0.0.0 --port 9527
```

### 使用外部 API

```bash
python server.py --api-url https://api.deepseek.com/v1/chat/completions --api-key sk-xxx
```

## 开发模式

```bash
cd client/agent/webui
npm run dev
```

开发服务监听 `5174`, 并把 `/agent` 代理到 `http://127.0.0.1:9527`.