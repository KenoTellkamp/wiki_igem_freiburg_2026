---
title: Results
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/results.jpg'
omit_header_text: true
sidecontent: true
sidebar: true
leftRocks: true
rightRocks: true
headerTitle: true
toc:
  - id: "h2"
    text: <p><i>Repebody</i> Characterization</p>
    subpoints:
      - id: "h2-1"
        text: "Expression"
      - id: "h2-2"
        text: "Binding"
      - id: "h2-4"
        text: "Gel Filtration"
      - id: "h2-5"
        text: "Far Western Blot"
  - id: "h3"
    text: "Retrons"
    subpoints:
      - id: "h3-1"
        text: "pCDFDuetIso"
      - id: "h3-2"
        text: "qPCR"
  - id: "h4"
    text: "Selection"
    subpoints:
      - id: "h4-1"
        text: "BACTH Assay"
      - id: "h4-2"
        text: "BACTH Dot Blot"
      - id: "h4-3"
        text: "BACTH Serial Dilutions"
  - id: "h5"
    text: "TPD"
    subpoints:
      - id: "h5-1"
        text: "Target Expression"
      - id: "h5-2"
        text: "Degrader Expression"
      - id: "h5-3"
        text: "Degradation"
  - id: "re"
    text: "References"  
---

## ssDNA optimized *Repebody* characterization {#h2}
Here we present the results characterizing the expression and binding of the original, unmodified mCherry-binding *Repebody* [BBa_25X0LA8K](https://registry.igem.org/parts/bba-25x0la8k) and our engineered derivative of it, [BBa_25IQCJ3B](https://registry.igem.org/parts/bba-25iqcj3b), the ssDNA optimized mCherry-binding *Repebody*. Various different methods and experimental setups were used to analyze their behaviours with emphasis being put on reliable soluble expression in *E. coli* Bl21 (DE3) cells and binding specificity. 

### Expression {#h2-1}
##### Aim
Determine optimal IPTG concentration and temperature for expression of the ssDNA optimized mCherry-binding *Repebody*, compare it to expression of unmodified mCherry-binding *Repebody* using *E. coli* Bl21 (DE3) cells.
The *Repebody* was cloned into the plasmid backbones pET303 and pCDF-DuetIso.

##### Experimental design
The *Repebody* variants were cloned into the pET303 vector with a C-terminal 6xHis-Tag and transformed into *E. coli* BL21(DE3) cells.
The cultures were incubated using 200 mL LB-medium in a 1 L flask containing ampicillin (100 µg/mL) at 37°C to an OD<sub>600</sub> between 0.5 and 0.6
Four different concentrations of IPTG (0.1 mM, 0.4 mM, 0.7 mM, 1.0 mM) were tested at two different temperatures (18°C for 24 h, 25°C for 16 h) in 20 mL of culture flasks. The final OD<sub>600</sub> was measured of all cultures and used as an indicator for total cell amount. This OD<sub>600</sub> was then used to normalize the amount of cells taken out for all samples, in order to measure the expression per cell, and not per culture volume.
After induction, cell pellets were lysed by sonication. Soluble and insoluble protein fractions were separated by centrifugation, and analyzed by SDS-PAGE and Western blotting with an anti-His antibody for detection of the *Repebody* and anti-RNA polymerase beta-subunit antibody as a loading control. For quantification, band intensities were analyzed with FIJI to evaluate optimal conditions.

##### Results
We detected a protein band corresponding to the expected molecular weight of approximately 30 kDa under all expression conditions on the Western blot (Figure 1). An antibody against the beta-subunit of RNA polymerase was used as a loading control because it recognizes the product of a bacterial housekeeping gene. Notably, the majority of the expressed ssDNA-*Repebody* was present in the supernatant fraction (Figure 1), which showed a stronger signal than the pelleted fraction (Figure 3). These results suggest that the ssDNA-*Repebody* is expressed as a soluble protein and predominantly accumulated in the cytosol.

We performed semi-quantitative densitometric analysis of the band intensities using FIJI software to evaluate protein amounts. The band intensities of the soluble fractions were normalized to the RNA-polymerase loading control to determine the expression condition with the highest yield (Figure 2). Analysing expression for 18°C / 24 h, the expression per cell and per culture volume decreases with increased induction concentrations (Figures 2 and 3). Comparing the average protein amounts, 18°C yielded higher expression per cell on average, but when evaluating the expression per culture volume, i.e. not normalized to final OD<sub>600</sub>, 25°C expression resulted in higher protein amounts.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/pet303-srb-testexp-soluble.webp"
alt="Western blot of soluble fraction of ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells."
caption="**Figure 1:** Western blot of soluble fraction of ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells. Anti-RNA-polymerase was used as loading control (top), and the detection of the *Repebody* was performed with an anti-His antibody."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bar-charts/pet303-srb-fiji-barchart-percell.webp"
alt="Quantitative evaluation of protein amounts in western blot using FIJI"
caption="**Figure 2:** Quantitative evaluation of protein amounts using FIJI. Band intensities of supernatant were normalized to loading control in order to determine which expression condition had the highest yield per cell."
>}}

To obtain the protein amount per culture and not per cell, these values (Figure 2) must be multiplied by their respective final OD<sub>600</sub>.

This constitutes the following values:

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bar-charts/pet-srb-fiji-barchart-pervolume.webp"
alt="Realitve proteins amounts per cell culture"
caption="**Figure 3:** Displays protein amounts per cell culture by multiplying values shown in figure 2 by their respective final OD<sub>600</sub>."
>}}


These are the values most relevant for expressing large amounts of proteins, with expression per cell being relevant for characterization, but expression per culture volume being the practically important factor.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/pet303-srb-testexp-pellet.webp"
alt="Western blot of insoluble fraction of ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells."
caption="**Figure 4:** Western blot of insoluble fraction of ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells. The detection of the *Repebody* was performed with an anti-His antibody."
>}}

###### Comparison of ssDNA-*Repebody* to unmodified-*Repebody*

To assess whether the ssDNA modification affected protein expression, the ssDNA-*Repebody* and unmodified-*Repebody* were expressed under identical conditions in *E. coli* BL21(DE3) cells using the pET303 vector. Inductions were performed with IPTG concentrations ranging from 0.1 to 1.0 mM at either 18°C for 24 hours or 25°C for 16 hours. Soluble fractions obtained after cell lysis and centrifugation were analyzed by SDS–PAGE and Western blotting using an anti-His antibody for *Repebody* detection.

Both constructs produced a protein band at approximately 30 kDA, consistent with the expected molecular weight of the *Repebody* (Figure 5). Comparing the different IPTG concentrations and the two incubation temperatures revealed no significant differences in expression pattern and signal intensities between ssDNA-*Repebody* and unmodified-*Repebody* in the soluble fraction. The pellet fractions were not evaluated.
This indicates that the [ssDNA modification](https://registry.igem.org/parts/bba-25iqcj3b) did not substantially alter the expression efficiency or solubility under the tested conditions.


{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/pet303-srb-urb-testexp.webp"
alt="Western blot of soluble fraction of ssDNA-*Repebody* and unmod-*Repebody* expressed in *E. coli* BL21 (DE3) cells."
caption="**Figure 5:** Western blot of soluble fraction of ssDNA-*Repebody* and unmod-*Repebody* expressed in *E. coli* BL21 (DE3) cells. Detection was performed with an anti-His antibody."
>}}

###### Expression in pCDF-DuetIso backbone

