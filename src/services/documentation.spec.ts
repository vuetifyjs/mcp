import { describe, expect, it } from 'vitest'
import { createDocumentationService, INSTALLATION_PLATFORMS, UPGRADE_FROM_VERSIONS } from '#services/documentation'

describe('installation guides', () => {
  it('cdn guides track Vuetify 4 and Vue 3', () => {
    for (const platform of ['cdn', 'cdn-esm'] as const) {
      const markdown = INSTALLATION_PLATFORMS[platform].markdown

      expect(markdown).toContain('vuetify@4')
      expect(markdown).toContain('vue@3')
      expect(markdown).toContain('4.4.2')
      expect(markdown).not.toContain('vuetify@3')
      expect(markdown).not.toContain('vue@3.0.0')
    }

    expect(INSTALLATION_PLATFORMS.cdn.markdown).toContain('vuetify.min.js')
    expect(INSTALLATION_PLATFORMS['cdn-esm'].markdown).toContain('vuetify.esm.js')
  })

  it('tells every Vuetify install path that 4.x is current', async () => {
    const documentation = createDocumentationService()
    const guide = await documentation.getInstallationGuide({ platform: 'vite', ssr: false, fresh: false })

    expect(guide.content[0].text).toContain('Current Vuetify release is 4.4.2')
    expect(guide.content[0].text).toContain('get_v3_upgrade_playbook')
  })

  it('v0 install guide no longer lists removed composable names', () => {
    const markdown = INSTALLATION_PLATFORMS.vuetify0.markdown

    expect(markdown).toContain('@vuetify/v0 1.5.0')
    expect(markdown).not.toContain('useRegistry')
    expect(markdown).not.toContain('useSelection')
    expect(markdown).not.toContain('selection.tickets')
  })

  it('v3 to v4 upgrade names the current 4.x release', () => {
    expect(UPGRADE_FROM_VERSIONS.v3.markdown).toContain('4.4.2')
    expect(UPGRADE_FROM_VERSIONS.v3.markdown).toContain('vuetify@^4.0.0')
  })
})
