/**
 * Registers tools for documentation-related features.
 *
 * Includes functionality to fetch installation guides and other documentation.
 */
import type { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { z } from 'zod'

import { AVAILABLE_FEATURES, createDocumentationService, INSTALLATION_PLATFORMS, UPGRADE_FROM_VERSIONS, V4_BREAKING_CHANGES } from '#services/documentation'
import type { InstallationPlatform, AvailableFeature, UpgradeFromVersion, V4BreakingChangeCategory } from '#services/documentation'
import { V3_BREAKING_CHANGES, getV3BreakingChanges } from '#services/v3-breaking-changes'
import type { V3BreakingChangeCategory } from '#services/v3-breaking-changes'
import { createV3UpgradeService } from '#services/v3-upgrade'
import { createMigrationService } from '#services/migrations'
import { KNOWN_VERSIONS } from '../data/migrations/index.js'
import type { MigrationCategory } from '../data/migrations/schema.js'
import { createVuetify0Service, vuetify0InventorySize, VUETIFY0_COMPOSABLES, VUETIFY0_COMPONENTS } from '#services/vuetify0'
import type { Vuetify0Category, Vuetify0Component } from '#services/vuetify0'

const MIGRATION_CATEGORIES: MigrationCategory[] = [
  'styles',
  'theme',
  'display',
  'grid',
  'typography',
  'elevation',
  'components',
  'composables',
  'directives',
  'utilities',
]

export async function registerDocumentationTools (server: McpServer) {
  const platforms = Object.keys(INSTALLATION_PLATFORMS) as [InstallationPlatform, ...InstallationPlatform[]]
  const features = Object.keys(AVAILABLE_FEATURES) as [AvailableFeature, ...AvailableFeature[]]
  const upgradeVersions = Object.keys(UPGRADE_FROM_VERSIONS) as [UpgradeFromVersion, ...UpgradeFromVersion[]]
  const breakingChangeCategories = Object.keys(V4_BREAKING_CHANGES) as [V4BreakingChangeCategory, ...V4BreakingChangeCategory[]]

  const documentation = createDocumentationService()
  const migrations = createMigrationService()
  const vuetify0 = createVuetify0Service()

  // Vuetify tools
  server.tool(
    'get_installation_guide',
    'Get detailed information about how to install Vuetify in a variety of environments.',
    {
      platform: z.enum(platforms).default('vite').describe(`The platform for which to get the installation guide. Available platforms: ${platforms.join(', ')}`),
      ssr: z.boolean().default(false).describe('Whether to return the SSR version of the installation guide.'),
      fresh: z.boolean().default(false).describe('Whether the user has an existing project or is starting fresh.'),
    },
    {
      title: 'Get installation guide',
      readOnlyHint: true,
    },
    documentation.getInstallationGuide,
  )

  server.tool(
    'get_feature_guides',
    'Get a list of available features in the documentation.',
    {
      title: 'Get feature guides',
      readOnlyHint: true,
    },
    documentation.getFeatureGuides,
  )

  server.tool(
    'get_feature_guide',
    'Get the information about a specific feature in the documentation.',
    {
      feature: z.enum(features).describe(`The feature for which to get the documentation. Available features: ${features.join(', ')}`),
    },
    {
      title: 'Get feature guide',
      readOnlyHint: true,
    },
    documentation.getFeatureGuide,
  )

  server.tool(
    'get_exposed_exports',
    'Get a list of exports from the Vuetify npm package',
    {
      title: 'Get exposed exports',
      readOnlyHint: true,
    },
    documentation.getExposedExports,
  )

  server.tool(
    'get_frequently_asked_questions',
    'Get a list of frequently asked questions about Vuetify.',
    {
      title: 'Get frequently asked questions',
      readOnlyHint: true,
    },
    documentation.getFrequentlyAskedQuestions,
  )

  server.tool(
    'get_release_notes_by_version',
    'Get release notes for one or more versions of Vuetify.',
    {
      version: z.string().describe('One or more Vuetify versions for which to get the release notes.').default('latest'),
    },
    {
      title: 'Get release notes by version',
      readOnlyHint: true,
    },
    documentation.getReleaseNotesByVersion,
  )

  server.tool(
    'get_vuetify_one_installation_guide',
    'Get the README contents for @vuetify/one package from GitHub, including installation and usage instructions.',
    {
      title: 'Get Vuetify One installation guide',
      readOnlyHint: true,
    },
    documentation.getVuetifyOneInstallationGuide,
  )

  // Upgrade Tools
  server.tool(
    'get_upgrade_guide',
    'Get the raw upgrade guide markdown for migrating between Vuetify major versions (v1.5→v2, v2.7→v3, v3→v4). For machine-actionable rules, use get_upgrade_plan and get_upgrade_rules instead.',
    {
      version: z.enum(upgradeVersions).describe(`The source Vuetify version to upgrade from. Available versions: ${upgradeVersions.join(', ')}`),
    },
    {
      title: 'Get upgrade guide',
      readOnlyHint: true,
    },
    documentation.getUpgradeGuide,
  )

  const knownVersions = [...KNOWN_VERSIONS] as [string, ...string[]]
  const migrationCategories = [...MIGRATION_CATEGORIES] as [MigrationCategory, ...MigrationCategory[]]

  server.tool(
    'get_upgrade_plan',
    'Get a structured upgrade plan for migrating between Vuetify versions. Resolves multi-hop migrations (e.g., v2→v4 becomes v2→v3→v4). Returns tooling recommendations, effort estimates, and a rule index per hop. This is the first call agents should make when planning a migration. After scanning, agents MUST emit findings using the MigrationReceipt schema (see get_migration_receipt_schema).',
    {
      from: z.string().describe(`Source Vuetify version to upgrade from. Examples: v1, v2, v3, 2.7, 3. Known versions: ${knownVersions.join(', ')}`),
      to: z.string().describe(`Target Vuetify version to upgrade to. Examples: v2, v3, v4, latest. Known versions: ${knownVersions.join(', ')}`),
    },
    {
      title: 'Get upgrade plan',
      readOnlyHint: true,
    },
    migrations.getUpgradePlan,
  )

  server.tool(
    'get_upgrade_rules',
    'Get full machine-actionable migration rules for Vuetify upgrades. Each rule includes: detect.grep patterns for scanning code, replace mappings, codemod hints, and revert snippets for incremental migration. Filter by rule IDs, category, or component. After scanning with detect.grep, agents MUST emit findings using the MigrationReceipt schema (see get_migration_receipt_schema).',
    {
      from: z.string().describe(`Source Vuetify version to upgrade from. Examples: v1, v2, v3, 2.7, 3`),
      to: z.string().describe(`Target Vuetify version to upgrade to. Examples: v2, v3, v4, latest`),
      ids: z.array(z.string()).optional().describe('Optional array of specific rule IDs to fetch (e.g., ["v4/typography-classes", "v4/css-layers"])'),
      category: z.enum(migrationCategories).optional().describe(`Optional category to filter by. Available: ${migrationCategories.join(', ')}`),
      component: z.string().optional().describe('Optional component name to filter by (e.g., "VSnackbar", "VBtn", "VSelect")'),
    },
    {
      title: 'Get upgrade rules',
      readOnlyHint: true,
    },
    migrations.getUpgradeRules,
  )

  server.tool(
    'get_migration_receipt_schema',
    'Get the MigrationReceipt schema that agents MUST use when reporting migration findings. The MCP server returns rules; client agents scan user code and emit receipts in this format. Includes confidence guidance: high (→ auto) for exact match + codemod, medium/low (→ review) for partial matches. Returns both the receipt schema and the batch envelope (MigrationReceiptReport).',
    {
      title: 'Get migration receipt schema',
      readOnlyHint: true,
    },
    migrations.getMigrationReceiptSchema,
  )

  server.tool(
    'get_v4_breaking_changes',
    '[DEPRECATED: Use get_upgrade_rules({ from: "v3", to: "v4" }) instead] Get Vuetify 4 breaking changes, optionally filtered by category. Returns migration guidance for each change.',
    {
      category: z.enum(breakingChangeCategories).optional().describe(`Optional category to filter by. Available categories: ${breakingChangeCategories.join(', ')}. Omit to get all breaking changes.`),
    },
    {
      title: 'Get Vuetify 4 breaking changes',
      readOnlyHint: true,
    },
    documentation.getV4BreakingChanges,
  )

  const v3Categories = Object.keys(V3_BREAKING_CHANGES) as [V3BreakingChangeCategory, ...V3BreakingChangeCategory[]]
  const v3Upgrade = createV3UpgradeService()

  server.tool(
    'get_v3_breaking_changes',
    'Vuetify 2 → 3 breaking changes, optionally filtered by category (setup, layout, theme, components, gotchas, …). High-pain categories include before/after snippets. Omit category to get all.',
    {
      category: z.enum(v3Categories).optional().describe(
        `Optional category to filter by. Available categories: ${v3Categories.join(', ')}. Omit to get all breaking changes.`,
      ),
    },
    {
      title: 'Get Vuetify 3 breaking changes',
      readOnlyHint: true,
    },
    getV3BreakingChanges,
  )

  server.tool(
    'get_v2_to_v3_component_map',
    'v2 component → v3.13 status (core, renamed, removed, replaced) with notes and issue links.',
    {
      title: 'Get Vuetify 2 to 3 component map',
      readOnlyHint: true,
    },
    v3Upgrade.getV2ToV3ComponentMap,
  )

  server.tool(
    'get_v3_upgrade_playbook',
    'Start here for Vuetify 2 → 3. Ordered phases: baseline e2e, Vue 3 prerequisite, bundler/Nuxt, eslint --fix, component map, breaking-change scan. Target vuetify@^3.13. Do not upgrade to v4.',
    {
      title: 'Get Vuetify 2 to 3 upgrade playbook',
      readOnlyHint: true,
    },
    v3Upgrade.getV3UpgradePlaybook,
  )

  server.tool(
    'get_v3_upgrade_baseline_recipe',
    'Playwright recipe to snapshot the current Vuetify 2 app before upgrading (upgrade-baseline/) and re-run after (upgrade-after/). Functional e2e is the source of truth; screenshots are classified, not a CI gate.',
    {
      title: 'Get Vuetify 2 to 3 upgrade baseline recipe',
      readOnlyHint: true,
    },
    v3Upgrade.getV3UpgradeBaselineRecipe,
  )

  // Vuetify0 (@vuetify/v0) Tools
  server.tool(
    'get_vuetify0_installation_guide',
    'Get the README contents for @vuetify/v0 (Vuetify0) package from GitHub, including installation and usage instructions for this headless meta-framework.',
    {
      title: 'Get Vuetify0 installation guide',
      readOnlyHint: true,
    },
    vuetify0.getInstallationGuide,
  )

  server.tool(
    'get_vuetify0_package_guide',
    'Get the package-specific documentation for @vuetify/v0 from GitHub.',
    {
      title: 'Get Vuetify0 package guide',
      readOnlyHint: true,
    },
    vuetify0.getPackageGuide,
  )

  const inventory = vuetify0InventorySize()

  server.tool(
    'get_vuetify0_composable_list',
    `Get a comprehensive list of all ${inventory.composables} composables available in @vuetify/v0, organized by category (${inventory.categories.join(', ')}).`,
    {
      title: 'Get Vuetify0 composable list',
      readOnlyHint: true,
    },
    vuetify0.getComposableList,
  )

  server.tool(
    'get_vuetify0_component_list',
    `Get a list of all ${inventory.components} headless components available in @vuetify/v0.`,
    {
      title: 'Get Vuetify0 component list',
      readOnlyHint: true,
    },
    vuetify0.getComponentList,
  )

  const categories = Object.keys(VUETIFY0_COMPOSABLES) as [Vuetify0Category, ...Vuetify0Category[]]
  const components = Object.keys(VUETIFY0_COMPONENTS) as [Vuetify0Component, ...Vuetify0Component[]]

  server.tool(
    'get_vuetify0_composable_guide',
    'Get detailed documentation and source code for a specific @vuetify/v0 composable.',
    {
      category: z.enum(categories).describe(`The category of the composable. Available categories: ${categories.join(', ')}`),
      name: z.string().describe('The name of the composable (e.g., "createContext", "useSelection", "useTheme")'),
    },
    {
      title: 'Get Vuetify0 composable guide',
      readOnlyHint: true,
    },
    vuetify0.getComposableGuide,
  )

  server.tool(
    'get_vuetify0_component_guide',
    'Get detailed documentation and source code for a specific @vuetify/v0 component.',
    {
      name: z.enum(components).describe(`The name of the component. Available components: ${components.join(', ')}`),
    },
    {
      title: 'Get Vuetify0 component guide',
      readOnlyHint: true,
    },
    vuetify0.getComponentGuide,
  )

  server.tool(
    'get_vuetify0_exports_list',
    'Get a list of all subpath exports available in @vuetify/v0 (utilities, types, constants, date, data-table, palettes, theme, locale, logger, and more).',
    {
      title: 'Get Vuetify0 exports list',
      readOnlyHint: true,
    },
    vuetify0.getExportsList,
  )

  server.tool(
    'get_vuetify0_skill',
    'Get the latest SKILL.md reference for @vuetify/v0 — a compact guide with patterns, anti-patterns, and common mistakes optimized for AI coding assistants.',
    {
      title: 'Get Vuetify0 skill',
      readOnlyHint: true,
    },
    vuetify0.getSkill,
  )
}