In order to evaluate the compatibility of the pCDF-DuetIso backbone for ssDNA-*Repebody* expression, the construct was subcloned into this vector and expressed in *E. coli* BL21(DE3) cells. The [pCDFDuetIso plasmid](/freiburg/plasmid-design/#iso) was specifically designed to function with the mutation system used to generate binding diversity variants. Expression tests were conducted under the same conditions as for the pET303 system, with varying IPTG concentrations (0.1–1.0 mM) and incubation temperatures (18°C for 24 hours and 25°C for 16 hours).

Western blot analysis of the soluble fractions revealed a clear band at approximately 30 kDa under all tested induction conditions (Figure 6), confirming consistent expression of the ssDNA-*Repebody* from the pCDF-DuetIso construct. Densitometric quantification of band intensities using FIJI software indicated a minor increase in expression levels with higher IPTG concentrations at both induction temperatures (Figure 7).

Analysis of the insoluble fractions revealed the presence of the *Repebody* at the expected molecular weight, indicating that a small portion of the protein was present in aggregated form or inclusion bodies (Figure 8). However, the soluble fraction displayed a much stronger signal, demonstrating that the majority of the ssDNA-*Repebody* was produced as a soluble cytosolic protein.

Together these results demonstrate the successful expression of the ssDNA-*Repebody* within the pCDFDuetIso system and validate its functionality as an alternative expression platform for further experiments. 

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/pcdf-duetiso-srb-testexp-soluble.webp"
alt="Western blot of soluble fraction of ssDNA-*Repebody* expressed in pCDFDuetIso."
caption="**Figure 6:** Western blot of soluble fraction of ssDNA-*Repebody* expressed in pCDFDuetIso. Anti-RNA-polymerase antibody as loading control (top), and anti-His antibody staining to confirm protein expression (bottom)."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bar-charts/pcdf-duetiso-fiji-barchart.webp"
alt="Quantitative evaluation of protein amounts in western blot using FIJI software."
caption="**Figure 7:** Quantitative evaluation of protein amounts using FIJI software. Band intensities of supernatant were normalized to the loading control. Shown expression levels in the soluble fraction of pCDFDuetIso-ssDNA-*Repebody*."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/pcdf-duetiso-srb-testexp-pellet.webp"
alt="Western blot of insoluble fraction of ssDNA-*Repebody* expressed in pCDFDuetIso."
caption="**Figure 8:** Western blot of insoluble fraction of ssDNA-*Repebody* expressed in pCDFDuetIso. Anti-His antibody staining to confirm protein expression."
>}}

Overall, western blotting confirmed consistent cytosolic expression of both *Repebody* variants in pET303 vector and also ssDNA-*Repebody*  in pCDFDuetIso vector, allowing further characterization and protein purification.

##### Conclusion
The results demonstrate successful optimization of *Repebody* expression in *E. coli* BL21 (DE3) for both variants in the pET303 vector, as well as for the ssDNA-*Repebody* in pCDFDuetIso vector. No major differences in protein expression or solubility were observed at 18°C or 25°C or at the various tested IPTG concentrations. Regarding the values used for expression of large culture volume, the ssDNA-*Repebody* in pET303 (Figure 1) was initially evaluated based on rough band size, resulting in picking 25°C / 0.4 mM as the optimal condition. Later, thorough investigation via densitometric (FIJI) evaluation shows minor differences in protein amounts, revealing that 25°C / 0.1 mM should have optimally been picked (Figure 3).

Western blot analyses confirmed that the *Repebody* was predominantly present in the soluble fraction, which indicates that it was properly folded and that aggregation was reduced under these conditions.
A comparison with the unmodified *Repebody* revealed no significant differences in soluble expression levels, suggesting that the [ssDNA modification](https://registry.igem.org/parts/bba-25iqcj3b) does not impair protein expression or solubility. These findings confirms that the engineered modification is compatible with the *E. coli* expression system.
Subcloning of the ssDNA-*Repebody* into the pCDFDuetIso vector, showing consistent expression as soluble protein, further validated the expression flexibility of this construct across plasmid backbones.

### Binding {#h2-2}
To test the binding of both the [ssDNA-*Repebody*](https://registry.igem.org/parts/bba-25iqcj3b) and the [unmodified-*Repebody*](https://registry.igem.org/parts/bba-25x0la8k) to its target mCherry, we performed pulldown assays and gel filtration chromatography. Emphasis was also placed on testing the specificity of our newly designed ssDNA-*Repebody*, by investigating  its interactions with EGFP and mTagBFP2. Since these proteins share structural similarities to mCherry, the absence of binding by the *Repebody* variants serves as a strong indicator of specificity. Previously, the unmodified-*Repebody* revealed an almost equal affinity toward mCherry and mOrange <a class="ref" href="#ref1">[1]</a>, motivating us to test the affinity toward other beta-barrel-structured fluorescent proteins as well.

#### Co-expression pulldown
##### Aim
Next, we focused on demonstrating the binding of both *Repebody* variants to mCherry following co-expression in the same cell, and test whether they can also bind EGFP.

##### Experimental design
To test the interaction, we designed four expression [plasmids](/freiburg/protocols/#h2-2) based on the pCDFDuet1 backbone. 
Each carries two coding sequences:
<ul>
<li><a href="/freiburg/plasmid-design/#coexp">plG-113</a>: ssDNA-<i>Repebody</i>-6xHis + mCherry-HA</li>
<li>plG-114: ssDNA-<i>Repebody</i>-6xHis + EGFP-HA</li>
<li>plG-116: unmodified-<i>Repebody</i>-6xHis + mCherry-HA</li>
<li>plG-117: unmodified-<i>Repebody</i>-6xHis + EGFP-HA</li>
</ul>

All constructs were expressed under the optimized conditions previously identified (Figure 1, 25 °C, 0.4 mM IPTG, 16 h). After harvest by centrifugation, the cells were lysed by sonication, and the soluble fraction was applied to a Ni-NTA spin column to capture the His-tagged *Repebody*. If binding occurred, co-expressed [mCherry-HA](https://registry.igem.org/parts/bba-25gr2jdm) should be retained and detectable in the elution fractions by western blotting using an anti-HA antibody. [EGFP-HA](https://registry.igem.org/parts/bba-25t0ia49) served as a non-binding control.

##### Results
The HA blot (Figure 9) revealed the presence of mCherry-HA in the elution fraction when co-expressed with both *Repebody* variants. In contrast, no HA signal was detected when EGFP-HA was co-expressed.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/coexp-pulldown.webp"
alt="Western blot of the co-expression elution obtained after Ni-NTA spin column pulldown."
caption="**Figure 9:** Western blot of the elution fractions obtained after Ni-NTA spin column pulldown. Detection of the *Repebody* was performed using an anti-His-tag antibody, while fluorescent proteins were detected using an anti-HA antibody."
>}}

##### Conclusion
The Western blot supports the specific interaction between *Repebody* and mCherry (Figure 9).

As the proteins were co-expressed in the same cell and loaded directly onto the column after the soluble fraction was separated from the cell debris pellet, it can be concluded that interaction  between mCherry-HA and *Repebody* occurs directly in cytoplasm.

#### Pulldown with normalized EGFP and mCherry amounts
###### Concentration measurement
##### Aim
Measure the concentration of mCherry-HA and EGFP-HA in their respective soluble fractions after cell lysis.

##### Experimental design
To compare the affinity of the *Repebody* to mCherry  and/versus EGFP via a binding assay, the *Repebody* must be exposed to the same amount of molecules for both potential binding partners. Otherwise, no quantitative evaluation about the relative affinity, and thus the specificity, can be made.

As a result, the following [plasmids](/freiburg/protocols/#h2-2) were used in subsequent pulldown experiments:
<ul>
<li><a href="/freiburg/plasmid-design/#srbexp">pIG25-108</a>: pET303_ssDNA-<i>Repebody</i>-6xHis</li>
<li>pIG25-110: pET303_mCherry-HA</li>
<li>pIG25-111: pET303_EGFP-HA</li>
<li>pIG25-15: pET303_mCherry-TEV-10xHis</li>
<li>pIG25-01: pET303_EGFP-TEV-10xHis</li>
</ul>

*E. coli* Bl21 (DE3) cells were used for expression, the soluble fractions were obtained via sonication and centrifugation. For pIG25-15 and pIG25-01, the bacteria were cultivated in 800 ml total culture volume. After sonication and centrifugation, soluble fractions were purified via immobilized metal affinity chromatography (IMAC) and gel filtration (this purification was done by our secondary PI, Dr. Salavei, as was every gel filtration shown by us). With large volumes of highly pure samples, the concentration was measured via nanodrop, and the fluorescence for each concentration in a dilution series was measured via a plate reader (Figures 11 and 12). This approach provides a specific range of fluorescence intensity, in which we can determine the concentration of fluorescing proteins with reasonable accuracy.

##### Results {#fluorstand}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/concentration-curves/mcherry-standard-curve.webp"
alt=""
caption="**Figure 11:** Standard curve showing the fluorescence intensity of serially diluted mCherry-TEV-10xHis protein measured ranging from 0 to 0.12 mg/mL. The curve establishes a quantitative relationship between protein concentration and fluorescence."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/concentration-curves/egfp-standard-curve.webp"
alt=""
caption="**Figure 12:** Standard curve showing the fluorescence intensity of serially diluted EGFP-TEV-10xHis protein measured ranging from 0 to 0.14 mg/mL. The curve establishes a quantitative relationship between protein concentration and fluorescence signal."
>}}

##### Conclusion
Using the linear (regression) equation and the fluorescence values of the soluble fractions of mCherry-HA and EGFP-HA, we obtain the following concentrations of fluorescent proteins in cell lysate supernatant:

<strong>mCherry-HA: 2.79 mg/ml</strong>

<strong>EGFP-HA: 2.85 mg/ml</strong>

As these values differ by only ~2%, and mCherry and EGFP have almost the same molecular weight (~28 kDa), for future applications we assumed that the same lysate volume can be used to achieve nearly the same amount of the protein.


###### Pulldown
##### Aim
Quantitatively compare the affinities of the ssDNA-*Repebody* binding to mCherry and EGFP, respectively.

##### Experimental design
This experiment will be using the concentrations of mCherry-HA and EGFP-HA to attempt a quantitative evaluation of the relative binding affinity of the *Repebody*. The basic experimental setup is comparable to the pulldown with co-expressed samples. Here, the three proteins used for this binding assay were expressed individually in *E. coli* BL21 (DE3) cells with the [plasmids](/freiburg/protocols/#h2-2) pIG25-110, pIG25-111 and [pIG25-108](/freiburg/plasmid-design/#srbexp). In total, eight different input conditions were prepared to test binding across a range of target protein concentrations. The inputs were adjusted to give a final volume of 120 µL with PBS. Inputs 1-6 were designed to have increasing amounts of protein for the *Repebody* to bind to, whereas inputs 7 and 8 served as negative controls to assess the background binding of HA-tagged proteins to the Ni-NTA resin.

##### Results
Western blotting was used to analyze the elution and flow-through fraction for His- and HA-tagged proteins, respectively (Figure 13). Anti-His staining confirmed the presence of the *Repebody* in the elution fractions across all samples.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/qpulldown1.webp"
alt="Western Blot of elution fraction (anti-HA and anti-His) and flow-through fractions (anti-HA)."
caption="**Figure 13:** Western Blot of elution fraction (anti-HA and anti-His) and flow-through fractions (anti-HA), Elutions were loaded undiluted, flow-through samples were loaded at 1:2 dilution."
>}}

