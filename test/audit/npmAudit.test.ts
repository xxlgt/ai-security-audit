// @ts-check
import path from 'node:path'
import fs from 'node:fs'
import { npmAudit } from '../npmAudit.ts'
import { getDirName } from '../../helpers/index.ts'

const currentDir = getDirName(import.meta.url)

npmAudit(path.join(currentDir, './data')).then(res => {
  fs.promises.writeFile(
    path.join(currentDir, 'npm-audit-result.json'),
    JSON.stringify(res, null, 2)
  )
})
