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
    text: "Introduction"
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
        text: "Mutation Reporter"
      - id: "h5-2"
        text: "Sample Preperation"
      - id: "h5-3"
        text: "qPCR Normalization"
      - id: "h5-4"
        text: "Measurement"
      - id: "h5-5"
        text: "Plasmid Design"
  - id: "h6"
    text: "Selection"
    subpoints:
      - id: "h6-1"
        text: "BACTH"
  - id: "re"
    text: "References"
---

## Introduction {#h1}
  The goal of our project is to develop a modular and scalable toolkit utilizing *Repebodies* in *E. coli* as an alternative to antibodies, thereby improving accessibility and expanding therapeutic applications. Antibodies are indispensable tools in immunity, diagnostics, and research. However, significant limitations remain in high production costs, lengthy development timelines, and challenges in large-scale manufacturing. These restrict broader accessibility and commercial viability, especially for smaller research groups. <a class="ref" href="#ref1">[1, </a><a class="ref" href="#ref2">2]</a>.

  To address these challenges, we propose *Repebodies* as an alternative scaffold. Using the retron system, we generate mutations within the leucine rich repeat domains to enhance specificity and sensitivity while maintaining modularity. 
  To systematically optimize this platform, we structure our work into three engineering cycles: 

<ul>
<li>Binding assays and <i>Repebody</i> characterization</li>
<li>Retrons</li>
<li>Selection</li>
</ul>

Each cycle followed the design–build–test–learn framework, allowing us to iterate, troubleshoot, and integrate insights from one stage into the next. As we moved through several cycles, we continuously improved our constructs and methods, building a foundation for *Repebodies* to serve as a practical alternative to monoclonal antibodies.

##  Project cycle {#h2}
{{< eng-slider-container title="Concave">}}
    {{< eng-slide stage="Design">}}
  At the core of Concave is the idea to create a simple and accessible toolbox that allows scientists to design a protein binder matching their specific needs.