##### Conclusion
The anti-HA staining of the elution fraction revealed the presence of mCherry-HA when co-loaded onto the column with the *Repebody*, indicating interaction between the two proteins (Figure 13). Some background binding of HA-tagged proteins to the Ni-NTA column was observed (visible in control lanes 7 and 8). But the signal intensity of lanes containing both *Repebody* and mCherry-HA (inputs 1–3) was substantially stronger than in the negative control (input 7). Interestingly, input 1, containing five times less mCherry-HA than input 7, still yielded a stronger signal. This suggests that the detected mCherry-HA was retained through interaction with the *Repebody* rather than non-specific binding to the resin.

EGFP-HA was only detected in the elution fractions at higher input volumes (inputs 5 and 6), which indicates weaker binding compared to mCherry-HA (Figure 13). The observation that input 6 produced a slightly stronger band than input 8 (despite equal loading volumes) suggests that EGFP may also bind to the *Repebody*, albeit less efficiently than mCherry.

The anti-HA western blotting of the flow-through fractions revealed residual mCherry-HA and EGFP-HA that did not bind to the *Repebody* or the Ni-NTA resin. As expected, the intensity of the flow-through bands increased with higher input volumes of each protein, reflecting the proportion of unbound protein passing through the column. This observation confirms that not all available mCherry-HA or EGFP-HA molecules interact with the *Repebody* under the tested conditions. Specifically, the stronger retention of mCherry-HA in the elutions corresponded with its reduced presence in the flow-through compared to EGFP-HA. This is consistent with the higher affinity binding of the *Repebody* to mCherry.

The clarity of this result is compromised by the fact that there is background binding of the column to HA-tagged proteins, but the thickness of the bands from inputs 1-3 compared to the band from input 7 confirms that the presence of mCherry-HA in the elution fraction can not solely be explained by unspecific binding to the Ni-NTA column. This is especially true when considering that input 1 had five times less mCherry-HA molecules compared to input 7, yet produced a thicker band, indicating that the presence of mCherry-HA in the elution fraction is largely attributed to the *Repebody* binding mCherry-HA.

EGFP-HA only produces bands on the western blot when higher volumes are loaded, indicating the *Repebody* binds mCherry with higher affinity. It is unlikely that the *Repebody* does not bind to EGFP at all, as the EGFP-HA band from input 6 is bigger than for input 8, despite the fact they had the same input volume. This affinity toward both can be explained by the structural similarity of the two proteins, as both exhibit the beta-barrel structure characteristic for fluorescent proteins, while their differences in fluorescence mostly come from differences in the unexposed fluorophore.

Anti-His blotting of the elution fractions confirmed the presence of the *Repebody*, and consequently the background interaction of mCherry-HA and EGFP-HA with the affinity gel.

### Gel filtration {#h2-4}
##### Aim
Analyze binding and specificity of the *Repebody* variants via gel filtrations.

##### Experimental design
Size exclusion chromatography, also called gel filtration, separates proteins natively by hydrodynamic size using a porous material. Unlike gel electrophoresis using agarose or polyacrylamide, the matrix  is composed in such a way that its pores exclude larger proteins, causing them to elute faster. The continuous flow out of the column is monitored by a UV-VIS detector. Most proteins containing amino acids tyrosine, tryptophan or cystine could be detected at 280 nm, fluorescent proteins could be detected additionally at their excitation maximum. 

To analyze the binding between two proteins, each protein was first applied to the column individually to determine its elution volume. Subsequently, a mixture of both proteins was loaded onto the column. If the complex elutes at an earlier volume, this indicates an increased hydrodynamic size and therefore an interaction between the two proteins. If the elution volume remains unchanged, no interaction is observed.

The proteins analyzed were the ssDNA-*Repebody*, the unmodified-*Repebody*, and also mCherry-TEV-10xHis, EGFP-TEV-10xHis and mTagBFP2-10xHis. These were purified via immobilized metal affinity chromatography (IMAC) and gel filtration, yielding large amounts of highly pure proteins. (The purification via IMAC of these samples was performed by our secondary PI, Dr Salavei, as was every gel filtration shown).

##### Results
Purified mCherry-TEV-10×His eluted at approximately 17 mL under the given chromatographic conditions (Figure 14). When mixed with the ssDNA-*Repebody*, two distinct peaks were observed at 280 nm, corresponding to the absorbance of both *Repebody* and mCherry (Figure 15). The peak with elution volume at ~17 ml represents unbound *Repebody*, while the peak with elution volume at ~15.5 ml corresponds to the *Repebody*–mCherry complex. The shift of this peak toward a lower elution volume reflects an increase in hydrodynamic size, indicating complex formation.

