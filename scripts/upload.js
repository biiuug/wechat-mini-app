const ci = require('miniprogram-ci')

const required = ['WX_APPID', 'WX_PRIVATE_KEY_PATH']
const missing = required.filter((name) => !process.env[name])

if (missing.length > 0) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`)
  process.exit(1)
}

const project = new ci.Project({
  appid: process.env.WX_APPID,
  type: 'miniProgram',
  projectPath: process.cwd(),
  privateKeyPath: process.env.WX_PRIVATE_KEY_PATH,
  ignores: ['node_modules/**/*', '.git/**/*']
})

ci.upload({
  project,
  version: process.env.WX_VERSION || '0.1.0',
  desc: process.env.WX_DESC || 'Automated test upload',
  robot: Number(process.env.WX_ROBOT || 1),
  setting: {
    es6: true,
    minify: true,
    minifyJS: true,
    minifyWXML: true,
    minifyWXSS: true,
    autoPrefixWXSS: true
  },
  onProgressUpdate: console.log
}).catch((error) => {
  console.error(error)
  process.exit(1)
})

