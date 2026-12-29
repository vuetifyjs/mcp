/**
 * Provides documentation-related services for @vuetify/v0 (Vuetify0).
 *
 * Vuetify0 is a headless meta-framework for building UI libraries with Vue 3.
 * It provides unstyled, composable building blocks for creating design systems.
 */
import octokit from '#plugins/octokit'

export const VUETIFY0_COMPOSABLES = {
  foundation: {
    name: 'Foundation',
    description: 'Factory functions for creating reusable patterns',
    composables: {
      createContext: 'Create reusable context for sharing state across components using Vue\'s provide/inject',
      createTrinity: 'Create context provider/consumer pattern utilities returning a 3-item tuple',
      createPlugin: 'Create Vue plugins with standardized patterns',
    },
  },
  registration: {
    name: 'Registration',
    description: 'Manage collections and registries',
    composables: {
      createQueue: 'Registry queue management',
      createRegistry: 'Foundation for registration-based systems with automatic indexing',
      createTimeline: 'Bounded undo/redo system with fixed-size history',
      createTokens: 'Design token management system with aliases and resolution',
    },
  },
  selection: {
    name: 'Selection',
    description: 'Manage selection state in collections',
    composables: {
      createModel: 'Value store layer extending createRegistry with a reactive Set of selected IDs and useProxyModel sync',
      createSelection: 'Creates a selection instance for managing multiple selected items (factory function)',
      createGroup: 'Creates a group instance with batch selection operations (extends createSelection)',
      createSingle: 'Creates a single-selection instance (enforces only one selected item)',
      createStep: 'Creates a step/stepper instance for managing multi-step processes',
      createNested: 'Manage nested/hierarchical context structures with parent-child relationships',
    },
  },
  forms: {
    name: 'Forms',
    description: 'Form handling and validation',
    composables: {
      createCalendar: 'Gregorian month grid with single and range selection. Days outside min and max are disabled, and a list or a predicate can disable individual days.',
      createCombobox: 'Combobox state management with filtering, selection, and keyboard navigation',
      createDatePicker: 'Picker chrome around a month grid: a text field, open state, and named presets. The grid itself is createCalendar.',
      createForm: 'Form state management and validation',
      createInput: 'Input state management with focus, validation, and accessibility',
      createNumberField: 'Number field state with increment/decrement, step, and min/max constraints',
      createNumeric: 'Numeric formatting and parsing utilities for number inputs',
      createOtp: 'Fixed-length one-time-password or verification-code value with pattern-gated entry and completion detection.',
      createRating: 'Rating state management with hover preview and half-star support',
      createSlider: 'Slider state management: value math, step snapping, percentage conversion, and multi-thumb support',
      createTimePicker: 'Segmented time value with hour, minute, and second fields, 12/24-hour modes, meridiem handling, step snapping, and min/max bounds.',
      createValidation: 'Per-input validation built on createGroup',
    },
  },
  system: {
    name: 'System',
    description: 'DOM observers and event handlers with automatic cleanup',
    composables: {
      useClickOutside: 'Detect clicks outside an element',
      useDelay: 'Schedule open and close transitions with start, stop, pause, and resume controls and a reactive view of the pending delay.',
      useDragDrop: 'Headless drag-and-drop primitive. Owns two registries — draggables and zones — plus the active-drag state.',
      useEventListener: 'Event listener management with auto-cleanup',
      useFocusTrap: 'Confines Tab and Shift+Tab to a root element, focuses into it on activate, and restores the previously focused element on deactivate.',
      useHotkey: 'Keyboard hotkey/shortcut handling',
      useImage: 'Tracks image loading state as a reactive state machine with idle, loading, loaded, and error states.',
      useIntersectionObserver: 'Detect element visibility changes',
      useLazy: 'Deferred/lazy evaluation of expensive computations',
      useMediaQuery: 'Reactive CSS media query matching',
      useMutationObserver: 'Observe DOM mutations',
      usePopover: 'Native popover API behavior with CSS anchor positioning',
      usePresence: 'Animate enter/exit transitions with DOM presence tracking',
      useRaf: 'Scope-disposed safe requestAnimationFrame',
      useResizeObserver: 'Detect element dimension changes',
      useRovingFocus: 'Roving tabindex for keyboard navigation within composite widgets',
      useTimer: 'Reactive timer with pause/resume support',
      useToggleScope: 'Conditionally manages an effect scope based on a reactive boolean',
      useTypeahead: 'Prefix-matches typed characters against a list, accumulates them for one second, and cycles on a repeated letter.',
      useVirtualFocus: 'Virtual focus via aria-activedescendant for keyboard navigation',
    },
  },
  plugins: {
    name: 'Plugins',
    description: 'Core system utilities',
    composables: {
      useBreakpoints: 'Responsive breakpoint detection',
      useDate: 'Date utilities and formatting',
      useFeatures: 'Feature flag management',
      useHydration: 'SSR hydration utilities',
      useLocale: 'Internationalization support',
      useLogger: 'Logging system',
      useNotifications: 'Notification management built on createRegistry and createQueue',
      usePermissions: 'Permission management',
      useReducedMotion: 'Respect or override the user\'s `prefers-reduced-motion` setting, with a reactive flag and a body data attribute for CSS-only consumers.',
      useRules: 'Validation rule composable with Standard Schema support',
      useRtl: 'RTL (right-to-left) direction detection with adapter pattern',
      useStack: 'Stack-based state management for layered contexts (dialogs, menus, etc.)',
      useStorage: 'Storage abstraction (localStorage/sessionStorage)',
      useTheme: 'Theme switching and CSS variable management',
      useTooltip: 'Shares tooltip open/close/skip delay defaults across a region, so nearby tooltips open instantly once one is already open.',
      useTour: 'Headless guided-tour sequencer: step collection, activator registry, form-gated navigation, programmatic activate/deactivate, and per-step enter/leave/completed handlers plus events. Built on `createStep`, `createRegistry`, and `createForm`.',
    },
  },
  data: {
    name: 'Data',
    description: 'Data processing, filtering, pagination, and virtualization',
    composables: {
      createDataGrid: 'A headless data grid with column layout, cell editing, row ordering, and row spanning.',
      createDataTable: 'Composable data table that composes existing v0 primitives (selection, pagination, sorting, filtering)',
      createFilter: 'Filter arrays based on search queries',
      createKanban: 'Two-level board state for columns of cards, with column reorder, in-column reorder, and a cross-column `transfer` primitive.',
      createPagination: 'Lightweight pagination for navigating through pages with next/prev/first/last methods',
      createSortable: 'Ordered-list state with `move`, `swap`, and `reorder` mutations.',
      createVirtual: 'Virtual scrolling for efficiently rendering large lists',
    },
  },
  semantic: {
    name: 'Semantic',
    description: 'Navigation and content-structure primitives',
    composables: {
      createBreadcrumbs: 'Breadcrumb navigation built on createSingle',
      createOverflow: 'Computes how many items fit in a container based on available width',
      createProgress: 'Progress state management for determinate and indeterminate indicators',
    },
  },
  reactivity: {
    name: 'Reactivity',
    description: 'Reactive data binding and proxy utilities',
    composables: {
      useProxyModel: 'Proxy model utilities for reactive data binding',
      useProxyRegistry: 'Proxy-based registry with automatic reactivity',
    },
  },
  transformers: {
    name: 'Transformers',
    description: 'Helper functions for type transformations',
    composables: {
      toArray: 'Convert any value to an array with null/undefined handling',
      toElement: 'Resolve various element reference types to a DOM Element',
      toHighlight: 'Splits text into matched and unmatched chunks, returning a plain `HighlightChunk[]` for search-term highlighting.',
      toReactive: 'Convert MaybeRef objects to reactive proxies',
    },
  },
} as const

