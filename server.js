const http = require('http');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const PORT = 8080;

// CORS 头
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

// 启动 Hermes
function startHermes() {
  return new Promise((resolve, reject) => {
    const cmd = 'wsl -d Ubuntu -- bash -l -c "cd /home/gjf_api && /home/gjf_api/.local/bin/hermes"';
    exec(cmd, { timeout: 5000 }, (error, stdout, stderr) => {
      if (error) {
        // 超时是正常的（Hermes 会持续运行）
        if (error.killed) {
          resolve({ status: 'started', message: 'Hermes 已启动' });
        } else {
          resolve({ status: 'error', message: error.message });
        }
      } else {
        resolve({ status: 'started', message: 'Hermes 已启动' });
      }
    });
  });
}

// 检查 Hermes 是否运行
function checkHermes() {
  return new Promise((resolve) => {
    exec('wsl -d Ubuntu -- pgrep -f hermes', { timeout: 5000 }, (error, stdout) => {
      resolve({ running: !error && stdout.trim().length > 0 });
    });
  });
}

// 创建服务器
const server = http.createServer(async (req, res) => {
  // CORS
  if (req.method === 'OPTIONS') {
    res.writeHead(200, cors);
    res.end();
    return;
  }

  const url = new URL(req.url, `http://localhost:${PORT}`);

  // 主页面
  if (url.pathname === '/' || url.pathname === '/index.html') {
    const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf-8');
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
    return;
  }

  // 启动 Hermes
  if (url.pathname === '/api/start' && req.method === 'POST') {
    try {
      const result = await startHermes();
      res.writeHead(200, { ...cors, 'Content-Type': 'application/json' });
      res.end(JSON.stringify(result));
    } catch (err) {
      res.writeHead(500, { ...cors, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'error', message: err.message }));
    }
    return;
  }

  // 检查状态
  if (url.pathname === '/api/status') {
    try {
      const status = await checkHermes();
      res.writeHead(200, { ...cors, 'Content-Type': 'application/json' });
      res.end(JSON.stringify(status));
    } catch (err) {
      res.writeHead(500, { ...cors, 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ running: false }));
    }
    return;
  }

  // 404
  res.writeHead(404);
  res.end('Not found');
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`\n🚀 Hermes 启动器服务器运行中`);
  console.log(`   本地访问: http://localhost:${PORT}`);
  console.log(`   手机访问: 需要启动 ngrok\n`);
  console.log(`启动 ngrok: ngrok http ${PORT}\n`);
});