At 587 nm, where absorbance specifically corresponds to mCherry (red trace), the elution profile further confirms complex formation. The observed shift in mCherry’s elution volume upon addition of the ssDNA-*Repebody* demonstrates an increase in hydrodynamic size due to binding. Notably, no residual mCherry peak is visible at the original elution volume (~17 mL), suggesting that all mCherry molecules were bound by *Repebody* under these conditions. In contrast, a second peak corresponding to free *Repebody* remains detectable at 280 nm, consistent with excess unbound *Repebody* in the mixture. From these results, it can be concluded that two moles of *Repebody* are sufficient to fully bind one mole of mCherry under the experimental conditions used and most likely one molecule of mCherry binds only one molecule of *Repebody*.

The shift in elution volume becomes even more obvious when overlaying the 587 nm chromatograms from two separate runs—one with mCherry alone and one with the *Repebody*–mCherry mixture (Figures 16 and 17). The presence of two distinct peaks at 587 nm clearly indicates complex formation, as both peaks correspond to mCherry absorbance.

To assess the specificity of the *Repebody*, the same experimental setup was repeated with EGFP and mTagBFP2. Both proteins eluted at approximately 17 mL (Figures 18 and 21), and their elution profiles remained unchanged upon addition of either *Repebody* variant (Figures 19, 20, 22, and 23). These results confirm that the *Repebody* does not interact with EGFP or mTagBFP2, demonstrating its specificity toward mCherry.


{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/mcherry.webp"
alt="Gel filtration with purified mCherry-TEV-10xHis."
caption="**Figure 14:** Gel filtration with purified mCherry-TEV-10xHis. Absorbance is measured at 280 nm (black) and at the excitation maximum of mCherry, 587 nm (red). Peak at around ~17 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/srb-mcherry-combined.webp"
alt="Gel filtration with mixture of mCherry-TEV-10xHis and ssDNA-*Repebody* (molar ratio 1:2)."
caption="**Figure 15:** Gel filtration with mixture of mCherry-TEV-10xHis and ssDNA-*Repebody* (molar ratio 1:2). The graph shows absorbance at 280 nm (black) and at the excitation maximum of mCherry, 587 nm (red). "
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/srb.webp"
alt="Gel filtration with purified ssDNA-*Repebody*."
caption="**Figure 16:** Gel filtration with purified ssDNA-*Repebody*. Absorbance is measured at 280 nm (black). Peak at around ~17 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/urb.webp"
alt="Gel filtration with purified unmodified-*Repebody*."
caption="**Figure 17:** Gel filtration with purified unmodified-*Repebody*. Absorbance is measured at 280 nm (black). Peak at around ~17 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/overlays/srb-mcherry-overlay.webp"
alt="Overlay of gel filtrations of ssDNA-*Repebody* and mCherry."
caption="**Figure 18:** Overlay of gel filtration chromatograms recorded at 587 nm. The black trace represents mCherry alone, while the red trace shows the mixture of ssDNA-*Repebody* and mCherry (2:1 molar ratio). The mixture exhibits an earlier elution peak, indicating complex formation."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/overlays/urb-mcherry-overlay.webp"
alt="Overlay of gel filtrations of unmodified-*Repebody* and mCherry."
caption="**Figure 19:** Overlay of gel filtration chromatograms recorded at 587 nm. The black trace represents mCherry alone, while the red trace shows the mixture of unmodifed-*Repebody* and mCherry (2:1 molar ratio). The mixture exhibits an earlier elution peak, indicating complex formation."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/egfp.webp"
alt="Gel filtration with purified EGFP-TEV-10xHis."
caption="**Figure 20:** Gel filtration with purified EGFP-TEV-10xHis. Absorbance is measured at 280 nm (black) and at the excitation maximum of EGFP, 488 nm (red). Peak at around ~17 ml"
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/srb-egfp-combined.webp"
alt="Gel filtration with purified EGFP-TEV-10xHis and ssDNA-*Repebody*."
caption="**Figure 21:** Gel filtration with purified EGFP-TEV-10xHis and ssDNA-*Repebody*. Absorbance is measured at 280 nm (black) and at the excitation maximum of EGFP 488 nm (green). Peak at around ~17 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/urb-egfp-combined.webp"
alt="Chromatogram of gel filtration with purified EGFP-TEV-10xHis and unmodified-*Repebody*."
caption="**Figure 22:** Chromatogram of gel filtration with purified EGFP-TEV-10xHis and unmodified-*Repebody*. Absorbance is measured at 280 nm (black) and at the excitation maximum of EGFP 488 nm (green). Peak at around ~17 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/mtagbfp2.webp"
alt="Gel filtration with purified mTagBFP2-TEV-10xHis."
caption="**Figure 23:** Gel filtration with purified mTagBFP2-TEV-10xHis. Absorbance is measured at 280 nm (black) and at the excitation maximum of mTagBFP2, 399 nm (blue). Peak at around ~16.5 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/mtagbfp2-srb-combined.webp"
alt="Gel filtration with purified mTagBFP2-TEV-10xHis and ssDNA-*Repebody*."
caption="**Figure 24:** Gel filtration with purified mTagBFP2-TEV-10xHis and ssDNA-*Repebody*. Absorbance is measured at 280 nm (black) and at the excitation maximum of mTagBFP2, 399 nm (blue). Peak at around ~16.5 mL."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/mtagbfp2-urb-combined.webp"
alt="Gel filtration with purified mTagBFP2-TEV-10xHis and unmodified-*Repebody*."
caption="**Figure 25:** Gel filtration with purified mTagBFP2-TEV-10xHis and unmodified-*Repebody*. Absorbance is measured at 280 nm (black) and 399nm (blue). Peak at around ~16.5 mL."
>}}

##### Conclusion
Gel filtration results clearly demonstrate that the *Repebody* binds specifically to mCherry under the conditions tested, as no complex formation was observed with two other fluorescent proteins. Both *Repebody* variants show similar affinity and specificity in the binding to mCherry, EGFP and mTagBFP2.

### Far western blot {#h2-5}
##### Aim
The standard Western Blot relies on antibodies to specifically detect proteins after they are immobilized on a membrane, such as PVDF or Nitrocellulose. A primary antibody binds either the target protein directly, or an epitope tag (such as His or HA) that is fused to the target. While antibodies provide high specificity and robustness in this method, the production is time-consuming and costly. It also relies on the use of animals, which requires ethical considerations.

Our project aims to explore *Repebodies* as an alternative to antibodies. *Repebodies* can be produced recombinantly in *E. coli*, far easier and also without the use of animals.

In order to test the potential of the *Repebody* to replace standard antibodies for methods like Western blotting, we performed a Far Western blot (Figure 26).

Having established the binding of the *Repebody* to mCherry, this modification to the standard western blot was intended as a proof-of-concept for using *Repebodies* in protein detection workflows. In our case, we use *Repebodies* instead of a primary antibody for target recognition. As our *Repebody* is labeled with a His-tag, it can then be detected with an anti-His antibody, which in turn are recognized by a standard anti-mouse-HRP-antibody, fused to a horseradish peroxidase for imaging via chemiluminescence. This detection sandwich, consisting of *Repebody* that binds the target protein, an anti-His antibody that binds the *Repebody*, and a secondary antibody that binds the anti-His antibody, serves as a proof of concept for the potential applications of the *Repebody* in a staple method of molecular biology, the western blot.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/repebody/westernblot.svg"
alt="Schematic of a far western blot."
caption="**Figure 26:** Schematic of a far western blot. Uses standard western blot principles, but applies the Repebody first, which gets detected by an anti-His antibody, allowing detection by HRP-conjugated secondary antibodies."
>}}