export const VUETIFY0_COMPONENTS = {
  Alert: 'Inline status message with ARIA live-region semantics. Use role=alert for urgent messages, role=status for informational.',
  AlertDialog: 'Modal confirmation dialog requiring user acknowledgment before proceeding',
  AspectRatio: 'Reserves a box with a fixed width-to-height ratio using CSS `aspect-ratio`.',
  Atom: 'Base element wrapper component',
  Avatar: 'Image loading with fallback system',
  Breadcrumbs: 'Responsive navigation trail with automatic overflow handling and ellipsis support',
  Button: 'Interactive button controls with toggle groups, loading states, and icon support',
  Carousel: 'Slideshow component for cycling through content panels',
  Checkbox: 'Checkbox with tri-state and group support',
  Collapsible: 'Animated expand/collapse container for showing and hiding content',
  Combobox: 'Filterable dropdown with text input for searching and selecting options',
  DataGrid: 'Headless data grid compound with column layout, cell editing, row ordering, and row spanning. Built on createDataGrid.',
  DataTable: 'Headless compound component for rendering tabular data with sorting, pagination, selection, and expansion support.',
  DatePicker: 'Headless month grid for choosing one day. The value is a YYYY-MM-DD string.',
  DateRangePicker: 'Headless month grid for choosing a start and an end. The value is { start, end }.',
  Dialog: 'Modal dialog component',
  ExpansionPanel: 'Expandable panel component',
  Form: 'Coordinates validation across fields with submit/reset handling',
  Group: 'Component grouping/container',
  Image: 'Image component with lazy loading, aspect ratio, and placeholder support',
  Input: 'Text input control with validation, error messages, and help text',
  Kanban: 'Headless board of movable items in columns, with v-model per column, pointer drag, keyboard pick-up and move, and live-region announcements. Built on createKanban.',
  Locale: 'Scoped locale provider for internationalization within a component subtree',
  Menu: 'A headless menu for a button, a right-click, or a menubar, including submenus.',
  NumberField: 'Numeric input with increment/decrement controls and min/max constraints',
  Otp: 'Headless one-time-password / verification-code input with auto-advance, backspace-back navigation, and paste distribution across boxes.',
  Overflow: 'Container that detects and manages content overflow',
  Pagination: 'Pagination controls with Root, Item, Ellipsis, First, Last, Next, Prev sub-components',
  Popover: 'Popover overlay component',
  Portal: 'Teleport content to a different location in the DOM tree',
  Presence: 'Animate mount/unmount transitions with DOM presence lifecycle',
  Progress: 'Determinate and indeterminate progress indicators',
  Radio: 'Radio button component',
  Rating: 'Star rating input with hover preview and fractional value support',
  Scrim: 'Overlay backdrop component for modals and dialogs',
  ScrollArea: 'Native scrolling with custom, styleable scrollbars that can show on hover, while scrolling, or always.',
  Select: 'Dropdown selection with virtual focus, popover content, and keyboard navigation',
  Selection: 'Selection handling component',
  Single: 'Single item component',
  Slider: 'Range input with drag interaction, keyboard navigation, and multi-thumb support',
  Snackbar: 'Toast notification system with queue management, auto-dismiss, and accessibility',
  Splitter: 'Resizable panel layout with draggable handles and flex-based sizing',
  Step: 'Step/stepper component',
  Switch: 'Toggle control with group support, tri-state, and form integration',
  Tabs: 'Tabbed interface component',
  Theme: 'Scoped theme provider for applying theme context to component subtrees',
  TimePicker: 'Segmented hour, minute, and optional second spinbuttons. A meridiem control appears in 12-hour mode, and a named field submits the 24-hour value.',
  Toggle: 'Pressable toggle button with on/off state management',
  Tooltip: 'Informational popup that appears on hover or focus',
  Tour: 'Headless guided-tour compound: per-step Root context, activator registry, portaled content with CSS-anchor positioning, SVG highlight cutout, and keyboard chrome on top of createTour.',
  Treeview: 'Hierarchical tree with expand/collapse, multi-selection, and keyboard navigation',
  Virtualizer: 'Headless virtualized list that renders only the items within (and slightly beyond) the visible viewport.',
} as const

