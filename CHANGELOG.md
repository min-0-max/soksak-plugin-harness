# Changelog

[한국어](CHANGELOG.ko.md)

- H15: A push to main and a pull request start no workflow; a person runs the checks with `gh workflow run ci.yml -R min-0-max/soksak-plugin-harness --ref main`, and a release runs them through `release.yml`.
- H14: A push to main runs only the checks; a person starts a release with `gh workflow run release.yml -R min-0-max/soksak-plugin-harness --ref main`.
- H11: Version 0.0.5 is released.
- H13: The version is 0.0.5, and the `engines.soksak` range is `^0.0.61`, which the registry accepts.
- H11: The version is 0.0.4, which releases the `maker` field of `plugin.json` for the registry format 4 build, which reads it from the newest listed version.
- H10: The package.json repository field is https://github.com/min-0-max/soksak-plugin-harness, the form that the registry requires.
- F1250-6: `plugin.json` declares `maker` as `soksak`, the publisher of the release organisation.
- H9: `plugin.json` contributes `maker/harness.js`, which `make build` bundles into one ES module without imports, so the agents page loads the group from the one file that core grants; the version is 0.0.3.
- H8: The `agents.makers` item carries `id` and `name`, so core connects it and agents lists the harness group; the version is 0.0.2.
- H7: `plugin.json` requires the agents plugin `>=0.0.1`, so agents 0.0.2 and later install with it; the version is 0.0.1.
- H3: The workflows `ci.yml` and `release.yml` check each push and release with `make pack`.
- H1: The plugin declares `plugin.json` with the dependency `@soksak/plugin-agents` and the contribution of the group `harness` to `agents.makers` through `maker/group.js`. The package has no surface and no sections. The tests `test/manifest.test.mjs` and `test/manifest-rules.test.mjs` pass 9 tests with `make test`. The version in `package.json` stays `0.0.0` until the first release.
- H2: The group `harness` carries the required string fields `id` and `name` of the `agents.makers` item schema, and the contribution range contains the point version of `agents.makers`. The tests in `test/manifest.test.mjs` check both, and `make test` passes 11 tests.
- H4: `maker/group.js` exports the function `group()`, which returns the group object of the agents `makers` contract with the upstream harness values: the skills `skills/harness` and `skills/evolve`, the claude CLI, no agent definitions, and the folder `.claude/`, where the upstream skills write their files. The tests in `test/group-shape.test.mjs` check each member.
- H4: `make build` fetches the pinned upstream release, checks its sha256, and writes `maker/skills`, `maker/plugin`, `maker/LICENSE` and `maker/files.js` (the skill files as `{path, text}`). `group()` returns the `files` member from `maker/files.js`, and the paths shared by the module and the build are in `maker/layout.js`. The tests in `test/release-build.test.mjs` and `test/group-shape.test.mjs` pass 31 tests with `make test`.
- H6: The group has one agent `harness` (`cli` `claude`) whose `path` is the harness skill file `.claude/skills/harness/SKILL.md`, one of the `files` paths. The test in `test/group-shape.test.mjs` checks it, and `make test` passes 31 tests.
- H5: The contribution range of `agents.makers` is `^0.0.1`, which contains the point version 0.0.1. The agents plugin corrected the point version from 0.1.0, because versions stay 0.0.
