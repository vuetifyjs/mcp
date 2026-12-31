import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { InMemoryTransport } from '@modelcontextprotocol/sdk/inMemory.js'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { afterEach, describe, expect, it } from 'vitest'

import { registerApiResources } from '#resources/api'

const scratch: string[] = []

afterEach(() => {
  for (const dir of scratch.splice(0)) {
    rmSync(dir, { recursive: true, force: true })
  }
})

async function listApiResources (cache: string) {
  const previous = process.env.VUETIFY_MCP_CACHE
  process.env.VUETIFY_MCP_CACHE = cache

  const server = new McpServer({ name: 'test', version: '1' })
  await registerApiResources(server)

  const [clientTransport, serverTransport] = InMemoryTransport.createLinkedPair()
  const client = new Client({ name: 'test', version: '1' })

  await server.connect(serverTransport)
  await client.connect(clientTransport)

  try {
    return await client.listResources()
  } finally {
    await client.close()
    await server.close()

    if (previous === undefined) {
      delete process.env.VUETIFY_MCP_CACHE
    } else {
      process.env.VUETIFY_MCP_CACHE = previous
    }
  }
}

describe('api resources', () => {
  it('lists nothing when the cache directory does not exist', async () => {
    const root = join(mkdtempSync(join(tmpdir(), 'vuetify-mcp-')), 'missing')
    scratch.push(join(root, '..'))

    const listed = await listApiResources(root)

    expect(listed.resources).toEqual([])
    expect(existsSync(root)).toBe(false)
  })

  it('lists cached version directories', async () => {
    const root = mkdtempSync(join(tmpdir(), 'vuetify-mcp-'))
    scratch.push(root)
    mkdirSync(join(root, '4.4.2'))
    writeFileSync(join(root, 'notes.txt'), 'not a version')

    const listed = await listApiResources(root)

    expect(listed.resources).toEqual([
      {
        uri: 'vuetify://api@4.4.2.json',
        name: 'Vuetify API Types (4.4.2)',
        mimeType: 'application/json',
      },
    ])
  })
})
