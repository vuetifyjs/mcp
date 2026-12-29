# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.12.3] - 2026-12-29

### Changed

- Sync the v0 inventory to 1.5.0 (77 composables, 52 components) and the install guides to Vuetify 4.4.2. v3→v4 rules add the CSS reset, theme alpha, and date-picker range (#56)
- Bump MCP SDK 1.30.0 → 1.32.3, octokit 5.0.5 → 5.0.7, zod 3.25.56 → 3.25.76, dotenv 16.5.0 → 16.6.1, and path-to-regexp 8.2.0 → 8.4.2 (#53, #57)
- Pin Node.js to 22.23.4 (#54)

## [0.12.2] - 2026-10-14

### Added

- `mcpName` (`com.vuetifyjs/mcp`) in package.json for MCP Registry verification (#51)

### Fixed

- README no longer documents the nonexistent `get_available_features` tool (#50)

### Changed

- Bump octokit 5.0.3 → 5.0.5 (#48)

## [0.12.1] - 2026-09-15

### Fixed

- Windows launcher no longer breaks on spaces in Node path (#46)
- npm/npx POSIX bin symlinks correctly invoke main() via realpath guard (#46)

## [0.1.1] - 2025-06-06

### Changed

- Minor improvements and bug fixes

## [0.1.0] - 2025-05-20

### Added

- Major release with enhanced functionality
- Improved Model Context Protocol integration

## [0.0.6] - 2025-05-08

### Fixed

- Bug fixes and stability improvements

## [0.0.5] - 2025-05-08

### Fixed

- Additional bug fixes

## [0.0.4] - 2025-05-08

### Changed

- Performance improvements

## [0.0.3] - 2025-05-08

### Fixed

- Critical bug fixes

## [0.0.2] - 2025-05-08

### Added

- Initial public release
- Basic Model Context Protocol server for Vuetify assistance
- CLI tool for easy setup and configuration

[0.12.3]: https://github.com/vuetifyjs/mcp/compare/v0.12.2...v0.12.3
[0.12.2]: https://github.com/vuetifyjs/mcp/compare/v0.12.1...v0.12.2
[0.12.1]: https://github.com/vuetifyjs/mcp/compare/v0.12.0...v0.12.1
[0.1.1]: https://github.com/vuetifyjs/mcp/compare/v0.1.0...v0.1.1
[0.1.0]: https://github.com/vuetifyjs/mcp/compare/v0.0.6...v0.1.0
[0.0.6]: https://github.com/vuetifyjs/mcp/compare/v0.0.5...v0.0.6
[0.0.5]: https://github.com/vuetifyjs/mcp/compare/v0.0.4...v0.0.5
[0.0.4]: https://github.com/vuetifyjs/mcp/compare/v0.0.3...v0.0.4
[0.0.3]: https://github.com/vuetifyjs/mcp/compare/v0.0.2...v0.0.3
[0.0.2]: https://github.com/vuetifyjs/mcp/releases/tag/v0.0.2