export const VUETIFY0_EXPORTS = {
  utilities: {
    name: 'Utilities',
    path: '@vuetify/v0/utilities',
    description: 'Helper functions for type checking, object manipulation, color, and common transformations',
    exports: {
      isFunction: 'Check if a value is a function',
      isString: 'Check if a value is a string',
      isNumber: 'Check if a value is a number',
      isBoolean: 'Check if a value is a boolean',
      isObject: 'Check if a value is a plain object (excludes null and arrays)',
      isArray: 'Check if a value is an array',
      isNull: 'Check if a value is null',
      isUndefined: 'Check if a value is undefined',
      isNullOrUndefined: 'Check if a value is null or undefined',
      isPrimitive: 'Check if a value is a primitive (string, number, or boolean)',
      isSymbol: 'Check if a value is a symbol',
      isNaN: 'Check if a value is NaN',
      mergeDeep: 'Deeply merge source objects into a target object (non-mutating)',
      useId: 'Generate unique IDs (SSR-safe with Vue\'s useId)',
      clamp: 'Clamp a value between a minimum and maximum',
      range: 'Create an array of sequential numbers',
      debounce: 'Debounce a function call by a specified delay',
      apca: 'APCA (Accessible Perceptual Contrast Algorithm) contrast calculation',
      foreground: 'Determine optimal foreground color (black/white) for a given background hex',
      hexToRgb: 'Convert hex color string to RGB object',
      rgbToHex: 'Convert RGB object to hex color string',
    },
  },
  types: {
    name: 'Types',
    path: '@vuetify/v0/types',
    description: 'Shared TypeScript type definitions',
    exports: {
      DOMElement: 'Valid element types for Vue\'s h() render function',
      GenericObject: 'Generic object with string keys and any values',
      UnknownObject: 'Object with string keys and unknown values (safer alternative)',
      ID: 'Identifier type used throughout the registry system (string | number)',
      DeepPartial: 'Recursively makes all properties of T optional',
      MaybeArray: 'Union type that accepts either a single value or an array',
      MaybeRef: 'Value that may be wrapped in a Vue ref, readonly ref, shallow ref, or getter',
      Extensible: 'Preserves string literal autocomplete while allowing arbitrary strings',
      Activation: 'Keyboard activation mode: automatic (select follows focus) or manual (Enter/Space to select)',
    },
  },
  constants: {
    name: 'Constants',
    path: '@vuetify/v0/constants',
    description: 'Shared constants and element references',
    exports: {
      htmlElements: 'HTML element tag names',
      globals: 'Global constants',
    },
  },
  date: {
    name: 'Date',
    path: '@vuetify/v0/date',
    description: 'Date adapter using the Temporal API',
    exports: {
      Vuetify0DateAdapter: 'Temporal API-based date adapter implementation',
    },
  },
  dataTable: {
    name: 'Data Table',
    path: '@vuetify/v0/data-table',
    description: 'Data table module with pluggable adapters for client-side, server-side, and virtual scrolling',
    exports: {
      'adapters/client': 'Client-side data table adapter with local sorting, filtering, and pagination',
      'adapters/server': 'Server-side data table adapter for remote data fetching',
      'adapters/virtual': 'Virtual scrolling data table adapter for large datasets',
    },
  },
  features: {
    name: 'Features',
    path: '@vuetify/v0/features',
    description: 'Feature flag management with pluggable provider adapters',
    exports: {
      'adapters/flagsmith': 'Flagsmith feature flag adapter',
      'adapters/launchdarkly': 'LaunchDarkly feature flag adapter',
      'adapters/posthog': 'PostHog feature flag adapter',
    },
  },
  locale: {
    name: 'Locale',
    path: '@vuetify/v0/locale',
    description: 'Internationalization module with pluggable locale adapters',
    exports: {
      'adapters/v0': 'Built-in v0 locale adapter',
      'adapters/vue-i18n': 'Vue I18n locale adapter',
    },
  },
  logger: {
    name: 'Logger',
    path: '@vuetify/v0/logger',
    description: 'Logging module with pluggable logger adapters',
    exports: {
      'adapters/consola': 'Consola logger adapter',
      'adapters/pino': 'Pino logger adapter',
      'adapters/v0': 'Built-in v0 logger adapter',
    },
  },
  notifications: {
    name: 'Notifications',
    path: '@vuetify/v0/notifications',
    description: 'Notification system types and utilities',
    exports: {},
  },
  palettes: {
    name: 'Palettes',
    path: '@vuetify/v0/palettes',
    description: 'Color palette modules with generation utilities for popular design systems',
    exports: {
      'ant': 'Ant Design color palette',
      'ant/generate': 'Ant Design palette generation',
      'leonardo/generate': 'Adobe Leonardo contrast-based palette generation',
      'material': 'Material Design color palette',
      'material/generate': 'Material Design palette generation (HCT)',
      'md1': 'Material Design 1 color palette',
      'md2': 'Material Design 2 color palette',
      'radix': 'Radix UI color palette',
      'tailwind': 'Tailwind CSS color palette',
    },
  },
  permissions: {
    name: 'Permissions',
    path: '@vuetify/v0/permissions',
    description: 'Permission management with pluggable adapters',
    exports: {
      'adapters/v0': 'Built-in v0 permissions adapter',
    },
  },
  popover: {
    name: 'Popover',
    path: '@vuetify/v0/popover',
    description: 'Popover behavior with a pluggable positioning adapter. The Floating UI adapter is a separate subpath and needs the @floating-ui/dom peer.',
    exports: {
      usePopover: 'Popover composable',
      V0PopoverAdapter: 'Built-in adapter using CSS anchor positioning',
      PopoverAdapter: 'Base class for a custom positioning adapter',
      'adapters/floating-ui': 'Floating UI positioning adapter (FloatingUIPopoverAdapter)',
    },
  },
  rules: {
    name: 'Rules',
    path: '@vuetify/v0/rules',
    description: 'Validation rules with Standard Schema support',
    exports: {},
  },
  storage: {
    name: 'Storage',
    path: '@vuetify/v0/storage',
    description: 'Storage abstraction with pluggable adapters',
    exports: {
      'adapters/memory': 'In-memory storage adapter',
    },
  },
  theme: {
    name: 'Theme',
    path: '@vuetify/v0/theme',
    description: 'Theme system with CSS variable management and pluggable adapters',
    exports: {
      'adapters/unhead': 'Unhead theme adapter (V0UnheadThemeAdapter). Applies the active theme through @unhead/vue.',
      'adapters/v0': 'Built-in v0 theme adapter',
    },
  },
  browser: {
    name: 'Browser',
    path: '@vuetify/v0/browser',
    description: 'Browser-specific build for non-SSR environments',
    exports: {},
  },
} as const

