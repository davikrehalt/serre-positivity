# Intersection multiplicity · Descent and the relative Fontaine map

Open the [proof map](integration-map.html) or the [proof of positivity](integration.html). The map shows how descent on a normal cover and base change of the relative Fontaine map enter the second comparison. Select a tag to read its proof. Use + to show the other inputs to that result.

| Entry | Role in the proof |
| --- | --- |
| [0DCT · Descent with coefficients](supported-descent.html) | Scalar extension accounts for all invariant rational classes. |
| [0VDS · Two maps to V](two-maps.html) | On a normal cover, extension followed by integration agrees with restriction. |
| [0DIA · Base change of the Fontaine map](diagonal.html) | A finite Koszul object computes the intersection and has the coefficient algebra needed for descent. |
| [0DSP · Support](diagonal-support.html) | The two filtrations on its homology coincide. |
| [0TOP · The second comparison](diagonal-proof.html) | Apply the first comparison to the residue field and to torsion modules. |
| [0TRA · Normal reduction](normal-reduction.html) | Generic rank accounts for the change of degree when the domain requires a larger cover. |

In the [integration square](integration.html), switch between the four spaces and the four alternating sums. Each arrow opens the proof of the corresponding comparison. The [numerical proof](numerical-map.html) is a separate route using lengths. The [general case](positivity.html) follows by reduction to prime quotients.

All formulas, fonts, styles and scripts are embedded in `index.html`. Only external sources need an Internet connection.

## Ordered spaces and integration

| Entry | Question |
| --- | --- |
| [0PSC · Positivity by integration](integration.html) | How does the class of \(D^+\otimes_R E^+\) give positivity? |
| [0PUS · Integration](insertion.html) | Which pairing makes integration dual to pullback? |
| [0ORI · Normalization](normalization.html) | How does the original domain determine a scale on the closed fiber? |
| [0SQP · Alternating sums](alternating-sums.html) | Why do the two orders of integration agree? |
| [0TRA · Comparison](ordered-comparison.html) | What calculation is common to the two replacements? |
| [0KEX · Extension to discrete modules](positive-extension.html) | How does the Euler characteristic on perfect modules determine a length on all discrete modules? |
| [0ECK · Perfect K-theory](perfect-k.html) | What happens to the image of a perfect class? |
| [0IMP · The resulting length](length-by-integration.html) | How is the value on the actual tensor product related to Serre multiplicity? |
| [0VEC · Ordered space and cone](ordered.html) | What is the difference between the vector space and its positive cone? |
| [0ARC · Closed cones](closed-cones.html) | How can one test closedness on finite-dimensional subspaces? |
| [0VUP · Positive maps](positive-maps.html) | Which maps out of the ordered space correspond to additive functions preserving directed unions? |
| [0FRY · Closed fibers](positive-ray.html) | Why does every class on the closed fiber have a single real coordinate? |
| [0QRY · Rational classes](rational-dimension.html) | Where do the real scalars come from? |
| [0UNI · Uniqueness](all-lengths.html) | Are symmetry hypotheses needed to specify a length of mass one? |
| [0EQV · Smooth actions](equivariance.html) | What does forgetting a smooth Galois action preserve? |
| [0QEI · Equivariant alternating sums](equivariant-classes.html) | Which smooth modules realize integration with the actions retained? |
| [0MIN · Several domains](several.html) | Why do all orders of integration agree? |
| [0MDI · Joint support](several-diagonal.html) | Where is finite length needed in the comparison for several factors? |
| [0MPO · Positivity for several domains](joint-positivity.html) | What lower bound holds in complementary dimensions? |
| [0FQA · Fraction fields](field-automorphisms.html) | Which actions descend to the ordered line? |
| [0PRM · Regular subrings](regular-subring.html) | How are the two subrings chosen? |
| [0SIM · Simultaneous construction](simultaneous.html) | Why do the lengths multiply on external tensor products? |
| [0LAM · Parameter length](parameter-length.html) | How is each length normalized relative to its domain? |
| [0JNT · Joint length](joint-construction.html) | How are the two lengths combined on the intersection? |
| [0WIT · Common closed fiber](nonzero-length.html) | How does the length pass to the intersection ring? |
| [0GTR · Transfer](transfer.html) | Why is restriction followed by pullback a weighted sum of conjugates? |
| [0COI · Coinvariants](coinvariants.html) | How does a class over the absolute integral closure descend to the regular subring? |
| [0VAN · Averaging on a finite normal cover](replacement.html) | Why does the difference after averaging come from modules with smaller support? |
| [0FST · First replacement](first-replacement.html) | Why can the first domain be replaced by its absolute integral closure? |
| [0WVT · Relative Witt vectors](relative-witt.html) | Why do Witt vectors commute with finite local base change? |
| [0RFT · Relative Fontaine map](relative-fontaine.html) | Why does the relative map have a kernel generated by a regular sequence? |
| [0DIA · Base change of the Fontaine map](ma-diagonal.html) | Which base change gives the perfect object for the second replacement? |
| [0SEC · Second replacement](euler-comparison.html) | How does the product formula enter the replacement of the second domain? |
| [0TOR · Higher Tor](higher-tor.html) | Why does only the ordinary tensor product remain? |