##### Experimental design
The target proteins immobilized on the membrane were mCherry-HA and EGFP-HA from clarified lysates. The lysates were prepared following expression in *E. coli* BL21 (DE3) cells harboring the [plasmids]((/freiburg/protocols/#h2-2)) pIG25-110 and pIG25-111, respectively. After expression, the cells were sonicated and centrifuged to obtain clarified lysates.

The ssDNA-*Repebody* was expressed in *E. coli* BL21 (DE3) cells using the plasmid pIG25-108 under optimized conditions (Figure 1; 25 °C, 0.4 mM IPTG, 16 h). The protein was purified via Ni-NTA spin column chromatography, and the elution fraction was used to prepare the blotting solution (PBS containing 3% BSA, 0.1% Tween 20, and 0.1% sodium azide) at a final protein concentration of approximately 1.1 mg/mL.

##### Results
###### Experiment 1
Despite the presence of some nonspecific bands most likely from endogenous proteins (Figure 27), the first far-western blot represents a promising initial step toward employing the *Repebody* as an antibody-like reagent in standard western blotting. Notably, mCherry-HA produced a detectable signal, indicating that the *Repebody* can recognize its target in a blotting format.


{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb1.webp"
alt="First attempt at a far-western blot."
caption="**Figure 27:** First attempt at a far-western blot. (A) Membrane incubated with the *Repebody* blotting solution, followed by primary anti-His and HRP-conjugated secondary antibodies. (B) Control western blot probed with anti-His antibodies only. Lysates containing mCherry-HA and EGFP-HA were loaded onto SDS gel in undiluted form and at an 8-fold dilution."
>}}

###### Experiment 2
To validate the results, the experiment was repeated with Ponceau S staining prior membrane blocking and incubation with *Repebody* and antibodies, and the *Repebody* blotting solution was loaded in the last lane as a negative control.

Increasing the Tween-20 concentration in *Repebody* blotting solution improved binding specificity of the *Repebody*. However, a substantial loss of native proteins during transfer reduced the detectable signal (Figure 28). The appearance of signal for both mCherry-HA and EGFP-HA in the negative controls (Figures 29 and 30) limited the interpretability of these results. Although unintended, this observation may reflect structural similarities between mCherry and EGFP that promote weak cross-reactivity.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb2-ponceau.webp"
alt="Ponceau S staining of the membrane prior to incubation with any blotting solution."
caption="**Figure 28:** Ponceau S staining of the membrane prior to incubation with any blotting solution. The upper panel shows denatured samples. The thick bands correspond in size to mCherry-HA and EGFP-HA. The lower panel shows native samples prepared with SDS-PAGE loading buffer but kept on ice instead of being heated."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb2-denatured.webp"
alt="Far western blot against denatured targets."
caption="**Figure 29 (denatured samples):** (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb2-native.webp"
alt="Far western blot against native targets."
caption="**Figure 30 (native samples):**  (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

###### Experiment 5
The experiment was repeated with reduced transfer time and purified *Repebody* was used instead of blotting solution for the negative control blotting.

This further improved experimental reliability. Negative controls behaved as expected, validating that the *Repebody* functions effectively as a blotting reagent (Figures 31 and 32). The increased signal observed for native samples following a shorter transfer time (reduced by half) suggests improved transfer efficiency. Interestingly, *Repebody* binding was specific under denaturing conditions but not under native ones—contrary to results from other assays performed under native conditions (pulldown and gel filtration), which indicated no interaction with EGFP.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb3-denatured.webp"
alt="Far western blot against denatured targets."
caption="**Figure 31 (denatured samples):** (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb3-native.webp"
alt="Far western blot against native targets."
caption="**Figure 32 (native samples):** (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

###### Experiment 4
The transfer time was reduced further (by an additional 33%), however even samples diluted 1:4 showed a detectable signal under native conditions and a strong signal when denatured (Figures 33 and 34). With all controls functioning properly, this final experiment supports the reproducibility of the previous results and benefits from the use of samples with known concentrations [(Figures 11 and 12)](/freiburg/results/#fluorstand), allowing for semi-quantitative estimation of *Repebody* affinities toward mCherry and EGFP.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb4-denatured.webp"
alt="Far western blot against denatured targets."
caption="**Figure 33 (denatured samples):** (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb4-denatured.webp"
alt="Far western blot against native targets."
caption="**Figure 34 (native samples):** (A) Far-western blot using the *Repebody* blotting solution. (B) Anti-HA staining confirming the presence of both mCherry-HA and EGFP-HA. (C) Anti-His staining used as a control."
>}}

##### Conclusion and Outlook
The far-western blot experiments demonstrate that a single Ni-NTA purification step produces a *Repebody* preparation suitable for use as a functional blotting reagent when expressed in *E. coli* BL21 (DE3) cells. The purified *Repebody* remained stable and active at least 1.5 weeks across multiple applications. Interestingly, native EGFP was detected despite pulldown and gel-filtration assays showing little to no interaction, suggesting that the extended incubation time used in the far-western blot (3 h) may permit accumulation of weak or transient binding. While the *Repebody* displays high affinity for mCherry, weak residual affinity for EGFP could account for this observation.

Future work should include quantitative determination of *Repebody* affinities toward mCherry, EGFP, and mTagBFP2 using kinetic methods such as fluorescence polarization or biolayer interferometry. Engineering approaches could further enhance applicability, for example by fusing the *Repebody* to an antibody constant region recognized by existing secondary antibodies or directly to horseradish peroxidase to enable single-step detection.

