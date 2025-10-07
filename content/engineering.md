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
  The goal of our project is to develop a modular and scalable toolkit utilizing *Repebodies* in *E. coli* as an alternative to antibodies, thereby improving accessibility and expanding therapeutic applications. Antibodies are indispensable tools in immunity, diagnostics, and research. However, significant limitations remain in high production costs, lengthy development timelines, and challenges in large-scale manufacturing. These restrict broader accessibility and commercial viability, especially for smaller research groups. Moreover, issues of efficacy and adverse effects remain significant barriers to therapeutic application <a class=”ref” href="#ref1">[1]</a><a class=”ref” href="#ref2">[2]</a>.

  To address these challenges, we propose *Repebodies* as an alternative scaffold. Using the retron system, we generate mutations within the leucine rich repeat domains to enhance specificity and sensitivity while maintaining modularity. 
  To systematically optimize this platform, we structure our work into three engineering cycles: 
<ul>
<li>Repebody design and Retron mutagenesis</li>
<li>Binding assay</li>
<li>Selection</li>
</ul>

Each cycle followed the design–build–test–learn framework, allowing us to iterate, troubleshoot, and integrate insights from one stage into the next. As we moved through several cycles, we continuously improved our constructs and methods, building a foundation for Repebodies to serve as a practical alternative to monoclonal antibodies.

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

  To investigate the interaction between GBP and EGFP, we designed an experiment using immobilized metal affinity chromatography (IMAC) to capture binding events. Our initial experimental design involved the following constructs (kindly provided by the Kraft Lab at the University Freiburg):
  <ul>
  <li>pIG25-17: EGFP-6xHis</li>
  <li>pIG25-19: GST-mTagBFP2-GBP</li>
  <li>pIG25-20: GST-mTagBFP2-mGBP - a mutated version of GBP</li>
  <li>pIG25-24: GST-mTagBFP2</li>
  </ul>
  
  After expressing the protein in *E. coli* and preparing the cell lysates, we combined them and performed IMAC to test whether GBP could pull down EGFP through His-tag affinity. The resulting protein mixtures were analyzed by SDS-PAGE and Coomassie staining to observe if GBP specifically binds to EGFP and to distinguish true interaction from background signals.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build" >}}
  Proteins were expressed in *E.coli* BL21 (DE3) cells. After growing and harvesting the cells, we lysed them by sonication to release the proteins. We collected the soluble fraction by centrifugation and loaded them onto Ni-NTA affinity columns, which selectively pull down His-tagged proteins. By combining EGFP-6xHis with the GBP fusion proteins and controls during the binding step, we set up the system to directly test if GBP would co-purify with EGFP through specific binding interactions. The negative controls were used to verify whether a mutated version of GBP could still bind EGFP and if EGFP could bind GST or mTagBFP2.

  {{< /eng-slide >}}

  {{< eng-slide stage="Test" >}}

  If GBP bound to EGFP, it would remain in the Ni-NTA elution. SDS-PAGE and Coomassie staining revealed bands corresponding to the expected sizes of 30 kDa for EGFP and approximately 64 kDa for GST-mTagBFP2-(m)GBP fusion proteins, which suggests an interaction. However, the negative controls also showed band retention (Figure 1).

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-commassie-eng-cycle.webp" 
  alt="GBP coomassie staining" 
  caption="Figure 1: SDS-PAGE and Coomassie staining of indicated samples following IMAC assay. Negative controls (lane 3 to 5) show signals for the GST-fusion proteins." 
  >}}


  {{< /eng-slide >}}

  {{< eng-slide stage="Learn" >}}

  Coomassie staining after SDS-PAGE revealed bands indicating interaction between GBP and EGFP. However, the negative controls revealed background interaction of the non-His tagged GST-mTagBFP2 construct, indicating unspecific binding to the Ni-NTA resin.

  Although Coomassie staining confirmed the presence of the proteins, it could not discriminate between specific and non-specific interactions. These limitations highlighted the need for more specific tagging and detection methods.


  {{< /eng-slide >}}

  {{< eng-slide stage="Design" >}}

  Building on the last cycle, the next iteration of the experiment was refined to eliminate sources of extraneous interaction. GST and mTagBFP2 were removed, leaving GBP and its mutant each tagged only with a His-tag, while EGFP was fused to an HA-tag for specific detection via Western blotting. This simplified setup aimed to reduce unspecific binding and improve detection specificity.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build" >}}

  GBP and mGBP were cloned into the pET303 vector, both being labeled only with a His-tag (pIG25-123 and pIG25-124). EGFP was also cloned into this vector with a HA-tag for detection via western blotting (pIG25-111). These plasmids were then expressed again in *E.coli* BL21 (DE3) cells, after which the soluble fraction was collected via sonication and centrifugation. 

  {{< /eng-slide >}}

  {{< eng-slide stage="Test" >}}
  The soluble fractions were used as input for Co-NTA columns. The Western blot revealed that  EGFP-HA signal only appeared in the elution fraction when it was co-loaded with GBP-His, which confirmed the binding specificity. The negative controls confirmed that mGBP does not bind EGFP, and EGFP alone is washed away, indicating that it does not interact with the column. (Figure 2)

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-wb-pulldown1.webp"
  alt="GBP western blot"
  caption="Figure 2: Western blot of elution fractions, blotted with anti-HA and anti-His antibodies, and flowthrough, blotted with anti-HA antibodies. One thing to note is the running speed of EGFP-HA, appearing at its expected weight in the flowthrough, but slightly higher when looking at the elution fraction. Bands appear for EGFP-HA in the elution fraction and flow-through, GBP-His and mGBP-His are successfully detected in the elution fraction as well, indicating interaction between the His-tag and the Co-NTA resin."
  >}}

  {{< /eng-slide >}}

  {{< eng-slide stage="Learn" >}}
  To detect the presence of a specific protein in a sample, transcriptionally adding a detectable affinity tag like HA and blotting against it serves as a more specific readout than Coomassie staining. While Coomassie can confirm the presence and approximate size of proteins separated by SDS-PAGE, it does not reveal their identity.

  Additionally, keeping an experimental design simple, in this case removing unnecessary fusion proteins such as GST or mTagBFP2, can help reduce unexpected issues, such as non-specific interaction with affinity resin.

  This refined setup conclusively demonstrated specific binding between GBP and EGFP while eliminating major sources of background interference. 

  {{< /eng-slide >}}
{{< /eng-slider-container >}}


