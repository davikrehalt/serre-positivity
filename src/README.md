# Editing the reference

The mathematical sources are the files in `sections/`. The file `sections.txt` specifies their order in the subject index. They use a small TeX-like format read by `build.py`. Keep existing tags when moving entries. For a new entry, choose an unused four-character tag of uppercase letters and digits.

```tex
\entry{0XYZ}{Lemma}{Title}
\uses{0DET}
\related{0LNG}
\keywords{search terms}
Let \(A\) be a commutative ring. ...

\proof{proof}{Proof}
Apply Lemma~\ref{0DET}. ...
\endentry
```

* `\uses` lists direct inputs. Describe what each input supplies in `routes.py`. The map reads these explanations. Proof-specific choices are in `graph.js`.
* `\related` supplies optional cross-references. Cite the enclosing statement with `\ref{...}` when using a result. Use `\eqref{...}` to refer to a particular display and `\cite{...}` for a source.
* Register each equation label and title in `equations.tsv`. The generated registry is `tags.tsv`.
* `notation.py` supplies the local symbol tables, `narrow.py` alternate line breaks for long formulas, and `bibliography.tex` the bibliography.
* `template.html`, `reader.css`, `reader.js` and `graph.js` determine the interface. `bundle.mjs` embeds the libraries, fonts and their license notices.

## Building

Use Python 3.10 or later, Node.js 20 or later, and npm. From this directory run

```sh
npm ci --ignore-scripts --no-audit --no-fund
python3 build.py
```

The build checks the tag registry, references, declared dependencies, cycles, explanations, bibliography and formula rendering. It generates `../docs/index.html` and `tags.tsv`. The other HTML files in `../docs/` are permanent links into the reference. Run `python3 build.py --check` to check the sources without replacing the generated files.

Optional browser tests require Playwright and a local Chromium installation. They write their reports and screenshots to `.browser-checks/`.

```sh
npm install --no-save --package-lock=false --ignore-scripts playwright
npx playwright install chromium
node audit.cjs
node graphs.cjs
node flows.cjs
```