Overall, [ssDNA optimized](https://registry.igem.org/parts/bba-25iqcj3b) and [unmodified mCherry-binding *Repebody*](https://registry.igem.org/parts/bba-25x0la8k) variants were successfully expressed and purified in soluble form from *E. coli*. Pulldown, gel-filtration, and far-western blot assays consistently verified specific target recognition, highlighting the potential of *Repebodies* as versatile, antibody-mimetic protein binders with broad biotechnological relevance.

## Retrons {#h3}
### pCDFDuetIso {#h3-1}
##### Aim
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Experimental design
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Results
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Conclusion
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 

### Restrons and qPCR {#h3-2}
##### Aim
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Experimental design
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Results
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Conclusion
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 

## BACTH {#h4}
Early into the research about bacterial two hybrid systems, we started focusing on the [BACTH system](/freiburg/description/#h5-1). 
The BACTH system is based on the adenylate cyclase of the pathogenic bacterium *Bordetella pertussis*. Normally, this enzyme catalyzes the formation of cAMP from ATP in human cells targeted by the bacterium<a class=”ref” href="#ref1">[1]</a>. However, this adenylate cyclase can be split into three parts, a haemolytic domain, which is not used in the BACTH system, the active site (T25 subunit) and a calmodulin binding site (T18 subunit). If the active site and the calmodulin binding site are brought in spatial proximity, the activity of the enzyme is restored. In the BACTH system, this is achieved by fusing interacting proteins to each subunit. If the subunits are able to interact, a bacterium without an endogenous adenylate cyclase can survive on minimal media with added maltose or lactose<a class=”ref” href="#ref2">[2]</a><a class=”ref” href="#ref3">[3]</a>. 
Further information can be found in the [BACTH background](/freiburg/description/#h5-1) section of our description page. 
 

### Qualitative BACTH assay using the unmodified-*Repebody* and the ssDNA-optimized-*Repebody* as well as mCherry as the target {#h4-1}

##### Aim
  We aimed to test whether the BACTH system is suitable for detecting interactions of a *Repebody* and its specific binding partner. Successful detection of the interaction between our *Repebodies* and mCherry would serve as a proof of concept. We aimed to find out if the size of the *Repebody* or the position of its binding site would hinder the interaction of the two adenylate cyclase subunits, thereby rendering the BACTH system non-functional. These factors also dictated our decisions in [plasmid design](/freiburg/plasmid-design/#). 
##### Experimental design
We tested both the unmodified-mCherry-binding-*Repebody* ([BBa_25X0LA8K](https://registry.igem.org/parts/bba-25x0la8k)) and the ssDNA-optimized-mCherry-binding-*Repebody* ([BBa_25IQCJ3B](https://registry.igem.org/parts/bba-25iqcj3b)) against mCherry as the target and eGFP as a negative control. We chose eGFP because of its similar size and structure to mCherry, while there is no interaction reported between the *Repebody* and eGFP<a class=”ref” href="#ref1">[1]</a>. Due to time constraints, we decided to fuse the *Repebodies* exclusively to the T25 subunit 
([BBa_25H9D35L](https://registry.igem.org/parts/bba-25h9d35l), [BBa_255QHYDE](https://registry.igem.org/parts/bba-255qhyde), [BBa_25L4RPGJ](https://registry.igem.org/parts/bba-25l4rpgj), [BBa_25QRQ2FK](https://registry.igem.org/parts/bba-25qrq2fk), [BBa_25FKOX5Q](https://registry.igem.org/parts/bba-25fkox5q), [BBa_2540IZIE](https://registry.igem.org/parts/bba-2540izie), [BBa_252LEBS1](https://registry.igem.org/parts/bba-252lebs1), [BBa_25HK2H4O](registry.igem.org/parts/bba-25hk2h4o)), while mCherry and eGFP were fused to the T18 subunit 
([BBa_25EO6BEC](https://registry.igem.org/parts/bba-25eo6bec), [BBa_25TAHASE](https://registry.igem.org/parts/bba-25tahase), [BBa_259SSWC8](https://registry.igem.org/parts/bba-259sswc8), [BBa_253I2YTC](https://registry.igem.org/parts/bba-253i2ytc), [BBa_2584YQ8N](https://registry.igem.org/parts/bba-2584yq8n), [BBa_25TTPMRP](https://registry.igem.org/parts/bba-25ttpmrp), [BBa_25V2YRYF](https://registry.igem.org/parts/bba-25v2yryf), [BBa_25H5OOE1](https://registry.igem.org/parts/bba-25h5ooe1)). We did not expect different results when fusing the *Repebodies* to the T18 subunit and mCherry or eGFP to the T25 subunit. Nevertheless, these combinations could also be tested, to find the best one. 
The combinations we created can be found in the [protocol](/freiburg/protocols) of the BACTH assay.

For the assay we followed the steps disclosed in Dr. Bouveret’s review <a class=”ref” href="#ref3">[3]</a>, a modified version provided by Dr. Wallner and the protocol of the Euromedex kit <a class=”ref” href="#ref4">[4]</a>:
After co-transforming the plasmids into *E. coli* BTH101, we set up overnight cultures of multiple colonies and induced them with IPTG (0.5 mM). After approximately 18 hours of incubation at 30° C and shaking, 2 µl of the overnight culture were dropped onto M63/Maltose plates with X-Gal (40 µg/ml) and IPTG (0.5 mM). The samples were put on the same plates as their respective controls to ensure easier comparison between them. The plates were photographed after 24 and 48 hours of incubation at 30° C. 

##### Results
After 24 hours of incubation, the positive control showed a clear and intense blue colour. Nine out of sixteen *Repebody*-mCherry combinations developed a light blue colour, while all *Repebody*-eGFP combinations as well as the other negative controls remained translucent. The blue colonies indicate the successful reconstitution of the adenylate cyclase activity and therefore, a functional interaction between the *Repebody* fused to T25 and target mCherry fused to T18 subunit. After 48 hours the blue colouring of the positive control and the *Repebody*–mCherry pairs intensified, while the controls remained translucent. This time-dependent intensification further supports the reliability of the interaction signal.

Figure 1 presents a representative selection of four *Repebody*-mCherry constructs alongside controls to visualize these patterns. We also prepared a master control plate that included all individual control conditions except for the co-transformation of *Repebody* and eGFP constructs.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bacth/results-figure-1.webp"
alt="qualitative assay figure"
caption="**Figure 1:** Selection of M63/Maltose plates used in BACTH essay after 48 hours of incubation at 30° C.  Only a single sample of the controls was plated. (A) Plate with triplicates of pKT25-unmodified-*Repebody* + pUT18C-mCherry (6) / pUT18C-eGFP (6n) and respective controls. (B) Plate with triplicates of pKT25-unmodified-*Repebody*-(GGS)3 + pUT18C-mCherry-(GGS)3 (8) / pUT18C-eGFP-(GGS)3 (8n) and respective controls. (C) Plate with triplicates of pKT25-ssDNA-optimized-*Repebody* + pUT18C-mCherry (14)  / pUT18C-eGFP (14n) and respective controls. (D) Plate with triplicates of pKT25-ssDNA-optimized-*Repebody*-(GGS)3 + pUT18C-mCherry-(GGS)3 / pUT18C-eGFP-(GGS)3 and respective controls. (E) sample A: control with different *Repebody*; sample B: control with different *Repebody*; sample C: pKNT25 + pUT18-mCherry; sample D: pKNT25 + pUT18C-mCherry; sample E: pKT25 + pUT18-eGFP; sample F: pKT25 + pUT18C-eGFP; sample G: pKNT25-ssDNA-optimized-*Repebody* + pUT18; sample H: pKT25-ssDNA-optimized-*Repebody* + pUT18; sample pos.: T18 and T25 with leucine zipper; sample neg.: plasmids with T25 and T18 sub units, without *Repebody* or mCherry."
>}}

The results of the BACTH assay are summarized in table 1: 

<p id="table-caption">
<strong>Table 1:</strong> Results of the BACTH assays. pKNT25-unmodified-<i>Repebody</i> (N-unmodified-<i>Repebody</i>) pKT25-unmodified-<i>Repebody</i> (C-unmodified-<i>Repebody</i>), pKNT25-ssDNA-optimized-<i>Repebody</i> (N-ssDNA-<i>Repebdy</i>) and
pKT25-ssDNA-optimized-<i>Repebody</i> (C-ssDNA-<i>Repebdy</i>), were co-transformed with either pUT18-mCherry (N-mCherry), pUT18-EGFP (N-EGFP), pUT18C-mCherry (C-mCherry) or pUT18C-EGFP (C-EGFP). The same was also done with a (GGS)3 linker. ‘/’ indicates the result of this assay was inconclusive. It is likely two samples have been mixed up.
</p>
<table>
	<tr>
		<th></th>
		<th>N-mCherry</th>
		<th>N-EGFP</th>
		<th>C-mCherry</th>
		<th>C-EGFP</th>
	</tr>
	<tr>
		<td>N-unmodified-<i>Repebody</i></td>
		<td>-</td>
		<td>-</td>
		<td>-</td>
		<td>-</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i></td>
		<td>-</td>
		<td>-</td>
		<td>+</td>
		<td>-</td>
	</tr>
	<tr>
		<td>N-ssDNA-<i>Repebody</i></td>
		<td>+</td>
		<td>-</td>
		<td>/</td>
		<td>-</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i></td>
		<td>-</td>
		<td>-</td>
		<td>+</td>
		<td>-</td>
	</tr>
	<tr>
		<th>(GGS)3</th>
		<th>N-mCherry</th>
		<th>N-EGFP</th>
		<th>C-mCherry</th>
		<th>C-EGFP</th>
	</tr>
	<tr>
		<td>N-unmodified-<i>Repebody</i></td>
		<td>+</td>
		<td>-</td>
		<td>+</td>
		<td>-</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i></td>
		<td>-</td>
		<td>-</td>
		<td>-</td>
		<td>-</td>
	</tr>
	<tr>
		<td>N-ssDNA-<i>Repebody</i></td>
		<td>+</td>
		<td>-</td>
		<td>+</td>
		<td>-</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i></td>
		<td>-</td>
		<td>-</td>
		<td>+</td>
		<td>-</td>
	</tr>
</table>

<p id="table-caption">
<strong>Table 2:</strong> Results of the BACTH assays of the general controls. pKNT25-unmodified-<i>Repebdy</i> (N-unmodified-<i>Repebdy</i>) pKT25-unmodified-<i>Repebdy</i> (C-unmodified-<i>Repebdy</i>), pKNT25-ssDNA-optimized-<i>Repebdy</i> (N-ssDNA-<i>Repebdy</i>),
pKT25-ssDNA-optimized-<i>Repebdy</i> (C-ssDNA-<i>Repebdy</i>), pUT18-mCherry (N-mCherry), pUT18-EGFP (N-EGFP), pUT18C-mCherry (C-mCherry) and pUT18C-EGFP (C-EGFP), were co-transformed with pUT18C, pUT18, pKNT25 or pKNT25. A positive control with pKT25-zip and pUT18C-zip was made. ‘/’ suggests that no assay was performed with this combination.
</p>
<table>
	<tr>
		<th>General Controls</th>
		<th>pKNT25</th>
		<th>pKT25</th>
		<th>pUT18</th>
		<th>pUT18C</th>
		<th>pUT18C-zip<th>
	</tr>
	<tr>
		<td>N-unmodified-<i>Repebody</i></td>
		<td>/</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i></td>
		<td>/</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>N-ssDNA-<i>Repebody</i></td>
		<td>/</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i></td>
		<td>/</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>N-mCherry</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>C-mCherry</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>N-EGFP</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>C-EGFP</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
	</tr>
	<tr>
		<td>pKT25-zip</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
		<td>/</td>
		<td>+</td>
	</tr>
	<tr>
		<td>pKNT25</td>
		<td>/</td>
		<td>/</td>
		<td>-</td>
		<td>/</td>
		<td>/</td>
	</tr>
</table>
<br>

##### Conclusion
The results suggest that the combination of *Repebody* and mCherry fusion proteins could reconstitute adenylate cyclase activity, as seen in blue colonies. Such reconstitution was not observed with *Repebody* and eGFP pairs. 
Interestingly, there is no clear trend indicating which combination yields better results. Incorporation of (GGS)3 linker does also not appear to affect the interaction efficiency. It is possible that the increased flexibility of the fusion proteins through a linker does not facilitate the interaction between the subunits, or that the (GGS)3 linker lacks the necessary length to influence the interaction capability. Both *Repebodies* appear to be functional, yet the ssDNA-optimized-*Repebody* seems to work better than the unmodified one, as more assays using it yield positive results (see table 2).

Surprisingly, certain combinations yield positive results with the ssDNA-optimized-*Repebody*, but produce negative results with the unmodified variant. These combinations require more investigation and experiments to determine the reason for our results. Possible causes might be varying expression of the constructs, protein folding efficiency,  systematic error in the experiment or other unknown issues. 

Although this experiment cannot prove a general applicability of the BACTH system for the screening of vast *Repebody* libraries, since we only tested small volumes and the bacteria in our culture expressed the same *Repebody*, it nevertheless lays a foundation for further development and optimization efforts to address challenges such as steric hindrance from more complex protein targets.

While these findings demonstrate that the BACTH system can successfully detect *Repebody*–target interactions, it was important to confirm that the negative results truly reflected a lack of binding, rather than potential issues with protein expression. To address this, we performed a dot blot assay to verify the expression of all fusion proteins and to validate the robustness of the BACTH system within our toolkit.

### BACTH dot blot {#h4-2}
##### Aim
The results from the BACTH assay suggest that the system is capable of selecting for *Repebodies* that bind a desired protein of interest. To strengthen this finding, we aimed to confirm these results by verifying the expression of all parts by a dot blot. This was crucial to ensure that negative BACTH results were not caused by a lack of protein expression. We especially wanted to show that eGFP as the negative control was expressed, as that could also be the reason for these construct combinations yielding negative results. A dot blot functions similar to the western blot, but without separating the proteins by size first. 

##### Experimental design
We decided to use two construct combinations for the dot blot that had been shown to function in the BACTH system beforehand. We selected the combinations of pKT25-unmodified-*Repebody*-6xHis + pUT18C-mCherry-HA/pUT18C-eGFP-HA and pKT25-ssDNA-optimized-*Repebody*-6xHis + pUT18C-mCherry-HA/pUT18C-eGFP-HA. The pKT25 + pUT18C were used as a negative control and mCherry with an His- or HA-tag as a positive control. 
Overnight cultures (50 mL) from the same colonies used in the BACTH assay were lysed. The cell lysate was spotted  onto two membranes. One membrane was probed with anti-His antibodies, the other with anti-HA antibodies. Detection was performed with an HRP-linked secondary antibody. 

##### Results
Signals were detected for all samples on both anti-HA (Figure 2) and anti-His blots (Figure 3), except for the negative control, which confirmed the expression of the target and *Repebody* fusion proteins. However, the combinations containing eGFP appeared weaker compared to their mCherry counterparts. As expected, negative controls remained undetectable, thus confirming the specificity of the antibody signals and indicating no background expression.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bacth/results-figure-2.webp"
alt="dot-blot figure"
caption="**Figure 2:** Dot blot of the selected construct combinations lysate. Lysate of *E. coli* BTH101 co-transformed with the *Repebody*-T25 and mCherry-/EGFP-T18 constructs were used. Both *Repebodies* were tagged with an 6xHis-tag. mCherry in the positive control (‘E’) was either marked with an His- or HA-tag dependent on the probing antibody. Otherwise mCherry and EGFP had an HA-tag. The negative control was a T25 and T18 plasmid without a *Repebody* or mCherry/EGFP."
>}}

##### Discussion:
The close to non visible signal observed in the EGFP samples is consistent with the known regulatory mechanism of the lac promoter, which is activated by cAMP produced upon adenylate cyclase reconstitution. Strong interactions, such as those between *Repebody* and mCherry, lead to higher cAMP levels, enhanced lac promoter activity, and consequently greater protein expression. Conversely, weaker or absent interactions, as seen in *Repebody*–EGFP pairs, result in lower cAMP production and reduced expression levels. This feedback can explain why the EGFP controls produce weaker signals despite confirmed protein expression.
As expected the negative control without any tagged protein remains unmarked by the antibodies. Ideally we would have wanted to repeat that experiment also with construct combinations, that yielded a negative result in the BACTH essay and with decreased protein concentration of the positive control, to make the EGFP controls more visible. 


##### Conclusion
The weaker signal observed in the eGFP samples is consistent with the known regulatory mechanism of the lac promoter, which is activated by cAMP produced upon adenylate cyclase reconstitution. Strong interactions, such as those between *Repebody* and mCherry, lead to higher cAMP levels, enhanced lac promoter activity, and consequently greater protein expression. Conversely, weaker or absent interactions, as seen in *Repebody*–eGFP pairs, result in lower cAMP production and reduced expression levels. This feedback can explain why the eGFP controls produce weaker signals despite confirmed protein expression.
As expected the negative control without any tagged protein remains unmarked by the antibodies. Ideally we would have wanted to repeat that experiment also with construct combinations, that yielded a negative result in the BACTH essay and with decreased protein concentration of the positive control, to make the eGFP controls more visible. 

### BACTH serial dilutions {#h4-3}
##### Aim
After demonstrating that the BACTH system is able to detect the interaction between a *Repebody* and its target protein in a culture, where all bacteria express these two proteins, we wanted to see whether the system could also select single bacteria with a functional BACTH system from a larger culture of non-functional cells. 

##### Experimental design
We used the same construct combination and cultures as in the dot blot experiment. The OD 600 of every culture was measured and then diluted to OD600 = 1. Then the *Repebody*-mCherry combinations were serially diluted until a ratio of 1:1,000,000 (*Repebody*-mCherry : *Repebody*-eGFP) was reached. The same was done with the positive BACTH control, which was diluted in the negative control. In addition to these dilutions, an undiluted sample and a negative control were included. All samples were then plated on M63/maltose plates containing ampicillin and kanamycin. These plates were kept at 30°C for around 60 hours. The plates were then replicated onto LB plates with X-Gal and IPTG, using autoclaved cotton velvet and a custom made rig. The LB plates were incubated at 30° C overnight. We expected a lot of blue colonies to appear on the plates with the undiluted functional *Repebody*-mCherry combination, with less blue colonies with increasing dilution. We anticipated not seeing any white colonies, since bacteria without a functional BACTH system would starve on the minimal media plates, due to their inability to use maltose as an energy source.

##### Results
The results of these experiments, shown in Table 3, were inconclusive. Around two-thirds of the plates show blue colonies. Unexpectedly, many plates also had white colonies. Furthermore, some negative control plates showed blue colonies despite lacking positive interaction constructs. 


<p id="table-caption">
<strong>Table 3:</strong>  LB replica plates, with X-Gal (40µg/ml), IPTG (0.5 mM), ampicillin (100 µg/ml) and kanamycin (25 µg/ml), of the serial dilution from selected construct combinations after approximately 18 hours of incubation at 30° C. pKT25-unmodified-<i>Repebdy</i> (C-unmodified-<i>Repebdy</i>), pKT25-ssDNA-modified-<i>Repebdy</i>  (C-ssDNA-<i>Repebdy</i>), pUT18-mCherry (C-mCherry), pUT18-EGFP (C-EGFP) were used. As well as the positive control with a leucine zipper and the negative control.
</p>

<table>
	<tr>
		<th>sample</th>
		<th>dilution</th>
		<th>LB plate after 24 hours of incubation at 30° C</th>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-mCherry</td>
		<td>undiluted</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-undiluted.avif"
		alt="sample 6 undiluted"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-mCherry, diluted with C-unmodified-<i>Repebody</i> + C-EGFP</td>
		<td>1:100</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-100.avif"
		alt="sample 6 1:100"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-mCherry, diluted with C-unmodified-<i>Repebody</i> + C-EGFP</td>
		<td>1:10.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-10000.avif"
		alt="sample 6 1:10000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-mCherry, diluted with C-unmodified-<i>Repebody</i> + C-EGFP</td>
		<td>1:100.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-100000.avif"
		alt="sample 6 1:100000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-mCherry, diluted with C-unmodified-<i>Repebody</i> + C-EGFP</td>
		<td>1:1.000.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-1000000.avif"
		alt="sample 6 1:1000000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-unmodified-<i>Repebody</i> + C-EGFP</td>
		<td>undiltued</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/6/6-only-6n.avif"
		alt="sample 6 neg. Ctrl."
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-mCherry</td>
		<td>undiluted</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-undiluted.avif"
		alt="sample 14 undiluted"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-mCherry, diluted with C-ssDNA-<i>Repebody</i> + C-EGFP</td>
		<td>1:100</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-100.avif"
		alt="sample 14 1:100"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-mCherry, diluted with C-ssDNA-<i>Repebody</i> + C-EGFP</td>
		<td>1:10.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-10000.avif"
		alt="sample 14 1:10000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-mCherry, diluted with C-ssDNA-<i>Repebody</i> + C-EGFP</td>
		<td>1:100.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-100000.avif"
		alt="sample 14 1:100000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-mCherry, diluted with C-ssDNA-<i>Repebody</i> + C-EGFP</td>
		<td>1:1.000.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-1000000.avif"
		alt="sample 14 1:1000000"
		>}}
		</td>
	</tr>
	<tr>
		<td>C-ssDNA-<i>Repebody</i> + C-EGFP</td>
		<td>undiltued</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/14/14-only-14n.avif"
		alt="sample 14 neg. Ctrl."
		>}}
		</td>
	</tr>
	<tr>
		<td>pKT25-zip + pUT18C-zip</td>
		<td>undiluted</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-undiluted.avif"
		alt="sample pos undiluted"
		>}}
		</td>
	</tr>
	<tr>
		<td>pKT25-zip + pUT18C-zip, diluted with pKNT25 + pUT18</td>
		<td>1:100</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-100.avif"
		alt="sample pos 1:100"
		>}}
		</td>
	</tr>
	<tr>
		<td>pKT25-zip + pUT18C-zip, diluted with pKNT25 + pUT18</td>
		<td>1:10.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-10000.avif"
		alt="sample pos 1:10000"
		>}}
		</td>
	</tr>
	<tr>
		<td>pKT25-zip + pUT18C-zip, diluted with pKNT25 + pUT18</td>
		<td>1:100.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-100000.avif"
		alt="sample pos 1:100000"
		>}}
		</td>
	</tr>
	<tr>
		<td>pKT25-zip + pUT18C-zip, diluted with pKNT25 + pUT18</td>
		<td>1:1.000.000</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-1000000.avif"
		alt="sample pos 1:1000000"
		>}}
		</td>
	</tr>
	<tr>
		<td>pKNT25 + pUT18</td>
		<td>undiluted</td>
		<td>
		{{< figure
		src="https://static.igem.wiki/teams/5672/figures/bacth/dilutions/pos/pos-only-neg.avif"
		alt="sample pos neg. Ctrl."
		>}}
		</td>
	</tr>
