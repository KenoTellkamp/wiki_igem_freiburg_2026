---
title: Engineering Success
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/engineering.jpg'
omit_header_text: true
sidecontent: true
sidebar: true
leftRocks: true
rightRocks: true
headerTitle: true
description: Design. Build. Test. Learn. Repeat.
js: "eng-cycle.js"
toc:
  - id: "h1"
    text: "Overview"
  - id: "h2"
    text: "Project Cycle"
  - id: "h4"
    text: <p><i>Repebody</i> Characterization</p>
    subpoints:
    - id: "h4-1"
      text: "GBP binding"
    - id: "h4-2"
      text: "Gel Filtration"
    - id: "h4-3"
      text: "Pulldown Assays"
    - id: "h4-4"
      text: "Far Western Blot"
  - id: "h5"
    text: "Retrons"
    subpoints:
      - id: "h5-1"
        text: "Mutation reporter"
      - id: "h5-2"
        text: "pCDFDuetIso"
  - id: "h6"
    text: "Selection"
    subpoints:
      - id: "h6-1"
        text: "BACTH"
  - id: "re"
    text: "References"
---

## Overview {#h1}
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
  Let them all be individuals. We'll put some happy little leaves here and there. These things happen automatically.
  All you have to do is just let them happen. Everyone wants to enjoy the good parts - but you have to build the framework first. 
  Let's do that again. I'm gonna start with a little Alizarin crimson and a touch of Prussian blue. 
  The very fact that you're aware of suffering is enough reason to be overjoyed that you're alive and can experience it. If you do too much it's going to lose its effectiveness. 
  If you don't think every day is a good day - try missing a few. You'll see. In life you need colors. Fluff it up a little and hypnotize it. We can fix anything. Automatically, 
  all of these beautiful, beautiful things will happen. There we go. Look at them little <a id="stickbug" href="https://www.youtube.com/watch?v=rsDTJpsjxgs"title=";)">rascals</a>.

##  Project cycle {#h2}
{{< eng-slider-container title="Retrons">}}
    {{< eng-slide stage="Design">}}
