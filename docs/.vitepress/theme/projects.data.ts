import { defineLoader } from 'vitepress'
import { parse } from 'yaml'
import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const file = fileURLToPath(new URL('../../data/projects.yml', import.meta.url))

export interface Data { groups: any[]; projects: any[] }
declare const data: Data
export { data }

export default defineLoader({
  watch: [file],
  load: () => parse(readFileSync(file, 'utf8')) as Data
})
