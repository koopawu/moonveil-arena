const fs = require('node:fs')
const path = require('node:path')

const template = fs.readFileSync(path.join(__dirname, 'src/template.html'), 'utf8')
const html = template.replace(/ASSET_(bg|sheet)/g, (_, name) => {
  const data = fs.readFileSync(path.join(__dirname, 'src', name + '.webp'))
  return 'data:image/webp;base64,' + data.toString('base64')
})
fs.writeFileSync(path.join(__dirname, 'index.html'), html)
