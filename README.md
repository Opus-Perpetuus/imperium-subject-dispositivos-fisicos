# SUBJECT-dispositivos-fisicos

App de primer nivel del menú principal de Imperium (equivalente a un kirlet).

Los **submenús** viven dentro de este applet, no como repos aparte.

| | |
|--|--|
| Catalog id | `SUBJECT-dispositivos-fisicos` |
| Technical id | `subject-dispositivos-fisicos` |
| Image | `ghcr.io/opus-perpetuus/subject-dispositivos-fisicos:0.1.0` |
| Submenús | 1 |
| SQL schema | `subject_dispositivos_fisicos` |
| Repo | `Opus-Perpetuus/imperium-subject-dispositivos-fisicos` |

```bash
bun install
bun test
```

## Kit

`vendor/kit` es el submódulo [`Opus-Perpetuus/imperium-core-kit`](https://github.com/Opus-Perpetuus/imperium-core-kit) (rama `dev-yael`), no una copia del código. Clona con `git clone --recurse-submodules`; si falta, `git submodule update --init --recursive`. Para actualizar el kit: `git -C vendor/kit pull origin dev-yael`, pruebas, y commit del puntero.