</table>
<br></br>

##### Conclusion
It was expected that the LB plates with the undiluted *Repebody*-mCherry construct combination would be covered by blue colonies. These numbers should decrease the more diluted the samples were. White colonies should not appear. On the negative control plate no colonies should have grown. Based on previous BACTH assay data, we know that the *Repebody*-mCherry constructs used in this experiment reliably interact, producing blue colonies. We also know that the *Repebody*-eGFP constructs do not interact and do not result in blue colonies. The bacteria with these colonies should not be able to survive on the M63/maltose plates and henceforth there should be no white colonies on the LB plates. 
While unlikely, the appearance of white colonies on the LB plates and blue colonies on the negative control plates could be explained by contamination, introduced in the plate replication step. Contamination could either originate from contaminated velvet, although it was autoclaved, or from the M63/maltose plates. The M63 plates were incubated at 30° C for almost 60 hours, which could have led to growth of contaminating bacteria. It would require contamination by two bacterial strains, to cause the results we got. One of these would have to be unable to cleave X-Gal using a &beta-galactosidase, thereby remaining white on the X-Gal containing media, while the other strain should not suffer from that problem. Additionally both strains would have to be resistant against ampicillin and kanamycin. Another possibility is that the concept of the experiment is flawed, although we don’t see a reason to assume this.  