[0NUM](numerical.html) combines these results. The [general case](positivity.html) follows by reduction to positive-dimensional prime quotients. In [0DIA](ma-diagonal.html) the [relative Fontaine map](relative-fontaine.html) is extended along \(W_R\to W_E\), giving the perfect module \(\widehat{D^+}\otimes^{\mathbf L}_{W_R}W_E\). The perfect algebra used here is the [tilt at the closed point](closed-point-tilt.html). Its definition takes the inverse limit along Frobenius after reducing the first absolute integral closure modulo the maximal ideal of the first domain.

The [polynomial diagonal](polynomial-diagonal.html) is a separate calculation using reduction modulo p and the [Witt vector lift](ramified-lift.html). It computes the same underlying derived intersection with a different coefficient ring.

The [averaging formula](replacement.html) holds in the rational Grothendieck group on a single finite normal cover. It uses [scalar extension of a linear category](scalar-extension.html), [transfer](transfer.html) and [localization at the generic point](generic-point.html). [Supported descent](supported-descent.html) verifies the descent hypothesis for the two categories used here.

For [one factor](one-factor.html) the rational coinvariants are generated freely by the class of the extended residue field. [Extension of the Euler characteristic](euler-extension.html) evaluates the classes. [Serre vanishing](serre-vanishing.html) kills the torsion contributions in the [first replacement](first-replacement.html). That comparison gives the same vanishing for the [second replacement](euler-comparison.html). The two individual lengths and their product are constructed using the same regular stages. Positivity does not require uniqueness.

The [stronger formula](proof-map.html) also identifies the class before taking a length.

| Entry | Question |
| --- | --- |
| [0INT · Intersection formula](formula.html) | Why does the tensor product over the regular local ring give the multiplicity and prove positivity? |
| [0JNT · Joint length](joint-construction.html) | What is the normalization on the intersection? |
| [0GAL · Symmetry](joint-length.html) | Which finite discrete module has length one? |
| [0IND · Characterization](joint-characterization.html) | Which conditions determine the joint length uniquely? |
| [0CLS · Intersection class](comparison.html) | Why is the intersection class a multiple of the class of this module? |


