import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import {
  createVuetify0Service,
  VUETIFY0_COMPONENTS,
  VUETIFY0_COMPOSABLES,
  VUETIFY0_EXPORTS,
  VUETIFY0_RELEASE,
  vuetify0InventorySize,
} from '#services/vuetify0'

const ADDED_COMPOSABLES = [
  'createCalendar',
  'createDatePicker',
  'createTimePicker',
  'useFocusTrap',
  'useTour',
  'useTypeahead',
] as const

const ADDED_COMPONENTS = [
  'Alert',
  'DataGrid',
  'DataTable',
  'DatePicker',
  'DateRangePicker',
  'Kanban',
  'Menu',
  'Otp',
  'ScrollArea',
  'TimePicker',
  'Tour',
  'Virtualizer',
] as const

describe('vuetify0 inventory', () => {
  it('matches the @vuetify/v0 1.5.0 barrels', () => {
    const size = vuetify0InventorySize()

    expect(VUETIFY0_RELEASE).toBe('1.5.0')
    expect(size.composables).toBe(77)
    expect(size.components).toBe(52)
    expect(size.categories).toContain('semantic')
    expect(VUETIFY0_EXPORTS.popover.path).toBe('@vuetify/v0/popover')
    expect(VUETIFY0_EXPORTS.theme.exports['adapters/unhead']).toBeTruthy()

    for (const name of ADDED_COMPOSABLES) {
      const found = Object.values(VUETIFY0_COMPOSABLES).some(category => name in category.composables)
      expect(found, name).toBe(true)
    }

    for (const name of ADDED_COMPONENTS) {
      expect(VUETIFY0_COMPONENTS[name], name).toBeTruthy()
    }
  })

  it('publishes those counts and drops the pre-release claim', async () => {
    const service = createVuetify0Service()
    const composables = await service.getComposableList()
    const components = await service.getComponentList()

    expect(composables.content[0].text).toContain('77 tree-shakeable composables')
    expect(composables.content[0].text).toContain('10 categories')
    expect(composables.content[0].text).not.toContain('pre-release')
    expect(components.content[0].text).toContain('52 headless components')
  })

  it('keeps the README counts in step with the inventory', () => {
    const readme = readFileSync(new URL('../../README.md', import.meta.url), 'utf8')
    const size = vuetify0InventorySize()

    expect(readme).toContain(`List all ${size.composables} composables`)
    expect(readme).toContain(`List all ${size.components} headless components`)
    expect(readme).toContain('2.x, 3.x, and 4.x')
  })
})