To make this development process cheap and time effective, we wanted to establish a system that autonomously creates a vast library of various protein binders and screens that library for the binder with the best affinity to a protein of interest. [*Repebodies*](/freiburg/description/#h2), whose binding affinity is conveyed by leucine-rich repeat modules <a class="ref" href="#ref3">[3,</a><a class="ref" href="#ref4">4]</a>, are the optimal choice. They are designed to be easily expressed in bacteria, which makes their production less expensive and they are compatible with our chosen diversification method. We wanted to employ a mutation system based on [retrons](/freiburg/description/#h4) to continuously mutate the *Repebodies* *in vivo* until the [selection system](/freiburg/description/#h3) recognizes the ideal one. 
As a first step we decided to test the binding specificity of a mCherry-binding-*Repebody* <a class="ref" href="#ref5">[5]</a>. To confirm this interaction, we performed pulldowns, gel filtrations and a Far-Western blot.

    {{< /eng-slide >}}    
    {{< eng-slide stage="Build">}}
We created two versions of the mCherry-binding-*Repebody*:
The unmodified-mCherry-binding-*Repebody* ([BBa_25X0LA8K](https://registry.igem.org/parts/bba-25x0la8k)), with an *E.coli* codon-optimized version of the original sequence.
The ssDNA-optimized-mCherry-binding-*Repebody* ([BBa_25IQCJ3B](https://registry.igem.org/parts/bba-25iqcj3b)), which was specifically built to function with the retron mutation system. 
We decided to use EGFP as a negative control for all our experiments, because it has a very similar size and structure to mCherry, and no interactions between EGFP and the mCherry-binding-*Repebody* have been reported <a class="ref" href="#ref5">[5]</a>. The *Repebodies* were tagged with a 6xHis-tag and mCherry and EGFP with an HA-tag, to facilitate experiments such as pulldowns and Western blot. 

    {{< /eng-slide >}}
    {{< eng-slide stage="Test">}}
 Using [various experimental setups](/freiburg/engineering/#h4), such as pulldowns, gel filtration and Far-Western blotting, we were able to show that both *Repebodies* have an affinity for mCherry, whereas EGFP gets recognized only within the framework of the Far-Western blot. We also worked on testing the [retron mutation system](/freiburg/engineering/#h5), the [selection system](/freiburg/engineering/#h6) and the implementation of *Repebodies* into [targeted protein degradation](/freiburg/results/#h5).

    {{< /eng-slide >}}
    {{< eng-slide stage="Learn">}}
During our project we managed to proof that our *Repebodies* bind specifically to mCherry and not to EGFP. We took the first steps of implementing the retron mutation system into the Concave toolbox. The BACTH system was successfully tested with the *Repebody*-mCherry combinations and we have moved towards creating the first *Repebody*-targeting-chimera for targeted protein degradation. Have a look at our [results](/freiburg/results) page for more detailed information.
We made significant progress towards a functional Concave toolbox and a viable, cheap, easily accessible and ethical antibody alternative. We think that Concave is the future of research. 

    {{< /eng-slide >}} 
{{< /eng-slider-container >}}



## Binding assays and *Repebody* characterization {#h4}
  Protein-protein interactions are fundamental to understanding biological processes and engineering synthetic biological systems. In our project, we aimed to understand and characterize the binding specificity of our designed *Repebody*, to detect a protein of interest. To achieve this, we conducted a series of binding assays, each of which addressed unique experimental challenges and progressively refined the analysis of specificity, strength, and applicability. These assays demonstrate our careful design, construction and improvement of the experiments, which combines molecular design, expression optimization, biochemical characterization, and practical application to validate the functionality of *Repebodies*.

### Cycle 1: GBP binding EGFP {#h4-1}
We began our binding studies by focusing on the GFP-binding protein (GBP), a well-characterized binder with potential for targeted protein degradation applications. This cycle aimed to assess the interaction between GBP and EGFP using affinity purification and detection techniques. Initial experiments highlighted challenges with non-specific binding and detection specificity. To address these challenges, we iteratively redesign constructs and adopt more precise detection, for example switching from general protein stains to Western blots. This cycle established a fundamental understanding of sample design and detection principles crucial for subsequent binding analyses.

{{< eng-slider-container title="GBP" >}}
  {{< eng-slide stage="Design" >}}

  To investigate the interaction between GBP and EGFP, we designed an experiment using immobilized metal affinity chromatography (IMAC) to capture binding events. Our initial experimental design involved the following [constructs](/freiburg/protocols/#h2-2) (kindly provided by the Kraft Lab at the University Freiburg):
  <ul>
  <li>pIG25-17: EGFP-6xHis</li>
  <li>pIG25-19: GST-mTagBFP2-GBP</li>
  <li>pIG25-20: GST-mTagBFP2-mGBP - a mutated version of GBP</li>
  <li>pIG25-24: GST-mTagBFP2</li>
  </ul>
  
  After expressing the protein in *E. coli* and preparing the cell lysates, we combined them and performed IMAC to test whether GBP could pull down EGFP through His-tag affinity. The resulting protein mixtures were analyzed by SDS-PAGE and Coomassie staining to observe if GBP specifically binds to EGFP and to distinguish true interaction from background signals.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build" >}}
  Proteins were expressed in *E. coli* BL21 (DE3) cells. After growing and harvesting the cells, we lysed them by sonication to release the proteins. We collected the soluble fraction by centrifugation and loaded them onto Ni-NTA affinity columns, which selectively pull down His-tagged proteins. By combining EGFP-6xHis with the GBP fusion proteins and controls during the binding step, we set up the system to directly test if GBP would co-purify with EGFP through specific binding interactions. The negative controls were used to verify whether a mutated version of GBP could still bind EGFP and if EGFP could bind GST or mTagBFP2.

  {{< /eng-slide >}}

  {{< eng-slide stage="Test" >}}

  If GBP bound to EGFP, it would remain in the Ni-NTA elution. SDS-PAGE and Coomassie staining revealed bands corresponding to the expected sizes of 30 kDa for EGFP and approximately 64 kDa for GST-mTagBFP2-(m)GBP fusion proteins, which suggests an interaction. However, the negative controls also showed band retention (Figure 1).

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-commassie-eng-cycle.webp" 
  alt="GBP coomassie staining" 
  caption="**Figure 1:** SDS-PAGE and Coomassie staining of indicated samples following IMAC assay. Negative controls (lane 3 to 5) show signals for the GST-fusion proteins." 
  >}}


  {{< /eng-slide >}}

  {{< eng-slide stage="Learn" >}}

  Coomassie staining after SDS-PAGE revealed bands indicating interaction between GBP and EGFP. However, the negative controls revealed background interaction of the non-His tagged GST-mTagBFP2 construct, indicating unspecific binding to the Ni-NTA resin.

  Although Coomassie staining confirmed the presence of the proteins, it could not discriminate between specific and non-specific interactions. These limitations highlighted the need for more specific tagging and detection methods.


  {{< /eng-slide >}}

  {{< eng-slide stage="Design 2" >}}

  Building on the last cycle, the next iteration of the experiment was refined to eliminate sources of extraneous interaction. GST and mTagBFP2 were removed, leaving GBP and its mutant each tagged only with a His-tag, while EGFP was fused to an HA-tag for specific detection via Western blotting. This simplified setup aimed to reduce unspecific binding and improve detection specificity.

  {{< /eng-slide >}}

  {{< eng-slide stage="Build 2" >}}

  GBP and mGBP were cloned into the pET303 vector, both being labeled only with a His-tag [(pIG25-123 and pIG25-124)](/freiburg/protocols/#h2-2). EGFP was also cloned into this vector with a HA-tag for detection via western blotting [(pIG25-111)](/freiburg/protocols/#h2-2). These plasmids were then expressed again in *E. coli* BL21 (DE3) cells, after which the soluble fraction was collected via sonication and centrifugation. 

  {{< /eng-slide >}}

  {{< eng-slide stage="Test 2" >}}
  The soluble fractions were used as input for Co-NTA columns. The Western blot revealed that  EGFP-HA signal only appeared in the elution fraction when it was co-loaded with GBP-His, which confirmed the binding specificity. The negative controls confirmed that mGBP does not bind EGFP, and EGFP alone is washed away, indicating that it does not interact with the column. (Figure 2)

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/sds-page/gbp-wb-pulldown1.webp"
  alt="GBP western blot"
  caption="**Figure 2:** Western blot of elution fractions, blotted with anti-HA and anti-His antibodies, and flowthrough, blotted with anti-HA antibodies. One thing to note is the running speed of EGFP-HA, appearing at its expected weight in the flowthrough, but slightly higher when looking at the elution fraction. Bands appear for EGFP-HA in the elution fraction and flow-through, GBP-His and mGBP-His are successfully detected in the elution fraction as well, indicating interaction between the His-tag and the Co-NTA resin."
  >}}

  {{< /eng-slide >}}

  {{< eng-slide stage="Learn 2" >}}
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
  The unmodified *Repebody* was cloned into the pET303 backbone which conveniently includes a His-tag behind its multiple cloning site, allowing for easy expression of His-tagged proteins. The plasmid used for expression of His-tagged mCherry was supplied to us by the Signaling Factory and Robotics (Uni Freiburg, CIBSS BIOSS). Both of them were expressed in *E. coli* BL21 (DE3) cells, with the *Repebody* being expressed at the following conditions: 30°C / 3 h and 16°C / 24 h. IPTG concentrations for induction were either 0.25 or 0.5 mM, resulting in a total of 4 expression conditions.

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  After collecting the soluble fractions of the expressed proteins via sonication and centrifugation, they were purified using Co-NTA columns. Purified proteins were verified via Coomassie staining (Figure 3) and protein concentration was quantified by absorbance at 280 nm.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/purification-1st-gel-filtration-engcycle.webp"
  alt="Coomassie staining of purified mCherry-TEV-10xHis and *Repebody*."
  caption="**Figure 3:** Coomassie staining of purified mCherry-TEV-10xHis and *Repebody* expressed at the following conditions: 30°C / 3 h and 16°C / 24 h. IPTG concentrations for induction were either 0.25 or 0.5 mM, resulting in a total of 4 expression conditions. The concentrations of all fractions were measured with a NanoDrop, the *Repebody* with the highest concentration was used for the gel filtrations."
  >}}

  First, the *Repebody* and mCherry were run separately to observe their individual behavior in the column (Figures 3 and 4). Subsequently, they were run through the column together in order to detect a shift in the molecular weight resulting from heterodimer formation (Figure 5).

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/early-urb.webp"
  alt="Graph of a gel filtration with the purified *Repebody*."
  caption="**Figure 3:** Graph of a gel filtration with the purified *Repebody* sample with the highest concentration (0.230 mg/ml). The peak at around 17 mL is assumed to correspond to the molecular weight of the *Repebody*, with the larger peak behind it (~21 mL) being assumed to be the imidazole that was used for elution."
  >}}

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/alone/early-mcherry.webp"
  alt="Graph of a gel filtration with purified mCherry-TEV-10xHis."
  caption="**Figure 4:** Graph of a gel filtration with purified mCherry-TEV-10xHis. The peak at around 17 ml is assumed to correspond to the molecular weight of mCherry. This graph includes two readouts, one measuring the absorbance at 280 nm (black) which is characteristic of proteins in general, and the other measuring the absorbance at the excitation maximum of mCherry (red). The peaks overlap, indicating the same protein is being detected by both measuring channels."
  >}}

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/early-urb-mcherry-combined.webp"
  alt="Gel filtration with both the *Repebody* and mCherry-TEV-10xHis."
  caption="**Figure 5:** Gel filtration with both the *Repebody* and mCherry-TEV-10xHis. Both proteins are measured at 280 nm (black) and 585 nm (red)."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  Although the observed peak shift indicated binding, Coomassie staining showed multiple contaminant bands. Additionally, the *Repebody* was underrepresented compared to mCherry, which limited the visibility of interaction. These results emphasized the need for purer samples and sufficient concentrations to saturate the binding partners in order to achieve clearer chromatographic outcomes.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/combined/early-urb-mcherry-combined.webp"
  alt="Gel filtration with both the *Repebody* and mCherry-TEV-10xHis."
  caption="**Figure 6:** Gel filtration with both the *Repebody* and mCherry-TEV-10xHis. Both proteins are measured at 280 nm (black) and 585 nm (red)."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Design 2" >}}
  To improve the result quality, the next experiment was designed to saturate mCherry with the *Repebody*. Additionally, we wanted to have large volumes of highly pure samples to obtain clearer images of the shift in molecular weight.

  This required extensive purification of large amounts of proteins. To achieve this, the expression of the *Repebody* in the pET303 backbone was optimized under variable conditions to identify those producing the most soluble protein. Verification was done via semi-quantitative western blotting. The intention was to create large volumes of *Repebody* to combine with fluorescent proteins mCherry, EGFP, mTagBFP2 in a 2:1 ratio to fully saturate them.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build 2" >}}
  The expression test revealed which conditions were optimal to use for expression of the ssDNA-*Repebody* (Figure 7), which were then employed for expression of both *Repebody* variants and mCherry, and also EGFP and mTagBFP2 as negative controls. All these proteins were His-tagged, allowing for both detection via western blot and also purification.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/pet303-srb-testexp-soluble.webp"
  alt="Western blot of soluble fraction of pET303-ssDNA-*Repebody*."
  caption="**Figure 7:** Western blot of soluble fraction of pET303-ssDNA-*Repebody* expressed in *E. coli* BL21 (DE3) cells. Anti-RNA-polymerase was used as loading control (top), and the detection of the *Repebody* was performed with an anti-His antibody."
  >}}

  After expression and collecting of the soluble fractions, they were purified with affinity columns and filtered via gel filtration to collect the fractions with the correct molecular weight (Figure 8).

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/purification-2nd-gel-filtration-engcycle.webp"
  alt="Coomassie staining of samples purified via immobilized metal affinity chromatography (IMAC) and gel filtration."
  caption="**Figure 8:** Coomassie staining of samples purified via immobilized metal affinity chromatography (IMAC) and gel filtration. Low level of background signal indicates high purity, weak lower bands could be due to degradation."
  >}}


  {{< /eng-slide >}}
  {{< eng-slide stage="Test 2" >}}
  With large volumes of highly pure samples, the *Repebody* variants could be analyzed for their binding behavior and specificity by co-loading them in a 2:1 ratio with the fluorescent proteins mCherry, EGFP and mTagBFP2, respectively. 

  The entire mCherry peak shifted toward a higher molecular weight when combined with each of the *Repebody* variants, whereas neither EGFP nor mTagBFP2 exhibited the same behavior (Figure 9).


  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/gelfiltrations/overlaysbfpbottom-letters.avif"
  alt="Overlay of gel filtration chromatograms recorded at the emission maxima of fluorescent proteins."
  caption="**Figure 9:** Overlay of gel filtration chromatograms recorded at the emission maxima of mCherry (578 nm), EGFP (488 nm) and mTagBFP2 (399 nm). The black trace represents each fluorescent protein alone, while the coloured trace shows the mixture of ssDNA-*Repebody* (A, C, E) or unmodified-*Repebody* (B, D, F)  with fluorescent protein (2:1 molar ratio). The mixtures with mCherry both exhibit an earlier elution peak, indicating complex formation. EGFP and mTagBFP2 do not show this behaviour."
  >}}


  {{< /eng-slide >}}
  {{< eng-slide stage="Learn 2" >}}
  With optimized conditions based on the findings from the first iteration, the assay successfully demonstrated the interaction between mCherry and the *Repebody* variants.

  In general, when choosing gel filtration as a binding assay, it is beneficial to have large volumes of pure proteins. In order to achieve this,it is helpful to first evaluate which expression conditions yield the highest of the desired protein, as this will make the results more conclusive.

  Using proper negative controls, in this case EGFP and mTagBFP2 also improves the validity of the results and allows for a better estimation of how specific the interaction between our two binding partners is.


  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 3: Pulldown assays {#h4-3}
  To confirm the results of the gel filtration assay, we performed pulldown assays that allow us to study protein-protein interactions in a cellular context. We used His-tag affinity binding of *Repebodies* incubated with mCherry or EGFP, to investigate the specificity and strength of binding. We improved our method by growing each protein separately in bacteria and mixing them in known amounts. This enabled us to measure the extent to which the *Repebody* prefers one protein over another. This process taught us how to make our tests more precise while keeping them close to biological conditions.

{{< eng-slider-container title="Pulldowns" >}}
  {{< eng-slide stage="Design" >}}
  To confirm the binding of the *Repebody* to mCherry, we employed the use of a different binding assay, a pulldown. This assay allows for the analysis of binding affinity between prey and bait proteins by immobilizing one protein on Ni-NTA resin and capturing the interacting partner from the sample. In our case, the prey is the *Repebody*, which has a His-tag fused to it, thereby allowing Ni-NTA resin to selectively pull on the *Repebody*. When added,the bait protein, such as mCherry, binds to the *Repebody* while other proteins are washed away. When detaching the prey protein by outcompeting the affinity of the His-tag to the resin with imidazole, the bait protein is eluted with the prey protein in the corresponding fraction. Detecting the bait protein via methods such as western blot proves the interaction of bait and prey. In our set-up, we used HA-tagged mCherry and EGFP allowing detection via anti-HA blotting and analysis of *Repebody* specificity by testing whether it can bind EGFP, which is very structurally similar to mCherry.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  To express the binding partners recombinantly in *E. coli* BL21 (DE3), we used the pCDF-Duet1 backbone to express both the [unmodified-*Repebody*](https://registry.igem.org/parts/bba-25x0la8k) and the [ssDNA-*Repebody*](https://registry.igem.org/parts/bba-25iqcj3b) with either mCherry-HA or EGFP-HA. This backbone contains two multiple cloning sites, enabling co-expression of two proteins in the same cell, thus allowing for investigation of binding under cytosolic conditions.

  The following [plasmids](/freiburg/protocols/#h2-2) were used:
<ul>
  <li><a href="/freiburg/plasmid-design/#coexp">pIG25-113</a>: pCDFDuet1_ssDNA-<i>Repebody</i>-His / mCherry-HA</li>
  <li>pIG25-114: pCDFDuet1_ssDNA-<i>Repebody</i>-His / EGFP-HA</li>
  <li>pIG25-116: pCDFDuet1_unmodified-<i>Repebody</i>-His / mCherry-HA</li>
  <li>pIG25-117: pCDFDuet1_unmodified-<i>Repebody</i>-His / EGFP-HA</li>
</ul>

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
  After loading the soluble fractions onto the Ni-NTA resin, washing away unspecific binding and collecting the bait and prey proteins, the samples were analyzed by Western blotting. This revealed mCherry-HA bands when expressed with each *Repebody* variant (Figure 10), indicating the interaction to not only be specific to mCherry, but also detectable via a pulldown assay.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/coexp-pulldown.webp"
  alt="Western blot of *Repebody* and mCherry or EGFP coexpression pulldown"
  caption="**Figure 10:** Western blot of elution fraction after a pulldown using a Ni-NTA spin column. The input cell lysates were diluted 1/10 before loading them onto the column, and the elution fractions were analyzed directly via SDS-PAGE and western blot."
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  The pulldown assay verified binding between *Repebody* and mCherry but introduced new uncertainties: the co-expression setup made it difficult to ensure that both bait proteins were available in equal concentrations. This is a problem, as mCherry and EGFP have to be loaded with the *Repebody* in the same amounts to compare affinities. Additionally, potential binding of mCherry or EGFP alone to the resin could not be ruled out as they are always co-loaded with the *Repebody*. These limitations indicated the need for separate protein expression to check unspecific background binding and achieve controlled molar exposures.

  {{< /eng-slide >}}
  {{< eng-slide stage="Design 2" >}}
  While the general principle for the pulldown remains the same, the next pulldown only focused on the ssDNA-*Repebody* as our best basic part, and did not rely on co-expressed samples anymore. Separate expression of bait proteins enabled measuring of their concentration via fluorescence, which in turn allowed the pulldown to expose the prey protein to known numbers of molecules, therefore giving us better information about how strongly the ssDNA-*Repebody* interacts with mCherry compared to EGFP.

  This setup enabled comparison of binding strengths and specificity, key for evaluating the *Repebody* as an antibody alternative.

  {{< /eng-slide >}}
  {{< eng-slide stage="Build 2" >}}
  With the plasmid for expression of the ssDNA-*Repebody* already made, we cloned [two new coding sequences](/freiburg/protocols/#h2-2) into the pET303 vector:
<ul>
  <li>pIG25-110: pET303_mCherry-HA</li>
  <li>pIG25-111: pET303_EGFP-HA</li>
</ul>

  Additional His-tagged fluorescent proteins from previously established constructs [(pIG25-12 and pIG25-01)](/freiburg/protocols/#h2-2) were purified using Ni-NTA and gel filtration to generate high-purity standards for fluorescence calibration. Using serial dilutions, fluorescence intensity was correlated to protein concentration, enabling the determination of the concentration of mCherry-HA (2.79 mg/mL) and EGFP-HA (2.85 mg/mL) in their soluble fractions. This ensured approximately equal molar exposure during pulldown testing.

  {{< /eng-slide >}}
  {{< eng-slide stage="Test 2" >}}
  We performed a pulldown exposing the ssDNA-*Repebody* to equal amounts of moles for mCherry and EGFP, analyzing how much EGFP was detected after washing. Western blot of pulldown elution fractions revealed that the affinity towards mCherry was much higher than to EGFP. This is evident from the anti-HA staining of the elution fractions in lane 6 containing *Repebody* and EGFP compared to lane 8 with the same amount of EGFP alone. The stronger band in lane 6 indicates some interaction between the *Repebody* and EGFP. However, this interpretation would be more convincing if the negative control (lane 8) showed  no EGFP-HA signal, suggesting any signal coming from the lanes with combined EGFP and *Repebody* results from binding. To account for the background signal in the control, one would need to subtract the band intensity of lane 8 from lane 6 to determine the extent of interaction. This approach is far more error-prone, especially when the difference in band intensity is marginal.


  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/qpulldown1.webp"
  alt=""
  caption="**Figure 11:** Western Blot of elution fraction (anti-HA and anti-His) and flow-through fractions (anti-HA), Elutions were loaded undiluted, flow-through samples were loaded after 1:1 dilution."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn 2" >}}
  While the pulldown demonstrated qualitatively that the ssDNA-*Repebody* binds mCherry more strongly than EGFP, the limited quantitative precision of Western blotting and the imperfect negative control behavior made affinity estimation difficult. In order to properly assess whether and to what extent the ssDNA-*Repebody* interacts with EGFP, the interaction must be analyzed using truly quantitative methods, such as fluorescence polarization or biolayer interferometry (BLI). These methods can accurately measure binding strength and specificity.

  Despite these constraints, our results provided valuable insight into the selective, but not entirely exclusive, binding of the*Repebod* to mCherry compared to similar fluorescent proteins. Encouragingly, we also found that the*Repebody`*-mCherry interaction is consistently detectable across multiple independent assay types.

  To complement the biochemical binding data and advance toward practical applications, we performed a [Far Western Blot](/freiburg/engineering/#4-4) to evaluate the ability of the *Repebody* to specifically recognize mCherry immobilized on membranes.

  {{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 4: Far western blot {#h4-4}
  Finally, we wanted to see if *Repebodies* could replace antibodies in a standard laboratory test such as Western blot or Far-Western blot. Instead of using antibodies, we used our *Repebodies* to recognize immobilized proteins on membranes. After several rounds of optimization of transfer conditions, detection strategies, and controls, we could demonstrate that our *Repebody* can function like an antibody.

{{< eng-slider-container title="Far western blot" >}}
  {{< eng-slide stage="Design" >}}
  Unlike standard Western blotting that uses antibodies, this experiment explored the use of *Repebodies* as the primary detection probes. The mCherry-HA target protein was immobilized on a membrane and incubated with the [ssDNA-*Repebody*](https://registry.igem.org/parts/bba-25iqcj3b), after which it was detected using anti-His and HRP-conjugated secondary antibodies. This setup served as a proof-of-concept for applying *Repebodies* in this fundamental molecular biology technique.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/repebody/westernblot.svg"
  alt="Schematic of a far western blot."
  caption="**Figure 12:** Schematic of a far western blot. Uses standard western blot principles, but applies the Repebody first, which gets detected by an anti-His antibody, allowing detection by HRP-conjugated secondary antibodies."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Build" >}}
  The [ssDNA-*Repebody*](https://registry.igem.org/parts/bba-25iqcj3b) containing a 6xHis-tag [(pIG25-108](/freiburg/plasmid-design/#srbexp) was expressed in *E. coli* BL21 (DE3), purified using Ni-NTA columns (Figure 13), and prepared as a blotting solution at a concentration of ~1.1 mg/mL. The target proteins, mCherry-HA [(pIG25-110)](/freiburg/plasmid-design/#h2-2) and EGFP-HA [(pIG25-111)]((/freiburg/plasmid-design/#h2-2)) were expressed similarly in *E. coli* BL21 (DE3) and total cell lysates were prepared for SDS-PAGE and membrane immobilization.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/sds-page/purifcation-farwb-blotting-solution-engcycle.webp"
  alt="Far western blot after purification."
  caption="**Figure 13:** Purification of His-tagged proteins with Ni-NTA columns. ssDNA-*Repebody* was used for the blotting reagent."
  >}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Test" >}}
<ul>
  <li><strong>Attempt 1:</strong>mCherry-HA bands were detected, confirming binding. However, the signals were weak and there was high background noise. Anti-His controls showed no signal in the absence of the </i>Repebody</i>. Background reduction was prioritized.</li>
  <li><strong>Attempt 2:</strong>Tween was increased in the blotting and washing steps. A blotting solution control was included. Semi-native (not getting heated) and denatured proteins were tested. The anti-HA and Ponceau S staining were added as controls. Native mCherry and EGFP were detected, but the negative controls behaved unexpectedly, which undermined the validity of the results.</li>
  <li><strong>Attempt 3:</strong>The protein transfer time was shortened by half to improve the transfer efficiency of native protein. Native and denatured mCherry and native EGFP were successfully detected with stronger signals and proper control behavior.</li>
  <li><strong>Attempt 4:</strong>The transfer time was reduced by a third, diluted samples fourfold and used quantified protein concentrations from previous pulldown assays. Normalized exposure times enabled more quantitative analysis. Even the diluted native samples showed detectable signals. Native EGFP was recognized, and mCherry was detected in both native and denatured forms (Figure 14).</li>
</ul>

{{< figure
src="https://static.igem.wiki/teams/5672/figures/sds-page/farwb4-eng-cycle.webp"
alt=""
caption="**Figure 14:** Cell lysates of native (A) and denatured (B) mCherry-HA and EGFP-HA loaded on SDS-PAGE and transferred to membrane. Left Far Western blot: membrane was treated with *Repebody* blotting solution, anti-His and HRP-conjugated secondary antibodies. Control Western blot with anti-HA antibody (middle), anti-His antibody (right) and HRP-conjugated secondary antibodies."
>}}

  {{< /eng-slide >}}
  {{< eng-slide stage="Learn" >}}
  The experiments demonstrated that *Repebodies* can replace antibodies in Western blotting for certain targets. Iterative refinements, such as increasing detergent concentration, optimizing transfer times, and implementing rigorous controls, significantly reduced background noise and improved the reliability of detection. The assay confirmed the binding of the ssDNA-*Repebody* to both native and denatured mCherry, and native EGFP. This validates the potential application of *Repebodies* and highlights the importance of optimization and control design. This process is a proof-of-concept for integrating *Repebodies* into standard protein detection workflows.
  
  {{< /eng-slide >}}
{{< /eng-slider-container >}}

## Retrons {#h5}
  One of the cornerstones of modern antibody technology is our ability to select a specific antibody for almost any antigen we can come up with. This is performed by using a pre-existing animal’s large diversity of T-cells, with each coding for a different antibody. In order to replicate this in procaryotes, we needed a way to mutate a repeating sequence with a pre-defined set of possible variants. We decided to use retrons in combination with ssDNA annealing proteins. We had to develop methods to measure the mutation efficiency and diversity of bacterial populations generated by this approach, as well as decide which format to supply the retrons, since this would also impact the efficiency of our mutations. Furthermore, we encountered issues when trying to measure the actual mutation rate. 
### Cycle 1: Recombineering Mutation Reporter {#h5-1}
{{< eng-slider-container title="Reporter" >}}
{{< eng-slide stage="Design" >}}
  We wanted a measurable report, by which we could determine the rate and efficiency of retron integration into a given gene. Intuitively, it was first proposed to use a fluorescent protein, in conjunction with a loss-of-function point mutation which would cause the fluorescence of the culture to decrease.
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
  In order to select which point mutation to use, three mutations were selected, two proposed by Fu., J. et al. <a class="ref" href="#ref6">[6]</a> and one which we derived, as it would disrupt the formation of the fluorophore chemically. These mutations were introduced into a T7-lac promoted EGFP gene using site directed mutagenesis. The cloning was performed directly in BL21(DE3) cells, so the fluorescence of each colony could be measured directly.
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
  16 colonies from the cloning plates for each tested mutation were inoculated into LB-Amp in a 96-well plate, and were grown until they had a normalized OD600 of 0.5, at which point they were induced with IPTG at a concentration of 0.5mM. The expression was run overnight at 25˚C, and the fluorescence was measured using a plate reader the following day.
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
  From the fluorescence reading, we could conclude that all mutants had a 10x decrease in fluorescence intensity compared to a EGFP positive control. However, we also realized that this method of testing the mutation rate would be very cumbersome to normalize, and difficult to run for multiple samples from the running mutation mix. Furthermore, the measurable report is very indirect if applied to measuring mutation rates as is planned in the final experiment, as in the final experiment we aim to measure the ratio of mutated genes by the expression of the protein coded by that gene.. Because of this, we decided to move away from fluorescent reporters. Instead, we landed on using qPCR directly with the Repebody as the mutagenic target, since this experiment would also be more representative of our desired system
{{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 2: Recombination measurement sample preparation {#h5-2}
{{< eng-slider-container title="Sample Preparation" >}}
{{< eng-slide stage="Design" >}}
  To test the qPCR measurement of a liquid culture’s cells, we first ran a qPCR using a set of dilutions from a DH10b culture, which had been transformed with pMS366 without any further additions. This was meant to serve as a standard measurement, since the amount of mutations in the mutation target are zero. We wanted to use a liquid culture, since it would be an intuitive way to measure recombination rates in the mutation cultures.
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
  A liquid culture of DH10b + pMS366 cells was grown overnight. Samples from this culture were washed by centrifugation and resuspension of the pellet in HEPES medium. These washed cells were used to create a serial dilution.
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
  Samples from the serial dilution were combined with the primers for amplifying the mutation site and the reference site. The measurement data from this experiment was then used to calculate the CT values for this serial dilution. When a linear regression was performed on these values, the variance in the CT values caused the linear regression’s accuracy to be heavily impacted. We decided to redo this experiment using the purified plasmid pMS366, which yielded a much tighter spread on the CT values.
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
  Due to the higher rate of uncertainty in the qPCR reaction when using cells from a liquid culture directly, we decided to instead prepare our samples for qPCR by performing a miniprep on each liquid culture sample, in order to remove noise from our measurement. 
{{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 3: qPCR experiment normalization {#h5-3}
{{< eng-slider-container title="Normalization" >}}
{{< eng-slide stage="Design" >}}
  We wanted to analyze a set of basic recombineering attempts, using our pMS366-ret and pMS366-RiboJ-ret. With the miniprepped plasmid mixture from a retron expression culture, we wanted to measure the rate of mutations caused by the retrons. To do this, we wanted to measure the CT values for the mutation culture, and then map this onto a mutation amount using a pMS366 standard curve. 
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
  We first generated a standard curve from a purified sample of the pMS366 plasmid. Following this, we prepared liquid cultures of bMS.346 cells, each transformed with pMS366-ret and pMS366-RiboJ-ret, which were then induced with arabinose in order to express the retrons. A set of negative controls was also prepared, from cultures which were not induced.
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
  Samples from the retron expression cultures, as well as the negative controls, were miniprepped and prepared for a qPCR, by adding the qPCR reagents as well as the appropriate primers for amplifying the mutation site and the reference site. From the qPCR, the CT values were obtained, and using the standard curve from pMS366, the concentration of plasmids containing a mutation was determined. From this, the negative control samples appeared to have a non-zero rate of mutations, which was not possible. 
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
  The mapping of CT values to plasmid concentration is highly dependent upon which plasmid was used to generate the standard curve. From this, we decided to generate a new standard curve for each plasmid we wanted to test.
{{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 4: Measuring gene mutation rates instead of PCR/qPCR readout {#h5-4}
{{< eng-slider-container title="Measurement" >}}
{{< eng-slide stage="Design" >}}
  In order to measure the rate of mutations and verify the recombination of a retron-generated ssDNA with our primer binding site, we attempted to use both qPCR and colony PCR. For these experiments, we used pMS366-ret and pMS366-RiboJ-ret as both retron source and mutation target. For our PCR reactions, we used two sets of primers, one that binds to the retron target site, and the other binding to an unrelated region of DNA, which we used as a reference signal.
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
  Liquid cultures containing bMS.346 cells, transformed with pMS366-ret or pMS366-RiboJ-ret, were prepared. The retrons were then expressed by inducing the cells with arabinose. Liquid cultures were also prepared which were not induced, these served as our negative controls.
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
  Samples from the expression cultures were analyzed by either qPCR or colony PCR. For qPCR, a sample was miniprepped, and the appropriate reagents and primers were added. The CT values from the qPCR reaction were measured, and translated to plasmid concentrations using previously made standard curves. For the colony PCR, colonies obtained by a dilution streak were added to polymerase master mix and primers, and the resulting PCR products were run through an agarose gel. The thereby generated pattern of bands was analyzed for possible mutations. From these procedures, we were unable to find measurable mutations in our expression cultures.
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
  The publication describing the retron system upon which we have built our project used a mutation in the cell’s RNA polymerase to confer Rifampicin resistance to the bacterium. This can be tested more directly, by counting the number of colonies growing on a Rifampicin plate after induction. Instead of using a PCR based mutation report, it probably would be advantageous to have a more direct report, such as by testing for Rifampicin resistance. Another possibility is a mutation in LacZ, which would allow for separation between positive and negative colonies by blue/white screening.
{{< /eng-slide >}}
{{< /eng-slider-container >}}

### Cycle 5: Optimal plasmid design for *Repebody* recombineering {#h5-5}
{{< eng-slider-container title="Plasmid design" >}}
{{< eng-slide stage="Design" >}}
  We wanted to test the retrons we designed to target the *Repebody*, expressed on pCDFDuetIso-*Repebody*, both with a single ssDNA donor [(plG25-133)](/freiburg/protocols/#h2-2) and with two [(plG25-140)](/freiburg/plasmid-design/#pms). We measured the result through colony PCR, which would allow us to not only determine if a specific colony had a mutation, but also where the mutation occurred based on the length of the amplicon. 
{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
  Liquid cultures of bMS.346 cells, transformed with pCDFDuetIso-*Repebody* and either[(plG25-133)](/freiburg/protocols/#h2-2) or [(plG25-140)](/freiburg/plasmid-design/#pms), were prepared and grown overnight. The cells of these cultures were then induced by the addition of arabinose, and they were given time to express the retron machinery. Negative controls of each culture were also prepared, these were not induced. 
{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
  In order to visualize where the retrons had recombined into the *Repebody*, we performed a colony PCR on samples taken from our arabinose-induced cultures, which we streaked on an agar plate in order to obtain individual colonies. These were then mixed with the necessary PCR reagents, as well as primers which bind to the possible mutated *Repebody* repeat sequences. The PCR products were separated by gel electrophoresis, and the band patterns were compared to the band pattern generated by a negative control. From these results, we were unable to verify successful retron ssDNA integration into the *Repebody*.
{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
  Since we were unable to observe our desired mutations in the *Repebody* using our [(plG25-133)](/freiburg/protocols/#h2-2) and [(plG25-140)](/freiburg/plasmid-design/#pms) plasmids, we began questioning the retron design of these plasmids. Initially, we had considered using a variety of synthetic retron known as *Multitrons*, where the ssDNA template is expressed separately from the remainder of the ncRNA scaffold, as described by [González-Delgado et al.](https://doi.org/10.1038/s41589-024-01665-7). While we had initially disregarded them due to their apparent complexity, we now appreciate the work González-Delgado et al. invested into characterizing these variant retron approaches, which would have allowed us to have a larger head start when implementing our recombineering system.
{{< /eng-slide >}}
{{< /eng-slider-container >}}

## Selection {#h6}
For the vast library of *Repebodies* that could be created with our toolkit, we need to select for the one *Repebody* with the desired binding affinity. We decided to test the BACTH system for its applicability in the Concave toolkit.

### Cycle 1: BACTH {#h6-1}
{{< eng-slider-container title="BACTH" >}}

{{< eng-slide stage="Design" >}}
The [BACTH system](/freiburg/description/#h5-1) is an already established method to test if two proteins of choice interact with each other. Additionally, it is capable of screening large libraries *in vivo*. The BACTH system relies on a split adenylate cyclase composed of  two subunits called T25 and T18. There are multiple plasmids available on the market, which contain these subunits. We decided on using those included in the BACTH kit from [Euromedex](https://shopresearch.euromedex.com/document/FTPDF/EUK001.pdf).
The Euromedex BACTH kit contains two plasmids with the T25 subunit and an N-terminal or C-terminal multiple cloning site (MCS). The same is also true for the T18 subunit. Additionally, the kit includes positive control plasmids with a leucine zipper fused to the subunits, and an adenylate cyclase deficient strain. The Euromedex kit was recommended to us by Dr. Chris van der Does and Dr. Thomas Wallner from the faculty of biology at the university of Freiburg.

{{< /eng-slide >}}

{{< eng-slide stage="Build" >}}
We used the plasmids provided in the BACTH kit from Euromedex. We decided to perform the assay with both our unmodified-mCherry-binding-*Repebody* and our ssDNA-optimized-mCherry-binding-*Repebody*. After some deliberation, we decided to clone these *Repebodies* only into the plasmids containing the T25 subunits. As the targets of our *Repebody* that would be cloned into the T18 containing plasmids, we chose mCherry and eGFP. We hoped to prove the functionality of the BACTH system with the *Repebodies* and mCherry and used eGFP as a negative control. We also decided to label the *Repebodies* with a 6xHis-tag and mCherry and eGFP with an HA-tag, to make further experiments such as expression verification simpler. We decided to insert a (GGS)3 linker in between the subunits and the proteins of interest.
The cloning was done in *E. coli* DH10b and DH5&alpha. For the assay, we used *E. coli* BTH101, the adenylate cyclase deficient strain from the Euromedex BACTH kit.

{{< /eng-slide >}}

{{< eng-slide stage="Test" >}}
We followed a slightly modified protocol as detailed in Dr. Bouveret’s review <a class="ref" href="#ref4">[4]</a>, Dr. Wallner's BACTH protocol and the protocol part of Euromedex’s BACTH kit. The only difference from these protocols is that we didn’t let the transformation plates incubate for 48 hours but 24 hours. 
The [results](/freiburg/results/#h4) show that the BACTH selection system is capable of detecting an interaction between the *Repebodies* and mCherry, but not eGFP. To confirm these results, we verified the expression of the constructs in two functional combinations, by performing a dot blot. It showed that the *Repebodies*, mCherry and eGFP were correctly expressed. 

{{< figure
src="https://static.igem.wiki/teams/5672/figures/bacth/results-figure-1.webp"
alt="qualitative assay figure"
caption="**Figure 15:** Selection of M63/Maltose plates used in BACTH essay after 48 hours of incubation at 30° C.  Only a single sample of the controls was plated. (A) Plate with triplicates of pKT25-unmodified-*Repebody* + pUT18C-mCherry (6) / pUT18C-eGFP (6n) and respective controls. (B) Plate with triplicates of pKT25-unmodified-*Repebody*-(GGS)3 + pUT18C-mCherry-(GGS)3 (8) / pUT18C-eGFP-(GGS)3 (8n) and respective controls. (C) Plate with triplicates of pKT25-ssDNA-optimized-*Repebody* + pUT18C-mCherry (14)  / pUT18C-eGFP (14n) and respective controls. (D) Plate with triplicates of pKT25-ssDNA-optimized-*Repebody*-(GGS)3 + pUT18C-mCherry-(GGS)3 / pUT18C-eGFP-(GGS)3 and respective controls. (E) sample A: control with different *Repebody*; sample B: control with different *Repebody*; sample C: pKNT25 + pUT18-mCherry; sample D: pKNT25 + pUT18C-mCherry; sample E: pKT25 + pUT18-eGFP; sample F: pKT25 + pUT18C-eGFP; sample G: pKNT25-ssDNA-optimized-*Repebody* + pUT18; sample H: pKT25-ssDNA-optimized-*Repebody* + pUT18; sample pos.: T18 and T25 with leucine zipper; sample neg.: plasmids with T25 and T18 sub units, without *Repebody* or mCherry."
>}}

{{< /eng-slide >}}

{{< eng-slide stage="Learn" >}}
Our results show the capacity of the BACTH selection system to detect the interaction of both *Repebodies* and mCherry. It also proves that the *Repebodies* are selective enough to differentiate between the similar structure of eGFP and mCherry. 
Surprisingly, some constructs seemed to function with ssDNA-optimized-*Repebody*, but not with the unoptimized one. The reason for this phenomenon remains unclear. A possible explanation might be that certain fusion proteins were not  expressed  or that the induction of the lac promoter was ineffective. However, at this point in the project we didn’t have enough time to explore these issues further. 
We instead focused on testing and characterizing the BACTH system further. The selection system in the Concave toolbox needs to be able to filter out single bacterial cells, with a functional *Repebody*, from a large colony of nonfunctional ones. We wanted to check if the BACTH system is able to fulfill these requirements. 
{{< /eng-slide >}}

{{< eng-slide stage="Design 2" >}}
After confirming the BACTH systems basic functionality with *Repebodies*, we now could confirm its applicability in the Concave toolbox. We decided to perform a serial dilution experiment with two functional *Repebody*-mCherry combination to test if it is able to filter out a small amount of bacterial cells containing a functional *Repebody*-target pair, from a large mixed colony. If the BACTH system was to be applied in the Concave toolkit.
In theory the experiment should function by plating the mixed culture onto minimal media plates with maltose and IPTG. Bacteria, which have a functional *Repebody*-target combination, thereby making them able to use maltose as an energy source, should survive on these plates. Bacteria with a nonfunctional *Repebody* or interaction should die, since they have no source of energy.
{{< /eng-slide >}}

{{< eng-slide stage="Build 2" >}}
We diluted the functional *Repebody*-mCherry combinations with their respective eGFP negative controls to simulate a small number of functional *Repebodies* in a culture of nonfunctional *Repebodies*. We also diluted the positive control from the BACTH kit with the negative control. 
On minimal media plates bacteria colonies are invisible, so they are transferred on an LB plate after a few days of incubation. On LB plates the colonies should then grow to visible size. X-Gal and IPTG can also be used to additionally colour them blue. 
{{< /eng-slide >}}

{{< eng-slide stage="Test 2" >}}
The experiment was performed as described. The minimal media plates were left to incubate at 30° C for almost 60 hours. The colonies were transferred onto LB plates with IPTG and X-Gal using autoclaved cotton velvet and a custom build rig. Remarkably, a lot of the LB plates showed a mix of blue and white colonies, while some only had white colonies growing on them. 
{{< /eng-slide >}}

{{< eng-slide stage="Learn 2" >}}
The results from the experiments are inconclusive. Theoretically, all colonies growing on the LB-plates should be blue. Since also white colonies can be seen and blue colonies are also visible on the negative control plates, it is likely the transfer didn’t work properly. A possibility is that the velvet was contaminated. This, however, is unlikely since it would have been contaminated with adenylate cyclase deficient strains resistant against ampicillin and kanamycin and bacteria with a functional adenylate cyclase also resistant against ampicillin and kanamycin. We would need to characterize the bacteria on the plate further and repeat the experiment to find the reason for the results. Due to a lack of time we couldn’t perform these experiments. It remains unknown, if the BACTH system fulfills all requirements needed to be used in the Concave toolbox. The BACTH engineering cycle thereby remains open. 
{{< /eng-slide >}}


{{< /eng-slider-container >}}

## References {#re}
<span class="references">

[1] <a class="ref" name="ref1"></a> McDonnell, S., Floyd Principe, R., Soares Zamprognio, M., & Whelan, J. (2023). Challenges and Emerging Technologies in Biomanufacturing of Monoclonal Antibodies (mAbs). IntechOpen. https://doi.org/10.5772/intechopen.108565

[2] <a class="ref" name="ref2"></a> Justin K.H. Liu, The history of monoclonal antibody development – Progress, remaining challenges and future innovations,Annals of Medicine and Surgery,Volume 3, Issue 4,2014, Pages 113-116,ISSN 2049-0801, https://doi.org/10.1016/j.amsu.2014.09.00

[3] <a class=”ref” name="ref3"></a> Karimova, G., Pidoux, J., Ullmann, A., & Ladant, D. (1998). A bacterial two-hybrid system based on a reconstituted signal transduction pathway. *Proceedings of the National Academy of Sciences, 95*(10), 5752–5756. [https://doi.org/10.1073/pnas.95.10.5752](https://doi.org/10.1073/pnas.95.10.5752)

[4] <a class=”ref” name="ref4"></a> Battesti, A., & Bouveret, E. (2012). The bacterial two-hybrid system based on adenylate cyclase reconstitution in Escherichia coli. *Methods, 58*(4), 325–334. [https://doi.org/10.1016/j.ymeth.2012.07.018](https://doi.org/10.1016/j.ymeth.2012.07.018)

[5] <a class=”ref” name="ref5"></a> Kim, H.-Y., Lee, J.-J., Kim, N., Heo, W. D., & Kim, H.-S. (2016). Tracking protein–protein interaction and localization in living cells using a high-affinity molecular binder. *Biochemical and Biophysical Research Communications, 470*(4), 857–863. [https://doi.org/10.1016/j.bbrc.2016.01.129](https://doi.org/10.1016/j.bbrc.2016.01.129)

[6] <a class="ref" name="ref6"></a> Fu, J. L., Kanno, T., Liang, S.-C., Matzke, A. J. M., & Matzke, M. (2015). GFP Loss-of-Function Mutations in Arabidopsis thaliana. G3 Genes|Genomes|Genetics, 5(9), 1849–1855. https://doi.org/10.1534/g3.115.019604

</span>