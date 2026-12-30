# Serre’s intersection multiplicity

**[Open the interactive proof map](https://davikrehalt.github.io/serre-positivity/)**

A mathematical reference on Serre’s positivity conjecture, absolute integral closures and descent in algebraic $K$-theory.

Let $R$ be a regular local ring. For nonzero finite $R$-modules $M,N$ with $M\otimes_R N$ of finite length and $\dim M+\dim N=\dim R$, the assertion is

$$
\chi_R(M,N)=\sum_{i\geq 0}(-1)^i\ell_R\bigl(\operatorname{Tor}_i^R(M,N)\bigr)>0.
$$

## Reading the proof

Download [the self-contained site](https://github.com/davikrehalt/serre-positivity/raw/refs/heads/main/docs/index.html) and open `index.html` in a browser. The proof map, formulas, search and bibliography work offline. Each statement has a four-character tag. Select a node to read its proof, or press `/` to go directly to a tag.

The main proof starts with two complementary prime quotients in positive residue characteristic. It passes to their absolute integral closures, where the higher Tor groups vanish. The comparison in [`0TOP`](https://davikrehalt.github.io/serre-positivity/#0TOP) explains how to recover the original intersection multiplicity after both replacements.

| Tag | Entry | Source |
| --- | --- | --- |
| [`0PSC`](https://davikrehalt.github.io/serre-positivity/#0PSC) | Positivity by integration | [The main proof](src/sections/positive.tex) |
| [`CNUM`](https://davikrehalt.github.io/serre-positivity/#CNUM) | [Continuous representations](https://davikrehalt.github.io/serre-positivity/#representations) and [their proof map](https://davikrehalt.github.io/serre-positivity/#map/CNUM) | [Supported descent](src/sections/continuous-intersection.tex) |
| [`CARP`](https://davikrehalt.github.io/serre-positivity/#CARP) | The representation from an absolute integral closure | [Equivariant functions](src/sections/arithmetic.tex) |
| [`CPOS`](https://davikrehalt.github.io/serre-positivity/#CPOS) | [Comparison before pairing](https://davikrehalt.github.io/serre-positivity/#map/CPOS) | [The class on a finite cover](src/sections/fundamental.tex) |
| [`LPOS`](https://davikrehalt.github.io/serre-positivity/#LPOS) | [Lau’s proof by alterations](https://davikrehalt.github.io/serre-positivity/#alterations) and [its map](https://davikrehalt.github.io/serre-positivity/#map/LPOS) | [Gabber’s formula](src/sections/alterations.tex) and [tangent cones](src/sections/tangent-cones.tex) |
| [`0TOR`](https://davikrehalt.github.io/serre-positivity/#0TOR) | Vanishing of higher Tor | [Concentration in degree zero](src/sections/concentration.tex) |
| [`0TOP`](https://davikrehalt.github.io/serre-positivity/#0TOP) | The second comparison | [Comparison in the two factors](src/sections/transport.tex) |
| [`0DIA`](https://davikrehalt.github.io/serre-positivity/#0DIA) | Base change of the relative Fontaine map | [Relative Witt vectors](src/sections/diagonal.tex) |
| [`0DCT`](https://davikrehalt.github.io/serre-positivity/#0DCT) | Rational descent with coefficients and support | [Descent](src/sections/comparison.tex) |
| [`0POS`](https://davikrehalt.github.io/serre-positivity/#0POS) | Reduction to prime quotients | [The general case](src/sections/intersection.tex) |

The [reading guide](docs/READING.md) lists the other routes through the proof. The [tag registry](src/tags.tsv) and [bibliography](src/bibliography.tex) are available separately.

## Building the site

The [editing and build guide](src/README.md) describes the source format, dependencies and checks. With Python 3.10 or later, Node.js 20 or later and npm, run

```sh
cd src
npm ci --ignore-scripts --no-audit --no-fund
python3 build.py
```

The generated site is [`docs/index.html`](docs/index.html). The checks validate references, dependencies and rendering. The mathematical arguments are a research draft.
