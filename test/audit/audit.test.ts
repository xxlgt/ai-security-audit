import path from 'node:path'
import fs from 'node:fs'
import { getDirName } from '../../helpers/index.ts'
import { audit } from '../index.ts'

const currentDir = getDirName(import.meta.url)
audit(path.join(currentDir, './data'), {}).then(res => {
  fs.promises.writeFile(
    path.join(currentDir, 'npm-audit-normalized-result.json'),
    JSON.stringify(res, null, 2)
  )
})