Further categorisation of the unexpected colonies, like replating them on fresh M63/maltose and LB plates with antibiotics, IPTG and X-Gal, and repetition of the experiment would be necessary to resolve these issues. However, due to time constraints, these additional experiments were not conducted. Consequently, we cannot conclusively demonstrate that the BACTH system can isolate single bacterial cells with functional protein interactions from a mixed culture. Further testing is required to obtain reliable  results. 

## Targeted protein degradation {#h5}
I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 

### Target expression {#h5-1}
##### Aim
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Experimental design
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Results
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Conclusion
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 

### Degrader expression {#h5-2}
##### Aim
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Experimental design
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Results
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Conclusion
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 

### Degradation {#h5-3}
##### Aim
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Experimental design
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Results
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
##### Conclusion
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 




## References {#re}
<p>
<!-- Repebody characterization -->
[1]: Kim et al. (2016). https://doi.org/10.1016/j.bbrc.2016.01.129

<!-- Selection -->
[1] <a class=”ref” name="ref1"></a> Carbonetti, N. H. (2010). Pertussis toxin and adenylate cyclase toxin: Key virulence factors of *Bordetella pertussis* and cell biology tools. *Future Microbiology*, 5(3), 455–469. https://doi.org/10.2217/fmb.09.133

[2] <a class=”ref” name="ref2"></a> Karimova, G., Pidoux, J., Ullmann, A., & Ladant, D. (1998). A bacterial two-hybrid system based on a reconstituted signal transduction pathway. *Proceedings of the National Academy of Sciences*, 95(10), 5752–5756. https://doi.org/10.1073/pnas.95.10.5752

[3] <a class=”ref” name="ref3"></a> Battesti, A., & Bouveret, E. (2012). The bacterial two-hybrid system based on adenylate cyclase reconstitution in Escherichia coli. *Methods*, 58(4), 325–334. https://doi.org/10.1016/j.ymeth.2012.07.018 

[4] <a class=”ref” name="ref4"></a> https://shopresearch.euromedex.com/document/FTPDF/EUK001.pdf
</p>