export type Vuetify0Category = keyof typeof VUETIFY0_COMPOSABLES
export type Vuetify0Component = keyof typeof VUETIFY0_COMPONENTS
export type Vuetify0Export = keyof typeof VUETIFY0_EXPORTS

/** Published @vuetify/v0 release this inventory was checked against. */
export const VUETIFY0_RELEASE = '1.5.0'

export function vuetify0InventorySize () {
  const composables = Object.values(VUETIFY0_COMPOSABLES).reduce((sum, category) => {
    return sum + Object.keys(category.composables).length
  }, 0)

  return {
    categories: Object.keys(VUETIFY0_COMPOSABLES),
    components: Object.keys(VUETIFY0_COMPONENTS).length,
    composables,
  }
}

function text (value: string) {
  return { content: [{ type: 'text' as const, text: value }] }
}

export function createVuetify0Service () {
  return {
    getInstallationGuide: async () => {
      const { data } = await octokit.rest.repos.getContent({
        owner: 'vuetifyjs',
        repo: '0',
        path: 'README.md',
        mediaType: {
          format: 'raw',
        },
      })

      return text(`# @vuetify/v0 (Vuetify0) Documentation\n\nSource: https://github.com/vuetifyjs/0\nWebsite: https://0.vuetifyjs.com/\n\n${data}`)
    },

    getPackageGuide: async () => {
      const { data } = await octokit.rest.repos.getContent({
        owner: 'vuetifyjs',
        repo: '0',
        path: 'packages/0/README.md',
        mediaType: {
          format: 'raw',
        },
      })

      return text(`# @vuetify/v0 Package Documentation\n\nSource: https://github.com/vuetifyjs/0/tree/master/packages/0\n\n${data}`)
    },

    getComposableList: async () => {
      const categories = Object.entries(VUETIFY0_COMPOSABLES)
        .map(([key, category]) => {
          const composables = Object.entries(category.composables)
            .map(([name, description]) => `  - **${name}**: ${description}`)
            .join('\n')

          return `## ${category.name} (${key})\n${category.description}\n\n${composables}`
        })
        .join('\n\n')

      const size = vuetify0InventorySize()

      return text(`# @vuetify/v0 Composables\n\nVuetify0 ${VUETIFY0_RELEASE} provides ${size.composables} tree-shakeable composables organized into ${size.categories.length} categories:\n\n${categories}\n\n**Note**: Current release is ${VUETIFY0_RELEASE}. Each entry is stable or preview; its docs page records the maturity.\n\n**Documentation**: https://0.vuetifyjs.com/composables`)
    },

    getComponentList: async () => {
      const components = Object.entries(VUETIFY0_COMPONENTS)
        .map(([name, description]) => `- **${name}**: ${description}`)
        .join('\n')

      const size = vuetify0InventorySize()

      return text(`# @vuetify/v0 Components\n\nVuetify0 ${VUETIFY0_RELEASE} provides ${size.components} headless components (unstyled, logic-only building blocks):\n\n${components}\n\n**Note**: These are headless components - they provide only logic and state without imposed styling.\n\n**Documentation**: https://0.vuetifyjs.com/components`)
    },

    getComposableGuide: async ({ category, name }: { category: Vuetify0Category, name: string }) => {
      if (!VUETIFY0_COMPOSABLES[category]) {
        throw new Error(`Category "${category}" not found. Available categories: ${Object.keys(VUETIFY0_COMPOSABLES).join(', ')}`)
      }

      const categoryData = VUETIFY0_COMPOSABLES[category]
      if (!categoryData.composables[name as keyof typeof categoryData.composables]) {
        const availableComposables = Object.keys(categoryData.composables).join(', ')
        throw new Error(`Composable "${name}" not found in category "${category}". Available composables: ${availableComposables}`)
      }

      // Convert camelCase to kebab-case for documentation URL
      const kebabName = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

      try {
        // Fetch the source code from GitHub - composables are stored flat, each in their own directory
        const { data } = await octokit.rest.repos.getContent({
          owner: 'vuetifyjs',
          repo: '0',
          path: `packages/0/src/composables/${name}/index.ts`,
          mediaType: {
            format: 'raw',
          },
        })

        return text(`# ${name}\n\n**Category**: ${categoryData.name} (${category})\n**Description**: ${categoryData.composables[name as keyof typeof categoryData.composables]}\n\n**Documentation**: https://0.vuetifyjs.com/composables/${category}/${kebabName}\n**Source**: https://github.com/vuetifyjs/0/blob/master/packages/0/src/composables/${name}/index.ts\n\n## Source Code\n\n\`\`\`typescript\n${data}\n\`\`\``)
      } catch {
        // If source code fetch fails, return basic info with documentation link
        return text(`# ${name}\n\n**Category**: ${categoryData.name} (${category})\n**Description**: ${categoryData.composables[name as keyof typeof categoryData.composables]}\n\n**Documentation**: https://0.vuetifyjs.com/composables/${category}/${kebabName}\n**Source**: https://github.com/vuetifyjs/0/blob/master/packages/0/src/composables/${name}/index.ts\n\n*Note*: For detailed API documentation, examples, and usage, please visit the documentation link above.`)
      }
    },

    getComponentGuide: async ({ name }: { name: Vuetify0Component }) => {
      if (!VUETIFY0_COMPONENTS[name]) {
        throw new Error(`Component "${name}" not found. Available components: ${Object.keys(VUETIFY0_COMPONENTS).join(', ')}`)
      }

      const kebabName = name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()

      try {
        const { data } = await octokit.rest.repos.getContent({
          owner: 'vuetifyjs',
          repo: '0',
          path: `packages/0/src/components/${name}/index.ts`,
          mediaType: {
            format: 'raw',
          },
        })

        return text(`# ${name}\n\n**Description**: ${VUETIFY0_COMPONENTS[name]}\n\n**Documentation**: https://0.vuetifyjs.com/components/${kebabName}\n**Source**: https://github.com/vuetifyjs/0/blob/master/packages/0/src/components/${name}/index.ts\n\n## Source Code\n\n\`\`\`typescript\n${data}\n\`\`\``)
      } catch {
        return text(`# ${name}\n\n**Description**: ${VUETIFY0_COMPONENTS[name]}\n\n**Documentation**: https://0.vuetifyjs.com/components/${kebabName}\n**Source**: https://github.com/vuetifyjs/0/blob/master/packages/0/src/components/${name}/index.ts\n\n*Note*: For detailed API documentation, props, events, and usage examples, please visit the documentation link above.`)
      }
    },

    getExportsList: async () => {
      const exports = Object.entries(VUETIFY0_EXPORTS)
        .map(([_key, category]) => {
          const items = Object.entries(category.exports)
            .map(([name, description]) => `  - **${name}**: ${description}`)
            .join('\n')

          return `## ${category.name}\n**Import**: \`${category.path}\`\n${category.description}\n\n${items}`
        })
        .join('\n\n')

      return text(`# @vuetify/v0 Subpath Exports\n\nVuetify0 provides subpath exports for utilities, types, constants, date handling, and feature modules with pluggable adapters:\n\n${exports}\n\n**Documentation**: https://0.vuetifyjs.com/`)
    },

    getSkill: async () => {
      try {
        // Fetch from the docs site for the most up-to-date version
        const response = await fetch('https://0.vuetifyjs.com/SKILL.md')
        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`)
        }
        const data = await response.text()

        return text(data)
      } catch {
        // Fallback to GitHub if docs site is unavailable
        const { data } = await octokit.rest.repos.getContent({
          owner: 'vuetifyjs',
          repo: '0',
          path: 'skills/vuetify0/SKILL.md',
          mediaType: {
            format: 'raw',
          },
        })

        return text(String(data))
      }
    },
  }
}
