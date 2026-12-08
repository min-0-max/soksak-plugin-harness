# Harness plugin

[한국어](README.ko.md)

Harness plugin: the maker group `harness` of the agents plugin. It has no surface. The plugin format is defined in the soksak core specification (`docs/spec/plugins.md`).

```sh
make install                                # once: install the locked dependencies
make test                                   # tests of this plugin
make check                                  # record check and command name check of the pinned kit release
make pack OUT=<folder>                      # the plugin release
make install-hooks                          # once after cloning: check commit messages and records at commit time
```

The checklist is [docs/features.md](docs/features.md).

## Release

A push to `main` and a pull request run no workflow: a person runs the checks of `.github/workflows/ci.yml` with `gh workflow run ci.yml -R min-0-max/soksak-plugin-harness --ref main`, and a release runs them through `release.yml`. A person starts a release after verifying it locally with `gh workflow run release.yml -R min-0-max/soksak-plugin-harness --ref main`; the run runs the same checks, and the release gate of the kit releases the version that `package.json` declares only when the remote has no tag of it.
