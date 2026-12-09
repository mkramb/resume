# Resume

## Setup

Install [mise](https://mise.jdx.dev/getting-started.html), then run:

```sh
mise trust
mise install
mise run setup
```

## Generate

```sh
mise run generate
```

The generated PDF is saved to **`output/mitja.kramberger-resume.pdf`**.
On macOS, open it with:

```sh
open output/mitja.kramberger-resume.pdf
```

## Development

Edit `src/Cv.tsx` to update the resume. Layout components live in `src/pdf/layout.tsx`
and styling lives in `src/pdf/styles.ts`. Run `mise run generate` to review your changes
and `mise run format` to format the source. VS Code also formats on save with Prettier.

The Checkout.com description uses explicit line breaks to match the original layout.
Adjust them if you rewrite that description.

## Fonts

The PDF uses three unmodified TeX Gyre Pagella 2.501 OpenType faces: Regular, Bold,
and Italic. Only those faces and their accompanying notices are bundled in
[`assets/fonts`](assets/fonts). The complete upstream package is available
[from CTAN](https://mirrors.ctan.org/fonts/tex-gyre.zip).
