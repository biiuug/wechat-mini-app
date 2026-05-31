# WeChat Mini Program Test App

Minimal WeChat Mini Program scaffold for phone testing and CI upload experiments.

## Local DevTools

Open the project in WeChat Developer Tools:

```powershell
npm run devtools:open
```

If the CLI is not enabled yet, open `D:\dev\WeChatDevTools\微信开发者工具.exe`, log in with WeChat, then enable the service port in:

Settings -> Security -> Service Port

## Phone Preview

After logging into WeChat Developer Tools:

```powershell
npm run preview
```

This asks DevTools to generate a preview QR code for your phone. Scan it from WeChat.

## Upload Test Build

To upload a development version to the WeChat backend, you need:

- A real Mini Program AppID from `mp.weixin.qq.com`
- A CI upload private key from the Mini Program admin backend
- Your account added as a developer/tester

Then run:

```powershell
$env:WX_APPID="your_appid"
$env:WX_PRIVATE_KEY_PATH="D:\path\to\private.key"
$env:WX_VERSION="0.1.0"
$env:WX_DESC="test upload"
npm install
npm run upload
```

The upload creates a development/trial build. It does not publish the app publicly; public release still requires WeChat review.