During the initial planning process of our project, we decided to use an antimicrobial peptide called Sushi S1 which derives from the lipopolysaccharide (LPS)-binding region of Factor C of horseshoe crabs. Our literature research showed that Sushi S1 has one of the lowest minimum inhibitory concentrations (MIC) and minimum bactericidal concentrations (MBC) against gram-negative bacteria like *E.&nbsp;coli* in general [[1]](#Ref1) and our target pathogen *Pseudomonas aeruginosa* in particular [[2]](#Ref2). By choosing a highly effective AMP, we want to make sure that as much bacteria as possible are killed upon delivery of the plasmid and induction of peptide expression.

In previous publications the functionality of Sushi S1 was only tested by applying the synthesized peptide to the bacteria [[3]](#Ref3). It was shown that the peptide binds with high affinity to Lipopolysaccharides (LPS) on the surface of the outer membrane of gram-negative bacteria [[4,](#Ref4)[5](#Ref5)]. Since we have not found any papers trying to express Sushi S1 inside the targeted bacterium, we decided to first test what cellular localization of the peptide has the biggest impact on the bacterial growth.

We designed three versions of our plasmid allowing us to test the effect of Sushi S1 at three different locations: in the cytoplasm, the periplasm or the extracellular space. In the framework of iGEM we first focused on experiments with the gram-negative bacterium *E. coli*. 
    {{< /eng-slide >}}    
    {{< eng-slide stage="Build">}}
Using the pET-22b(+) plasmid backbone we cloned three variants of Sushi S1:

- Cytoplasmic: pelB signal sequence was deleted from plasmid backbone
- Periplasmic: pelB signal sequence [[6]](#Ref6) 
- Extracellular: insertion of heat-stable toxin II (HSTII) secretion sequence [[7]](#Ref7) 

For cloning purposes and plasmid amplification we used *E.&nbsp;coli* Top 10. The nucleotide sequence of Sushi S1 was ordered as a synthesized G-block fragment from IDT. Our cloning strategy for the various plasmids consisted of a combination of restriction digest, Gibson assembly and Site Directed Mutagenesis (get more details about the cloning process in our [Notebook](https://2025.igem.wiki/freiburg/notebook)).
    {{< /eng-slide >}}
    {{< eng-slide stage="Test">}}
We performed growth curve experiments in *E.&nbsp;coli* BL21(DE3) and *E.&nbsp;coli* BL21(DE3)-pRARE2-LysS and measured OD<sub>600</sub> over time after induction of Sushi S1 expression (read more about our growth curve experiments on the [Results page](https://2025.igem.wiki/freiburg/results)). We compared the three localizations with the growth of two different controls (empty pET-22b(+) plasmid and non-induced cultures).

{{< figure 
src="https://static.igem.wiki/teams/5057/results/plasmid/signaling-sequences-comparison.png" 
alt="Experimental Setup" 
caption="**Figure 1 Expression of Sushi S1 fused to different localization sequences in *E.&nbsp;coli* BL21(DE3)** OD<sub>600</sub> values of bacterial cultures after peptide induction with 0.5&nbsp;mM IPTG, cultured at 30°C and 200&nbsp;rpm in LB-medium (n = 2). pelB-Sushi: periplasmic Sushi S1, HSTII-Sushi: extracellular Sushi S1, Sushi: cytoplasmic Sushi S1. Controls: empty pET-22b(+) plasmid and uninduced bacterial cultures." 
width="90%">}}

Our initial findings revealed: 

- Sushi S1 expression inhibited bacterial growth for all three localization sequences at least to some degree. 
- The extracellular version HSTII‑Sushi S1 showed the strongest growth impairment.
- Induction of the empty pET-22b(+) plasmid also impaired growth. Therefore, a new control was required.

To address the issue of a new control and to verify our results we  switched to pET-22b(+) plasmids containing the fluorescent protein mCherry as negative control. At this point we also changed our medium from LB‑medium to Mueller-Hinton broth (MH medium), as further literature research showed that it is recommended for testing antimicrobial susceptibility [[8]](#Ref8).

Although the results for HSTII-Sushi S1 were reproducible and bacterial growth was significantly reduced compared to mCherry expression, we observed  that  OD<sub>600</sub> values started to increase again after approximately 6 hours.

{{< figure 
src="https://static.igem.wiki/teams/5057/results/plasmid/hstii-sushi-0-5iptg-1.png" 
alt="Experimental Setup" 
caption="**Figure 2 Expression of HSTII-Sushi S1 in *E.&nbsp;coli* BL21(DE3)** OD<sub>600</sub> values of bacterial cultures after peptide induction with 0.5&nbsp;mM IPTG, cultured at 30°C and 200&nbsp;rpm in MH-medium (n=2). Sushi: extracellular HSTII-Sushi S1. Controls: pET-22b(+) plasmid containing HSTII-mCherry sequence and uninduced bacterial cultures." 
width="70%">}}

To test if we could eliminate this effect, we repeated the experiment in *E.&nbsp;coli* BL21(DE3) with pRARE2 LysS plasmid. In this strain,  Sushi S1 expression inhibited growth for 24 h, but the mCherry control also showed strong growth inhibition. 
    {{< /eng-slide >}}
    {{< eng-slide stage="Learn">}}
From our expression experiments with Sushi S1 in *E.&nbsp;coli* we can draw two main conclusions: 

- **Effectiveness of AMP delivery concept** <br> Our chosen AMP Sushi S1 reduced bacterial growth at a significant level when produced within the target organism. Although the bacteria started growing again after about 6 hours, we were able to show that the concept of delivering a plasmid encoding a potent AMP to the bacteria works. 

- **Optimal peptide localization (signal peptide selection)** <br> The secreted form of Sushi S1 (HSTII-Sushi S1) showed the strongest impact on bacterial growth. This aligns with  literature data, showing that Sushi S1 binds to Lipopolysaccharides (LPS) on outer bacterial membranes. 

Based on these findings, we decided to focus on HSTII-Sushi S1 in all following expression experiments in *E.&nbsp;coli*.
    {{< /eng-slide >}} 
{{< /eng-slider-container >}}



## Binding assays and *Repebody* characterization {#h4}
  Protein-protein interactions are fundamental to understanding biological processes and engineering synthetic biological systems. In our project, we aimed to understand and characterize the binding specificity of our designed *Repebody*, to detect a protein of interest. To achieve this, we conducted a series of binding assays, each of which addressed unique experimental challenges and progressively refined the analysis of specificity, strength, and applicability. These assays demonstrate our careful design, construction and improvement of the experiments, which combines molecular design, expression optimization, biochemical characterization, and practical application to validate the functionality of *Repebodies*.

### Cycle 1: GBP binding EGFP {#h4-1}
We began our binding studies by focusing on the GFP-binding protein (GBP), a well-characterized binder with potential for targeted protein degradation applications. This cycle aimed to assess the interaction between GBP and EGFP using affinity purification and detection techniques. Initial experiments highlighted challenges with non-specific binding and detection specificity. To address these challenges, we iteratively redesign constructs and adopt more precise detection, for example switching from general protein stains to Western blots. This cycle established a fundamental understanding of sample design and detection principles crucial for subsequent binding analyses.

{{< eng-slider-container title="GBP" >}}
  {{< eng-slide stage="Design" >}}

To study the affinity of GBP to EGFP, several fusion constructs were used: EGFP-6xHis, GST-mTagBFP2-GBP, GST-mTagBFP2-mGBP, and GST-mTagBFP2 as a negative control. The binding of GBP to EGFP was tested using immobilized metal affinity chromatography (IMAC), followed by SDS-PAGE and Coomassie staining.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build" >}}
Proteins were expressed in *E. coli* BL21 (DE3), lysed by sonication, and soluble fractions were loaded onto Ni-NTA columns. EGFP-6xHis served as the bait protein, with co-application of GST-mTagBFP2-GBP and control variants to assess specific binding.

  {{< /eng-slide >}}

  {{< eng-slide stage="Test" >}}

If GBP bound to EGFP, it would remain in the Ni-NTA elution. SDS-PAGE and Coomassie staining revealed bands corresponding to expected sizes, which suggests an interaction. However, the negative controls also showed band retention (Figure 1).

{{< figure 
src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-commassie-eng-cycle.webp" 
alt="GBP coomassie staining" 
caption="Figure 1: SDS-PAGE and Coomassie staining of indicated samples following IMAC assay. Negative controls (lane 3 to 5) show signals for the GST-fusion proteins." 
width="100%">}}


  {{< /eng-slide >}}

  {{< eng-slide stage="Learn" >}}

The results indicated that both GBP and non-specific proteins adhered to the Ni-NTA resin, likely due to background interaction from GST and mTagBFP2. Coomassie staining confirmed protein presence but could not discriminate between specific and non-specific interactions. These limitations highlighted the need for more specific tagging and detection methods.

  {{< /eng-slide >}}

  {{< eng-slide stage="Design" >}}

The experiment was refined to eliminate sources of extraneous interaction. GST and mTagBFP2 were removed, leaving GBP and its mutant each tagged only with a His-tag, while EGFP was fused to an HA-tag for specific detection via Western blotting. This simplified setup aimed to reduce unspecific binding and improve detection specificity.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build" >}}
The new constructs were cloned into the pET303 vector and expressed in *E. coli* BL21 (DE3).
<ul>
<li>GBP-His (pIG25-123)</li>
<li>mGBP-His (pIG25-124)</li> 
<li>EGFP-HA (pIG25-111)</li>
</ul>
  {{< /eng-slide >}}

  {{< eng-slide stage="Test" >}}
Binding assays using Co-NTA resin columns (specifically designed for the purification of recombinant proteins fused to the 10xHis) showed that EGFP-HA signal appeared in elution fractions only when co-loaded with GBP-His, confirming binding specificity. Western blotting using anti-HA and anti-His antibodies verified the identity of all detected proteins. The mutant mGBP variant failed to bind EGFP, as expected.

{{< figure 
src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-wb-pulldown1.webp"
alt="GBP western blot"
caption="Figure 2: Western blot of elution fractions, blotted with anti-HA and anti-His antibodies, and the flow-through, blotted with anti-HA antibody."
>}}

  {{< /eng-slide >}}

  {{< eng-slide stage="Learn" >}}
Western blotting using anti-HA and anti-His antibodies provided a highly specific and reliable readout compared to Coomassie staining alone. Simplifying constructs by removing unnecessary fusion partners minimized non-specific interactions and improved data clarity. This refined setup conclusively demonstrated specific binding between GBP and EGFP while eliminating major sources of background interference.

  {{< /eng-slide >}}
{{< /eng-slider-container >}}


### Cycle 2: Gel filtration {#h4-2}
  Building on our initial findings, we used gel filtration chromatography to study the formation of interaction complexes between *Repebody* variants and mCherry. This method allows for the direct observation of molecular weight shifts that indicate binding under native-like conditions. We optimized expression and purification protocols to obtain high-purity proteins at sufficient concentrations, thereby enhancing the sensitivity and specificity. This process helped us to understand the binding behavior and demonstrated the importance of having pure protein preparation for reliable characterization experiments.
{{< eng-slider-container title="Gel filtration" >}}
  {{< eng-slide stage="Design" >}}
The first setup investigated whether unmodified-*Repebody* could bind mCherry by tagging both with His-tags, purifying them individually via Co-NTA columns, and analyzing potential complex formation through gel filtration chromatography. A molecular weight shift in the elution profile would indicate interaction.
  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
The His-tagged unmodified-*Repebody* and mCherry were cloned into the pET303 vector. Both constructs were expressed in *E. coli* BL21 (DE3) cells and soluble fractions were purified.
  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
Purified proteins were verified via Coomassie staining and quantified by absorbance at 280 nm. Separate gel filtration experiments for *Repebody* and mCherry were performed to establish their respective elution profiles prior to co-incubation. When both were combined, gel filtration revealed a partial shift in the mCherry elution peak, suggesting possible interaction between *Repebody* and mCherry despite the presence of sample impurities.

{{< figure 
src=""
alt="Gel filtration of Repebody and mCherry-TEV-10xHis"
caption="Figure 3: Gel filtration with both the *Repebody* and mCherry-TEV-10xHis. Both proteins are measured at 280 nm (blue) and 585 nm (red)"
>}}
  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
Although the observed peak shift indicated binding, Coomassie staining showed multiple contaminant bands. Additionally, the *Repebody* was underrepresented compared to mCherry, which limited the visibility of interaction. These results emphasized the need for purer samples and sufficient concentrations to saturate the binding partners in order to achieve clearer chromatographic outcomes.
  {{< /eng-slide >}}
  {{< eng-slide stage="Design" >}}
To improve resolution and reliability, high-purity protein was needed in high yield. The expression of the *Repebody* in the pET303 backbone was optimised under variable conditions to identify those producing the most soluble protein. Verification was done via semi-quantitative Western blotting. Both unmodified and ssDNA-binding *Repebody* were included to test the binding to mCherry, with EGFP and mTagBFP2 as negative controls.
  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
After establishing optimal expression conditions (confirmed by His-tag western blot), all proteins were expressed in *E. coli* BL21 (DE3), purified through Ni-NTA affinity purification, and gel filtration to isolate fractions with the expected molecular weights.
  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
Highly purified samples were mixed at a 2:1 *Repebody*-to-fluorescent protein ratio and analyzed via gel filtration. A measurable shift of the mCherry peak towards a higher molecular weight was detected when co-loaded with unmodified- or ssDNA-*Repebody*. No elution shifts occurred when co-loaded with EGFP or mTagBFP2, which validated the specificity of *Repebody* binding to mCherry (Figure 4).

{{< figure
src=""
alt=""
caption="Figure 4: Overlay of gel filtration chromatograms recorded at the emission maxima of fluorescent proteins. The black trace represents fluorescent protein alone, while the coloured trace shows the mixture of Repebody variant and fluorescent protein (2:1 molar ratio). Only the mixture with mCherry exhibits an earlier elution peak, indicating complex formation."
>}}


  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
The refined experiment clearly demonstrated interaction between the *Repebody* variants and mCherry. An improved purity, optimized expression, and precise controls ensured specificity. This cycle highlighted that gel filtration binding assays require large amounts of highly pure protein and the use of proper negative controls to distinguish true molecular interactions from background effects.
  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 3: Pulldown assays {#h4-3}
  To confirm the results of the gel filtration assay, we performed pull-down assays that allow us to study protein-protein interactions in a cellular context. We used His-tag affinity binding of *Repebodies* incubated with mCherry or EGFP, to investigate the specificity and strength of binding. We improved our method by growing each protein separately in bacteria and mixing them in known amounts. This enabled us to measure the extent to which the Repebody prefers one protein over another. This process taught us how to make our tests more precise while keeping them close to biological conditions.

{{< eng-slider-container title="Pulldowns" >}}
  {{< eng-slide stage="Design" >}}
A pull-down assay was used to confirm the protein-protein interaction of Repebody with mCherry *in vivo*. The prey protein (Repebody) was tagged with a His-tag to enable its capture on Ni-NTA resin. If interaction occurred, the bait proteins (mCherry-HA and EGFP-HA) would bind to the Repebody, allowing co-elution and detection by Western blotting.
  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
Both *Repebody* variants (unmodified and ssDNA-binding) were co-expressed with mCherry-HA or EGFP-HA using the pCDF-Duet1 vector, which allows simultaneous expression of two proteins in the same *E. coli* cell. The following constructs were used:
<ul>
  <li>pIG25-113: ssDNA-Repebody-His / mCherry-HA</li>
  <li>pIG25-114: ssDNA-Repebody-His / EGFP-HA</li>
  <li>pIG25-116: unmodified-Repebody-His / mCherry-HA</li>
  <li>pIG25-117: unmodified-Repebody-His / EGFP-HA</li>
</ul>
  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
Soluble protein fractions were loaded onto Ni-NTA resin, washed, and eluted. Western blotting of the elution fractions revealed mCherry-HA bands when both *Repebody* variants were co-expressed, confirming successful binding. These findings demonstrated that the *Repebody*-mCherry interaction is detectable in *E. coli* under cytosolic conditions and is reproducible using different methods.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/coexp-pulldown.webp"
alt="Western blot of Repebody and mCherry or EGFP coexpression pulldown"
caption="Figure 5: Western blot of the elution fractions obtained after Ni-NTA spin column pulldown. Detection of the Repebody was performed using an anti-His-tag antibody, while fluorescent proteins were detected using an anti-HA antibody."
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
The pull-down assay verified binding between Repebody and mCherry but introduced new uncertainties: the co-expression setup made it difficult to ensure that both bait proteins were available in equal concentrations. Additionally potential binding of mCherry or EGFP alone to the resin could not be ruled out. These limitations indicated the need for separate protein expression and controlled molar exposures.
  {{< /eng-slide >}}
  {{< eng-slide stage="Design" >}}
In order to address issues of quantification and specificity, the ssDNA-*Repebody* was exposed to equal molar amounts of each of the separately expressed and quantified mCherry-HA and EGFP-HA, respectively. This setup enabled comparison of binding strengths and specificity, key for evaluating the *Repebody* as an antibody alternative.
  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
The Repebody expression plasmid was combined with newly cloned bait constructs in pET303 backbone:
<ul>
  <li>pIG25-110: mCherry-HA</li>
  <li>pIG25-111: EGFP-HA</li>
</ul>
Additional His-tagged fluorescent proteins from previously established constructs (pIG25-12 and pIG25-01) were purified using Ni-NTA and gel filtration to generate high-purity standards for fluorescence calibration. Using serial dilutions, fluorescence intensity was correlated to protein concentration, enabling the determination of the concentration of mCherry-HA (2.79 mg/mL) and EGFP-HA (2.85 mg/mL) in their soluble fractions. This ensured approximately equal molar exposure during pulldown testing.
  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
Pull-down reactions with equal molar amounts of mCherry-HA and EGFP-HA showed a clear affinity preference, with strong co-elution of mCherry with the *Repebody*, in contrast to weak or partial EGFP binding. However, the weak signals in EGFP control lanes indicated minor non-specific interaction (Figure 6). 

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/qpulldown1.webp"
alt=""
caption="Figure 6: Western Blot of elution fraction (anti-HA and anti-His) and flow-through fractions (anti-HA). Elutions were loaded undiluted, flow-through samples were loaded at 1:2 dilution"
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
While the pull-down qualitatively demonstrated that the ssDNA-*Repebody* binds mCherry more strongly than EGFP, the limited quantitative precision of Western blotting and the imperfect negative control behavior made affinity estimation difficult. Future experiments would benefit from more quantitative approaches such as fluorescence polarization or bio-layer interferometry (BLI) to robustly assess binding strength and specificity. Despite these challenges, the experiment provided valuable insight into the Repebody’s selective yet imperfect binding behavior toward mCherry compared to other structurally similar fluorescent proteins. *Repebody*-mCherry interaction is reproducible using different methods.
  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 4: Far western blot {#h4-4}
  Finally, we wanted to see if *Repebodies* could replace antibodies in a standard laboratory test such as Western blot or Far-Western blot. Instead of using antibodies, we used our *Repebodies* to recognize immobilized proteins on membranes. After several rounds of optimization of transfer conditions, detection strategies, and controls, we could demonstrate that our *Repebody* can function like an antibody.

{{< eng-slider-container title="Far western blot" >}}
  {{< eng-slide stage="Design" >}}
Unlike standard Western blotting that uses antibodies, this experiment explored the use of *Repebodies* as the primary detection probes. The mCherry-HA target protein was immobilized on a membrane and incubated with the ssDNA-*Repebody*, after which it was detected using anti-His and HRP-conjugated secondary antibodies. This setup served as a proof-of-concept for applying Repebodies in this fundamental molecular biology technique.
  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
The ssDNA-*Repebody* containing a 6xHis-tag (pIG25-108) was expressed in *E. coli* BL21 (DE3), purified using Ni-NTA columns, and prepared as a blotting solution at a concentration of ~1.1 mg/ml. The Target proteins, mCherry-HA (pIG25-110) and EGFP-HA (pIG25-111) were expressed similarly in *E. coli* BL21 (DE3) and total cell lysates were prepared for SDS-PAGE and membrane immobilization.
  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
<ul>
  <li><strong>Attempt 1:</strong>mCherry-HA bands were detected, confirming binding. However, the signals were weak and there was high background noise. Anti-His controls showed no signal in the absence of the *Repebody*. Background reduction was prioritized.</li>
  <li><strong>Attempt 2:</strong>Tween was increased in the blotting and washing steps. A blotting solution control was included. Semi-native (not getting heated) and denatured proteins were tested. The anti-HA and Ponceau S staining were added as controls. Native mCherry and EGFP were detected, but the negative controls behaved unexpectedly, which undermined the validity of the results.</li>
  <li><strong>Attempt 3:</strong>The protein transfer time was shortened by half to improve the transfer efficiency of native protein. Native and denatured mCherry and native EGFP were successfully detected with stronger signals and proper control behavior.</li>
  <li><strong>Attempt 4:</strong>The transfer time was reduced by a third, diluted samples fourfold and used quantified protein concentrations from previous pull-down assays. Normalized exposure times enabled more quantitative analysis. Even the diluted native samples showed detectable signals. Native EGFP was recognized, and mCherry was detected in both native and denatured forms (Figure 7).</li>
</ul>

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb4-eng-cycle.webp"
alt=""
caption="Figure 7: Cell lysates of native (A) and denatured (B) mCherry-HA and EGFP-HA loaded on SDS-PAGE and transferred to membrane. Left Far Western blot: membrane was treated with *Repebody* blotting solution, anti-His and HRP-conjugated secondary antibodies. Control Western blot with anti-HA antibody (middle), anti-His antibody (right) and HRP-conjugated secondary antibodies. "
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
The experiments demonstrated that *Repebodies* can replace antibodies in Western blotting for certain targets. Iterative refinements, such as increasing detergent concentration, optimizing transfer times, and implementing rigorous controls, significantly reduced background noise and improved the reliability of detection. The assay confirmed the binding of the ssDNA-*Repebody* to both native and denatured mCherry, and native EGFP. This validates the potential application of *Repebodies* and highlights the importance of optimization and control design. This process is a proof-of-concept for integrating *Repebodies* into standard protein detection workflows.
  {{< /eng-slide >}}
{{< /eng-slider-container >}}

## Retrons {#h5}
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
  Let them all be individuals. We'll put some happy little leaves here and there. These things happen automatically.
  All you have to do is just let them happen. Everyone wants to enjoy the good parts - but you have to build the framework first. 
### Cycle 1: Mutation reporter {#h5-1}
{{< eng-slider-container title="Reporter" >}}

{{< eng-slide stage="Design" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
{{< /eng-slide >}}


{{< /eng-slider-container >}}

### Cycle 2: pCDFDuetIso expression characterization {#h5-2}
{{< eng-slider-container title="pCDFDuetIso" >}}

{{< eng-slide stage="Design" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
{{< /eng-slide >}}


{{< /eng-slider-container >}}

## Selection {#h6}
  I started painting as a hobby when I was little. I didn't know I had any talent. I believe talent is just a pursued interest. 
  Anybody can do what I do. Just go back and put one little more happy tree in there. Everybody's different. Trees are different. 
### Cycle 1: BACTH {#6-1}
{{< eng-slider-container title="BACTH" >}}

{{< eng-slide stage="Design" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
{{< /eng-slide >}}


{{< /eng-slider-container >}}

## References {#re}
<div class="f5"> 
<p id="Ref1"> [1] Li P, Sun M, Wohland T, Yang D, Ho B, Ding JL. Molecular Mechanisms that Govern the Specificity of Sushi Peptides for Gram-Negative Bacterial Membrane Lipids. Biochemistry. 2006 Sep 1;45(35):10554–62. </p>
</div>