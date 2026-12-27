# Third-party licenses

QRevermore is under the [MIT license](./LICENSE). It uses open source packages, most of them under
permissive licenses (MIT, Apache-2.0, ISC, BSD): `pnpm licenses list --prod` gives the full list.

This one has other conditions:

| Package                                                                                                                                                                            | License  | Used for                                                     |
| ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------------ |
| [libheif-js](https://github.com/catdad-experiments/libheif-js), a build of [libheif](https://github.com/strukturag/libheif) and [libde265](https://github.com/strukturag/libde265) | LGPL-3.0 | Reading HEIC photos in the QR code reader and the MCP server |

It is used unmodified, through [@imgalchemy/heic](https://github.com/ImgAlchemy/imgalchemy) (MIT).

- On the website, it is a JavaScript file of its own, downloaded with the first HEIC photo. To use
  another build, replace the package and run `pnpm build`.
- `@qrevermore/mcp` doesn't contain it: npm installs it as a separate package.

Its license is in the package, in `libheif-js/LICENSE` and `libheif-js/libheif-wasm/LICENSE`.
