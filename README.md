# Hermes Agent 远程启动器

手机远程启动电脑上的 Hermes Agent。

## 使用方法

### 1. 安装 ngrok（如果没有）

```bash
# Windows
winget install ngrok.ngrok

# 或者从 https://ngrok.com/download 下载
```

### 2. 启动服务

```bash
# 方法一：双击 start.bat

# 方法二：命令行
cd hermes-launcher
node server.js
```

### 3. 启动 ngrok

在新终端窗口运行：

```bash
ngrok http 8080
```

ngrok 会显示一个公网地址，如：`https://xxxx.ngrok.io`

### 4. 手机访问

打开手机浏览器，访问 ngrok 给出的地址即可。

## 工作原理

1. 电脑运行 Node.js 服务器（端口 8080）
2. ngrok 将本地端口暴露到公网
3. 手机通过 ngrok 地址访问服务器
4. 点击按钮 → 服务器执行 WSL 命令 → 启动 Hermes

## 文件说明

- `server.js` - Node.js 服务器
- `index.html` - 手机端网页界面
- `start.bat` - 一键启动脚本