### Cycle 2: Gel filtration {#h4-2}
  Building on our initial findings, we used gel filtration chromatography to study the formation of interaction complexes between *Repebody* variants and mCherry. This method allows for the direct observation of molecular weight shifts that indicate binding under native-like conditions. We optimized expression and purification protocols to obtain high-purity proteins at sufficient concentrations, thereby enhancing the sensitivity and specificity. This process helped us to understand the binding behavior and demonstrated the importance of having pure protein preparation for reliable characterization experiments.

{{< eng-slider-container title="Gel filtration" >}}
  {{< eng-slide stage="Design" >}}
  The initial experimental design to test binding included attaching a His-tag to the unmodified-*Repebody* in tandem to using His-tagged mCherry, purifying them both with Co-NTA columns, and then natively separating them by their hydrodynamic size using a gel filtration column. If they interact, the formation of a dimer would be measurable via the shift in the molecular weight. 

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  The unmodified *Repebody* was cloned into the pET303 backbone which conveniently includes a His-tag behind its multiple cloning site, allowing for easy expression of His-tagged proteins. The plasmid used for expression of His-tagged mCherry was supplied to us by the Signaling Factory and Robotics (Uni Freiburg, CIBSS BIOSS). Both of them were expressed in *E.coli* BL21 (DE3) cells, with the *Repebody* being expressed at the following conditions: 30°C / 3 h and 16°C / 24 h. IPTG concentrations for induction were either 0.25 or 0.5 mM, resulting in a total of 4 expression conditions.

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  After collecting the soluble fractions of the expressed proteins via sonication and centrifugation, they were purified using Co-NTA columns. Purified proteins were verified via Coomassie staining (Figure 1) and protein concentration was quantified by absorbance at 280 nm.

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 1:** Coomassie staining of purified mCherry-TEV-10xHis and Repebody expressed at the following conditions: 30°C / 3 h and 16°C / 24 h. IPTG concentrations for induction were either 0.25 or 0.5 mM, resulting in a total of 4 expression conditions. The concentrations of all fractions were measured with a NanoDrop, the *Repebody* with the highest concentration was used for the gel filtrations."
  >}}

  First, the *Repebody* and mCherry were run separately to observe their individual behavior in the column (Figures 1 and 2). Subsequently, they were run through the column together in order to detect a shift in the molecular weight resulting from heterodimer formation (Figure 3).

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 2:** Graph of a gel filtration with the purified *Repebody* sample with the highest concentration (0.230 mg/ml). The peak at around 17 mL is assumed to correspond to the molecular weight of the *Repebody*, with the larger peak behind it (~21 mL) being assumed to be the imidazole that was used for elution."
  >}}

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 3:** Graph of a gel filtration with purified mCherry-TEV-10xHis. The peak at around 17 ml is assumed to correspond to the molecular weight of mCherry. This graph includes two readouts, one measuring the absorbance at 280 nm (black) which is characteristic of proteins in general, and the other measuring the absorbance at the excitation maximum of mCherry (red). The peaks overlap, indicating the same protein is being detected by both measuring channels."
  >}}

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 4:** Gel filtration with both the *Repebody* and mCherry-TEV-10xHis. Both proteins are measured at 280 nm (black) and 585 nm (red)."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  Although the observed peak shift indicated binding, Coomassie staining showed multiple contaminant bands. Additionally, the *Repebody* was underrepresented compared to mCherry, which limited the visibility of interaction. These results emphasized the need for purer samples and sufficient concentrations to saturate the binding partners in order to achieve clearer chromatographic outcomes.

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 4:** Gel filtration with both the *Repebody* and mCherry-TEV-10xHis. Both proteins are measured at 280 nm (black) and 585 nm (red)."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Design" >}}
  To improve the result quality, the next experiment was designed to saturate mCherry with the *Repebody*. Additionally, we wanted to have large volumes of highly pure samples to obtain clearer images of the shift in molecular weight.

  This required extensive purification of large amounts of proteins. To achieve this, the expression of the *Repebody* in the pET303 backbone was optimized under variable conditions to identify those producing the most soluble protein. Verification was done via semi-quantitative western blotting. The intention was to create large volumes of *repebody* to combine with fluorescent proteins mCherry, EGFP, mTagBFP2 in a 2:1 ratio to fully saturate them.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  The expression test revealed which conditions were optimal to use for expression of the ssDNA-*Repebody* (Figure 5), which were then employed for expression of both *Repebody* variants and mCherry, and also EGFP and mTagBFP2 as negative controls. All these proteins were His-tagged, allowing for both detection via western blot and also purification.

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 5:** Western blot of soluble fraction of pET303_ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells. Anti-RNA-polymerase was used as loading control (top), and the detection of the *Repebody* was performed with an anti-His antibody."
  >}}

  After expression and collecting of the soluble fractions, they were purified with affinity columns and filtered via gel filtration to collect the fractions with the correct molecular weight (Figure 6).

  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 6:** Coomassie staining of samples purified via immobilized metal affinity chromatography (IMAC) and gel filtration. Low level of background signal indicates high purity, weak lower bands could be due to degradation."
  >}}


  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  With large volumes of highly pure samples, the *Repebody* variants could be analyzed for their binding behavior and specificity by co-loading them in a 2:1 ratio with the fluorescent proteins mCherry, EGFP and mTagBFP2, respectively. 

  The entire mCherry peak shifted toward a higher molecular weight when combined with each of the Repebody variants, whereas neither EGFP nor mTagBFP2 exhibited the same behavior (Figure 7).


  {{< figure
  src=""
  alt="Missing"
  caption="**Figure 7:** Overlay of gel filtration chromatograms recorded at the emission maxima of fluorescent proteins. The black trace represents fluorescent protein alone, while the coloured trace shows the mixture of Repebody variant and fluorescent protein (2:1 molar ratio). Only the mixture with mCherry exhibits an earlier elution peak, indicating complex formation. "
  >}}


  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  With optimized conditions based on the findings from the first iteration, the assay successfully demonstrated the interaction between mCherry and the *Repebody* variants.

  In general, when choosing gel filtration as a binding assay, it is beneficial to have large volumes of pure proteins. In order to achieve this,it is helpful to first evaluate which expression conditions yield the highest of the desired protein, as this will make the results more conclusive.

  Using proper negative controls, in this case EGFP and mTagBFP2 also improves the validity of the results and allows for a better estimation of how specific the interaction between our two binding partners is.


  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 3: Pulldown assays {#h4-3}
  To confirm the results of the gel filtration assay, we performed pull-down assays that allow us to study protein-protein interactions in a cellular context. We used His-tag affinity binding of *Repebodies* incubated with mCherry or EGFP, to investigate the specificity and strength of binding. We improved our method by growing each protein separately in bacteria and mixing them in known amounts. This enabled us to measure the extent to which the *Repebody* prefers one protein over another. This process taught us how to make our tests more precise while keeping them close to biological conditions.

{{< eng-slider-container title="Pulldowns" >}}
  {{< eng-slide stage="Design" >}}
  To confirm the binding of the *Repebody* to mCherry, we employed the use of a different binding assay, a pulldown. This assay allows for the analysis of binding affinity between prey and bait proteins by immobilizing one protein on Ni-NTA resin and capturing the interacting partner from the sample. In our case, the prey is the *Repebody*, which has a His-tag fused to it, thereby allowing Ni-NTA resin to selectively pull on the *Repebody*. When added,the bait protein, such as mCherry, binds to the *Repebody* while other proteins are washed away. When detaching the prey protein by outcompeting the affinity of the His-tag to the resin with imidazole, the bait protein is eluted with the prey protein in the corresponding fraction. Detecting the bait protein via methods such as western blot proves the interaction of bait and prey. In our set-up, we used HA-tagged mCherry and EGFP allowing detection via anti-HA blotting and analysis of *Repebody* specificity by testing whether it can bind EGFP, which is very structurally similar to mCherry.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  To express the binding partners recombinantly in *E. coli* BL21 (DE3), we used the pCDF-Duet1 backbone to express both the unmodified-*Repebody* and the ssDNA-*Repebody* with either mCherry-HA or EGFP-HA. This backbone contains two multiple cloning sites, enabling co-expression of two proteins in the same cell, thus allowing for investigation of binding under cytosolic conditions.

  The following plasmids were used:
<ul>
  <li>pIG25-113: pCDF-Duet1_ssDNA-<i>Repebody</i>-His / mCherry-HA</li>
  <li>pIG25-114: pCDF-Duet1_ssDNA-<i>Repebody</i>-His / EGFP-HA</li>
  <li>pIG25-116: pCDF-Duet1_unmodified-<i>Repebody</i>-His / mCherry-HA</li>
  <li>pIG25-117: pCDF-Duet1_unmodified-<i>Repebody</i>-His / EGFP-HA</li>
</ul>

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  After loading the soluble fractions onto the Ni-NTA resin, washing away unspecific binding and collecting the bait and prey proteins, the samples were analyzed by Western blotting. This revealed mCherry-HA bands when expressed with each Repebody variant (Figures 1 and 2), indicating the interaction to not only be specific to mCherry, but also detectable via a pulldown assay.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/coexp-pulldown.webp"
  alt="Western blot of Repebody and mCherry or EGFP coexpression pulldown"
  caption="Figure 1: Western blot of elution fraction after a pulldown using a Ni-NTA spin column. The input cell lysates were diluted 1/10 before loading them onto the column, and the elution fractions were analyzed directly via SDS-PAGE and western blot."
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  The pull-down assay verified binding between *Repebody* and mCherry but introduced new uncertainties: the co-expression setup made it difficult to ensure that both bait proteins were available in equal concentrations. This is a problem, as mCherry and EGFP have to be loaded with the *Repebody* in the same amounts to compare affinities. Additionally, potential binding of mCherry or EGFP alone to the resin could not be ruled out as they are always co-loaded with the *Repebody*. These limitations indicated the need for separate protein expression to check unspecific background binding and achieve controlled molar exposures.

  {{< /eng-slide >}}
  {{< eng-slide stage="Design" >}}
  While the general principle for the pulldown remains the same, the next pulldown only focused on the ssDNA-*Repebody* as our best basic part, and did not rely on co-expressed samples anymore. Separate expression of bait proteins enabled measuring of their concentration via fluorescence, which in turn allowed the pulldown to expose the prey protein to known numbers of molecules, therefore giving us better information about how strongly the ssDNA-Repebody interacts with mCherry compared to EGFP.

  This setup enabled comparison of binding strengths and specificity, key for evaluating the *Repebody* as an antibody alternative.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  With the plasmid for expression of the ssDNA-Repebody already made, we cloned two new coding sequences into the pET303 vector:
<ul>
  <li>pIG25-110: pET303_mCherry-HA</li>
  <li>pIG25-111: pET303_EGFP-HA</li>
</ul>

  Additional His-tagged fluorescent proteins from previously established constructs (pIG25-12 and pIG25-01) were purified using Ni-NTA and gel filtration to generate high-purity standards for fluorescence calibration. Using serial dilutions, fluorescence intensity was correlated to protein concentration, enabling the determination of the concentration of mCherry-HA (2.79 mg/mL) and EGFP-HA (2.85 mg/mL) in their soluble fractions. This ensured approximately equal molar exposure during pulldown testing.

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  We performed a pulldown exposing the ssDNA-*Repebody* to equal amounts of moles for mCherry and EGFP, analyzing how much EGFP was detected after washing. Western blot of pulldown elution fractions revealed that the affinity towards mCherry was much higher than to EGFP. This is evident from the anti-HA staining of the elution fractions in lane 6 containing *Repebody* and EGFP compared to lane 8 with the same amount of EGFP alone. The stronger band in lane 6 indicates some interaction between the Repebody and EGFP. However, this interpretation would be more convincing if the negative control (lane 8) showed  no EGFP-HA signal, suggesting any signal coming from the lanes with combined EGFP and Repebody results from binding. To account for the background signal in the control, one would need to subtract the band intensity of lane 8 from lane 6 to determine the extent of interaction. This approach is far more error-prone, especially when the difference in band intensity is marginal.


  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/qpulldown1.webp"
  alt=""
  caption="Figure 5: Western Blot of elution fraction (anti-HA and anti-His) and flow-through fractions (anti-HA), Elutions were loaded undiluted, flow-through samples were loaded at ½ dilution."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  While the pull-down demonstrated qualitatively that the ssDNA-*Repebody* binds mCherry more strongly than EGFP, the limited quantitative precision of Western blotting and the imperfect negative control behavior made affinity estimation difficult. In order to properly assess whether and to what extent the ssDNA-*Repebody* interacts with EGFP, the interaction must be analyzed using truly quantitative methods, such as fluorescence polarization or biolayer interferometry (BLI). These methods can accurately measure binding strength and specificity.

  Despite these constraints, our results provided valuable insight into the selective, but not entirely exclusive, binding of the*Repebod* to mCherry compared to similar fluorescent proteins. Encouragingly, we also found that the*Repebody`*-mCherry interaction is consistently detectable across multiple independent assay types.

  To complement the biochemical binding data and advance toward practical applications, we performed a [Far Western Blot](/freiburg/engineering/#4-4) to evaluate the ability of the Repebody to specifically recognize mCherry immobilized on membranes.

  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 4: Far western blot {#h4-4}
  Finally, we wanted to see if *Repebodies* could replace antibodies in a standard laboratory test such as Western blot or Far-Western blot. Instead of using antibodies, we used our *Repebodies* to recognize immobilized proteins on membranes. After several rounds of optimization of transfer conditions, detection strategies, and controls, we could demonstrate that our *Repebody* can function like an antibody.

{{< eng-slider-container title="Far western blot" >}}
  {{< eng-slide stage="Design" >}}
  Unlike standard Western blotting that uses antibodies, this experiment explored the use of *Repebodies* as the primary detection probes. The mCherry-HA target protein was immobilized on a membrane and incubated with the ssDNA-*Repebody*, after which it was detected using anti-His and HRP-conjugated secondary antibodies. This setup served as a proof-of-concept for applying Repebodies in this fundamental molecular biology technique.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  The ssDNA-*Repebody* containing a 6xHis-tag (pIG25-108) was expressed in *E. coli* BL21 (DE3), purified using Ni-NTA columns (Figure 1), and prepared as a blotting solution at a concentration of ~1.1 mg/mL. The target proteins, mCherry-HA (pIG25-110) and EGFP-HA (pIG25-111) were expressed similarly in *E. coli* BL21 (DE3) and total cell lysates were prepared for SDS-PAGE and membrane immobilization.

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
<ul>
  <li><strong>Attempt 1:</strong>mCherry-HA bands were detected, confirming binding. However, the signals were weak and there was high background noise. Anti-His controls showed no signal in the absence of the *Repebody*. Background reduction was prioritized.</li>
  <li><strong>Attempt 2:</strong>Tween was increased in the blotting and washing steps. A blotting solution control was included. Semi-native (not getting heated) and denatured proteins were tested. The anti-HA and Ponceau S staining were added as controls. Native mCherry and EGFP were detected, but the negative controls behaved unexpectedly, which undermined the validity of the results.</li>
  <li><strong>Attempt 3:</strong>The protein transfer time was shortened by half to improve the transfer efficiency of native protein. Native and denatured mCherry and native EGFP were successfully detected with stronger signals and proper control behavior.</li>
  <li><strong>Attempt 4:</strong>The transfer time was reduced by a third, diluted samples fourfold and used quantified protein concentrations from previous pull-down assays. Normalized exposure times enabled more quantitative analysis. Even the diluted native samples showed detectable signals. Native EGFP was recognized, and mCherry was detected in both native and denatured forms (Figure 2).</li>
</ul>

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb4-eng-cycle.webp"
alt=""
caption="**Figure 2:** Cell lysates of native (A) and denatured (B) mCherry-HA and EGFP-HA loaded on SDS-PAGE and transferred to membrane. Left Far Western blot: membrane was treated with *Repebody* blotting solution, anti-His and HRP-conjugated secondary antibodies. Control Western blot with anti-HA antibody (middle), anti-His antibody (right) and HRP-conjugated secondary antibodies."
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
[1] <a class=”ref” name="ref1"></a> McDonnell, S., Floyd Principe, R., Soares Zamprognio, M., & Whelan, J. (2023). Challenges and Emerging Technologies in Biomanufacturing of Monoclonal Antibodies (mAbs). IntechOpen. https://doi.org/10.5772/intechopen.108565

[2] <a class=”ref” name="ref2"></a> Justin K.H. Liu, The history of monoclonal antibody development – Progress, remaining challenges and future innovations,Annals of Medicine and Surgery,Volume 3, Issue 4,2014, Pages 113-116,ISSN 2049-0801, https://doi.org/10.1016/j.amsu.2014.09.00