The [multiplicity characterization](multiplicities.html) determines the entire joint length from cyclic quotients on finite extensions of the two domains. The [comparison](index.html#0BAL) identifies that construction with the normalized length in the formula.

The [finite module on the intersection](point.html) is the tensor product of the [two closed fiber modules](point-module.html) over the residue field. Its class is independent of the parameters and roots in the [Grothendieck group generated by closed subschemes](grothendieck-group.html) with the [relations from finite extensions](symmetries.html). The [computation by finitely generated modules](finite-modules.html) gives the same group. The [cone over the regular local ring](cone.html) gives a second formulation. The product theorem on cones and the supplement on finite abelian categories are independent of the proof of positivity.

## Products with closed fibers

[0NRM](degree.html) gives the rule for dividing lengths by degrees. [0SIM](simultaneous.html) applies it directly to tensor products. In the second application, changing one factor at a time reduces the colength estimate to that factor alone.

[0FLT](flat-towers.html) gives normalized length for directed systems of flat local maps with Artinian closed fibers. It applies to the regular stages in [0GAM](index.html#0GAM) and the parameter roots in [0SCL](index.html#0SCL).

[0PME](external-products.html) defines a product length by its values on external products. [0FUB](normalized-restriction.html) constructs such products along a system of scalar extensions by dividing by the degrees at the finite stages. [0GSP](abelian-coefficients.html) applies this twice to the closed fiber of an absolute integral closure. The other factor may be any linear Grothendieck abelian category whose objects are directed unions of subobjects of finite measured length.

The [proof map](abelian-map.html) separates the product construction from the arithmetic estimates. [0LAM](parameter-length.html) defines each parameter length. Iterating [0GRC](ring-coefficients.html) gives a second construction of the length in [0SIM](simultaneous.html). The proof of [0SEC](euler-comparison.html) uses the product formula when the second module is the entire second parameter fiber.

[0GUN](invariant-uniqueness.html) proves uniqueness with the given symmetries and values on free objects. For any finite family of regular closed fibers, [0PUN](invariant-product.html) only requires the independent symmetries and the total mass. Neither uniqueness result is needed for [numerical positivity](numerical.html). [0GEX](arbitrary-length.html) constructs the greatest extension for an arbitrary length. [0NUN](two-extensions.html) gives two extensions on the same category.

## Reading the reference

Each entry and each named equation has a permanent four-character tag within this reference. These tags are local to this project. Type a tag or a search term in the search field. Follow a reference to preview it, then open the entry or go back through the previews. The index includes a symbol list. The bibliography lists the entries citing each source.

| Location in `index.html` | Contents |
| --- | --- |
| `#0INT` | Intersection formula |
| [0NUM](numerical.html) | Direct numerical proof for complementary prime quotients |
| [0POS](positivity.html) | Positivity for finite modules in arbitrary characteristic |
| [0SPZ](specialization.html) | Specialization preserving dimensions and all Tor lengths |
| [0ZER](characteristic-zero.html) | Nonzero higher Tor for absolute integral closures in characteristic zero |
| `#map/0INT` | Intersection formula via vanishing of higher Tor |
| `#map/0INT/at/0CLS` | Intersection class inside the proof |
| `#map/0TOR` | Vanishing of higher Tor without measuring lengths |
| `#map/0TOR/at/0KRG` | Bhatt’s input on the absolute integral closure |
| `#0PTF` | A finite module on the closed fiber of each factor |
| `#0ONE` | The module on the intersection |
| [0GRD](grothendieck-group.html) | The thick subcategory generated by closed subschemes |
| [0FGM](finite-modules.html) | The same Grothendieck group computed using finitely generated modules |
| [0SQT](submodule.html) | The class of a submodule by subtraction |
| [0FTR](supported-class.html) | Classes of supported objects on the closed fiber |
| [0ACT](symmetries.html) | The precise relations on the Grothendieck group |
| `#0JLB` | Unit lower bound on the closed fiber |
| [0HSM](multiplicities.html) | Multiplicity formulas determining the joint length on arbitrary cyclic quotients |
| `#0IND` | Uniqueness and independence of choices |
| `#0SYM` | Classification by symmetries on finite extensions |
| [0PRM](regular-subring.html) | A regular subring from a system of parameters |
| `#0RIG` | Fixing the parameters and acting trivially on the residue field |
| [0PME](external-products.html) | Products of lengths over a field |
| [0FUB](normalized-restriction.html) | Normalized restriction along scalar extensions |
| [0GSP](abelian-coefficients.html) | Product with the closed fiber of an absolute integral closure |
| [0PUN](invariant-product.html) | The unique invariant product of finitely many closed fibers |
| [0DCL](scalar-colimits.html) | Scalar extension through a directed colimit |
| [0GEX](arbitrary-length.html) | Greatest extension for an arbitrary length |
| `#0LFT` | Lifting a regular local presentation |
| `#0MTR` | Separate computation on the explicit parameter tower |
| `#0RPL` | Iterated Euler comparison |
| `#0RES` | The derived closed fiber and its length |
| `#0FIB` | Normalization from one closed fiber |
| `#map/0NIL` | The kernel filtration in the heart of a t-structure |
| `#index` | Sections by subject |
| `#lengths` | Lengths and tensor products |
| `#section/coefficients` | Module objects, colimits, and greatest extensions |
| `#section/abelian` | Lengths and finite abelian categories |
| `#section/closures/0LEN` | Normalization, joint length and the cone |
| `#0LEN` | Normalization relative to the original domain |
| `#0REL` | Adjoining a parameter fiber |
| `#0SWP` | Interchanging the two extensions of length |
| `#0ETA` | The natural transformation on finite abelian categories |
| `#0XPR` | External products in the categorical formulation |
| `#0BOX` | Construction of the joint length over the regular local ring |
| `#map/0BOX` | Proof map for the joint length |
| `#0ANN` | Recovering a domain quotient from its point |
| `#0LOS` | What the product alone forgets |
| `#0TRP` | Individual Tor lengths on the cone |
| `#0ACN` | Acyclicity from parameter identities on the cone |
| `#0CIF` | The two evaluations of intersection multiplicity |
| `#0CNE` | The real cone of functions over the regular local ring |
| `#0PNT` | The function defined by an absolute integral closure |
| `#0BAL` | The product on the cone and the joint length |
| `#0FIN` | Intersection multiplicity in the cone |
| `#0ECN` | Failure of continuity for the Euler characteristic |
| `#0PRD/unique` | Uniqueness by square-zero extensions |
| `#0PRD/local` | Short proof for directed unions of Artinian local algebras |
| `#0TST` | A single Artinian test algebra suffices for uniqueness at fixed exponent |
| `#0TPR` | Extension to power torsion modules |
| `#0TEN` | Symmetric monoidal structure at fixed exponent over a Noetherian local ring |
| `#map/0SEP` | Alternatives in the separation argument |
| `#index/all` | Registry of all tags |

The original tags `1BAS`, `1PRF`, `1PRD`, `1FLD`, `1NAT` and `1BOX` open the corresponding equations. The old address `#0NAT` redirects to `#0ETA`. Equal characteristic is covered by Serre's theorem. Specialization is independent of the proof of positivity. The intersection formula for absolute integral closures assumes positive residue characteristic. The auxiliary separation lemma has a direct proof in characteristic p and two proofs in mixed characteristic.

Arrows on the proof map run from an input to the result that uses it. Select a result to read its statement and proof below the graph. The adjoining list records what each input supplies. Use the link icon beside the tag count to copy the address of the chosen result within the graph. Back and Forward restore selections. The subject index and the section links are independent of the graph. Use **One level deeper** or **Expand all** to explore. **Take as given** stops expansion at one result. On the integration map, **Assume dimension and normalization** takes 0FRY and 0ORI as inputs. The comparison of alternating sums remains visible. In the numerical proof, **Assume length theory** stops at results in the general sections on lengths, including scalar extension and finite abelian categories. The construction of the lengths on absolute integral closures remains a separate argument.

The diagram records the dependencies specified in the sources. It omits routine deductions. Statements imported from the literature carry citations. The map records logical dependencies. The build checks cross-references and rendering, and does not certify mathematical correctness.

## Continuous representations

The [chapter](representations.html) includes the construction of the continuous line, its dimension, the action of parameter roots and the arithmetic representation.

The [proof map](continuous-map.html) separates the [intersection of two Cohen–Macaulay representations](index.html#CCMP) from the [two comparisons](index.html#CTWO). The [supported test](index.html#CTST) uses rational descent with associative coefficients. [CVAL](index.html#CVAL) identifies the length function of a representation with the one obtained from the absolute integral closure.

[CARP](arithmetic.html) uses equivariant functions on embeddings with values in the absolute integral closure tensored with the continuous line. [CSET](index.html#CSET) computes their rank for every finite continuous set with Galois action. [CPFD](index.html#CPFD) compares this construction with perfectoidization.

The [class comparison map](class-map.html) leads to a second proof, [CPOS](index.html#CPOS), via the integral sheaf on a valuation space. [CFUN](fundamental-class.html) compares the arithmetic representation with the fundamental class in the rational Grothendieck group. The [intersection formula](index.html#CGEO) uses the two original domains.

## Alterations

The [chapter on alterations](alterations.html) follows Eike Lau’s proof. [Gabber’s formula](index.html#LGAB) gives nonnegativity, vanishing under a strict dimension inequality and a criterion for positivity. [LDOM](index.html#LDOM) deduces positivity from dominance of addition on the tangent cones. The [proof map](alteration-map.html) shows the role of the finite symmetric cover. For a worked example see [two curves with a common tangent](index.html#LEXM).
