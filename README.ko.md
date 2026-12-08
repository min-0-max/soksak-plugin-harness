# Harness plugin

[English](README.md)

Harness plugin: agents plugin의 메이커 group `harness`입니다. surface는 없어요. plugin 형식은 soksak core 명세(`docs/spec/plugins.md`)에 정의되어 있어요.

```sh
make install                                # 한 번: 고정된 의존성을 설치해요
make test                                   # 이 plugin의 시험
make check                                  # 고정된 kit release의 기록 검사와 명령 이름 검사
make pack OUT=<folder>                      # plugin release
make install-hooks                          # clone 한 뒤 한 번: commit 메시지와 기록을 commit 때 검사해요
```

체크리스트는 [docs/features.ko.md](docs/features.ko.md)입니다.

## Release

`main` push와 pull request는 workflow를 실행하지 않는다. 사람이 `gh workflow run ci.yml -R min-0-max/soksak-plugin-harness --ref main`으로 `.github/workflows/ci.yml`의 검사를 실행하고, release는 `release.yml`을 통해 그 검사를 실행한다. 사람이 로컬에서 확인한 뒤 `gh workflow run release.yml -R min-0-max/soksak-plugin-harness --ref main`으로 release를 시작한다. 그 run은 같은 검사를 실행하고, kit의 release gate는 원격에 tag가 없을 때만 `package.json`이 선언한 version을 release한다.
