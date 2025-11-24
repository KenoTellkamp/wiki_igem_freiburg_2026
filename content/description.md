---
title: Project description
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/project-description.jpg'
omit_header_text: true
sidecontent: true
sidebar: true
leftRocks: true
rightRocks: true
headerTitle: true
description: Combating Antimicrobial Resistance.
js: "definition.js"
toc:
  - id: "h1"
    text: "Overview"
  - id: "h2"
    text: <p>VLRs and <i>Repebodies</i></p>
    subpoints:
      - id: "h2-1"
        text: "Structure"
      - id: "h2-2"
        text: "Nature's diversity"
      - id: "h2-3"
        text: "Application"
      - id: "h2-4"
        text: <i>Repebodies</i>
  - id: "h3"
    text: "Retrons"
    subpoints:
      - id: "h3-1"
        text: "ssDNA Recombination"
      - id: "h3-2"
        text: "Rationale"
      - id: "h3-3"
        text: "Our Design"
      - id: "h3-4"
        text: "Conclusion"
  - id: "h4"
    text: "Selection"
    subpoints:
      - id: "h4-1"
        text: "BACTH"
      - id: "h4-2"
        text: "Cell Surface"
  - id: "h5"
    text: "TPD"
    subpoints:
      - id: "h5-1"
        text: "Historical Background"
      - id: "h5-2"
        text: "UPS–based"
      - id: "h5-3"
        text: "ALP-based"
      - id: "h5-4"
        text: "p62-induced degradation"
      - id: "h5-5"
        text: "Tackling the challenges"
  - id: "h6"
    text: "Implementation"
    subpoints:
      - id: "h6-1"
        text: "The Idea"
      - id: "h6-2"
        text: "Progress"
      - id: "h6-3"
        text: "Unfinished Business"
  - id: "h7"
    text: "Outlook"
    subpoints:
      - id: "h7-0"
        text: "Mutation System"
      - id: "h7-1"
        text: "Artifical Intelligence"
      - id: "h7-2"
        text: "Applications"
  - id: "re"
    text: "References"
---

## Concave - (R)evolutionizing protein targeting and degradation {#h1}
  Antibodies are among the most important tools not only for protein analytics, but also diagnostics and therapeutics. Antibodies evolved to be highly efficient and specific protein detectors and binders, playing an important role in the immune system of many vertebrates <a class="ref" href="#overview-ref1">[1]</a>. 
  Yet antibody development suffers from multiple problems. It is not only expensive and time consuming <a class="ref" href="#overview-ref2">[2]</a>, but also dependent on the use of animals <a class="ref" href="#overview-ref3">[3, </a><a class="ref" href="#overview-ref4">4]</a>, which is why researchers have to rely on third parties for development. Furthermore, antibody based analytics, diagnostics and therapies struggle with targeting conserved mammalian proteins <a class="ref" href="#overview-ref5">[5]</a>. A new universal protein binder could be the solution to many of these problems. 

  This is where *Repebodies* come into play. 
  Like antibodies, *Repebodies* are capable of detecting and binding specific proteins of interest (POI). *Repebodies* are derived from the antibody equivalent in jawless fish (‘*Agnatha*’), and ideal for expression in *E. coli*, greatly simplifying their production <a class="ref" href="#overview-ref6">[6]</a>. However, *Repebody* development is based on rational design and similar approaches, making it cost and time intensive. These challenges are  only exacerbated by their compared novelty.
  With Concave we are working on a new way to [dynamically create](/freiburg/results/#h3) a vast library of variable [*Repebodies*](/freiburg/results/#h2). Without any manual intervention, the system will also [select for the *Repebody*](/freiburg/results/#h4) best suited to the desired application. 
  Additionally, we are exploring the possibility of applying *Repebodies* in [targeted protein degradation (TPD)](/freiburg/results/#h5). TPD uses a cell's own degradation machinery to degrade a specific protein <a class="ref" href="#overviw-ref7">[7]</a>. It is a potent method to determine a protein's function in an organism or possibly even to combat disease.

  In the following sections we will explore the theoretical background of every part employed in the Concave system, how we imagine the toolbox to function, and how far we have come with our research. Furthermore, we will give an overview over potential applications of *Repebodies*.


## VLRs and *Repebodies* {#h2}
  Variable lymphocyte receptors (VLRs) play an essential role in the adaptive immune system of jawless vertebrates. VLRs are proteins with variable sequences that recognize and bind to antigens during the adaptive immune response. Each lymphocyte cell expresses one unique  VLR sequence, formed by gene rearrangement during cell maturation. These proteins are the evolutionary counterpart to antibodies and T-cell receptors <a class="ref" href="#repebodies-ref1">[8, </a><a class="ref" href="#repebodies-ref2">9]</a>.

  ### Structure of VLRs {#h2-1}
  VLRs are built from repeating units called leucine-rich repeats (LRRs). These are modular motifs commonly found in proteins that mediate protein-protein interactions <a class="ref" href="#repebodies-ref3">[10]</a>. The VLR structure (Figure 1) typically includes <a class="ref" href="#repebodies-ref4">[11]</a>:
  <ul>
    <li>An N-terminal LRR (LRRNT) and a first non-variable LRR (LRR1).</li>
    <li>A variable number of variable LRRs (LRRVs), which determine antigen-binding specificity.</li>
    <li>A terminal variable LRR (LRRVe), a connecting peptide (CP), and a C-terminal LRR (LRRCT).</li>
    <li>A tail region that mediates membrane anchoring and multimerization of VLRs in the immune response.</li>
  </ul>

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/repebody/lrrvs-verdana.svg" 
  alt="Basic structure of a VLR protein" 
  caption="**Figure 1:** Typical structure of VLR proteins. N-terminus on the left, C-terminus on the right. Variable leucine rich repeats (LRRVs) colored in light blue, yellow and orange. Dots in the middle of the LRRVs represent the variable number of LRRVs that can appear in the protein structure.">}}

  VLRs fold into a crescent shape, with the concave antigen-binding surface presenting the variable amino acids in the LRRVs <a class="ref" href="#repebodies-ref2">[9]</a>. A peptide loop from the LRRCT region extends over the antigen-binding surface and can further influence binding specificity <a class="ref" href="#repebodies-ref5">[12,</a><a class="ref" href="#repebodies-ref6">13]</a>.

 {{< figure
  src="https://static.igem.wiki/teams/5672/figures/repebody/horizontalvlrs.svg"
  alt="2D-projection of VLR 3D-structure"
  caption="**Figure 2:** 2D-projection of VLR 3D-structure. N-terminus on the left, C-terminus on the right. Variable leucine rich repeats (LRRVs) colored in light blue, yellow and orange. Adapted from PDB: 5UFC">}}

  ### VLR diversity {#h2-2}
  Unlike antibodies, which are created through V(D)J (Variable-Diversity-Joining) recombination by combining gene fragments <a class="ref" href="#repebodies-ref7">[14]</a>, VLRs achieve diversity through a different type of gene rearrangement. VLRs are expressed from just a single gene that is flanked by many cassette sequences, which encode variable LRRs. Each cassette can consist of one or multiple LRRVs of different amino acid composition. During development of the immune cell a random array of these cassettes is copied into the incomplete germ-line VLR gene, creating a vast pool of diverse antigen-binding receptors in a process similar to gene conversion or copy choice <a class="ref" href="#repebodies-ref8">[15, </a><a class="ref" href="#repebodies-ref9">16, </a><a class="ref" href="#repebodies-ref10">17]</a>.

  ### Why VLRs are interesting {#h2-3}
  VLRs represent a promising  alternative to antibodies in research and diagnostics. The significant difference in structure and composition between VLRs and antibodies leads to substantial changes in their binding affinity to targets. Since VLRs originated in evolutionarily distant animals, they recognize molecular structures that antibodies often cannot <a class="ref" href="#repebodies-ref4">[11, </a><a class="ref" href="#repebodies-ref11">18]</a>. For example, they can bind conserved mammalian proteins or complex sugar patterns (glycan structures) that antibodies do not usually attack, due to immune tolerance mechanisms in mammals <a class="ref" href="#repebodies-ref12">[19]</a>. This makes them a valuable alternative binding scaffold. Novel VLRs can also be discovered via immunization of jawless vertebrates, analogous to the selection of novel antibodies <a class="ref" href="#repebodies-ref11">[18]</a>. The soluble monomeric form of a VLR, without the multimerizing tail, can then be applied in research in the same manner as antibodies.

  ### Why you should use *Repebodies* {#h2-4}
  For widespread use, proteins like VLRs or antibodies ideally need to be expressed in simple, scalable systems such as *Escherichia coli*. However, both proteins suffer from low yields and frequent misfolding when expressed in bacteria, which limits large-scale applications <a class="ref" href="#repebodies-ref13">[20]</a>.

  To solve this problem, Lee, Sang-Chul et al. developed *Repebodies*, synthetic proteins inspired by the VLR scaffold but optimized for bacterial expression <a class="ref" href="#repebodies-ref14">[21]</a>. A LRRV consensus sequence was generated from published sequences on the UniProt and the NCBI database to create a template scaffold. The N-terminal part of the VLR template was replaced with a segment from another naturally occurring LRR protein, Internalin B from *Listeria monocytogenes* <a class="ref" href="#repebodies-ref15">[22]</a>. In particular, the LRRNT as well as LRR1 and one of the LRRVs were exchanged. This modification leads to an increase in solubility, proper folding and higher yields, when expressed in *E. coli*. *Repebodies* keep the diversity and specificity of VLRs, while being easier and cheaper to produce.

  {{< figure
  src="https://static.igem.wiki/teams/5672/figures/repebody/repebody.svg"
  alt="2D-projection of *Repebody* 3D-structure"
  caption="**Figure 3:** 2D-projection of *Repebody* 3D-structure. N-terminus on the left, C-terminus on the right. Variable leucine rich repeats (LRRVs) colored in light blue, yellow, red and orange. Adapted from PDB: 6HTF">}}

  New *Repebodies* are created by introducing variability into the LRR regions through  degenerate codons, which are codons that include one or more random bases. This results in  codons that encode different amino acids, depending on which bases are introduced. By incorporating this into the *Repebody* nucleotide sequence during gene synthesis, random amino acids are introduced at the variable sites in the LRRVs. The resulting randomized *Repebody* library can then be screened (often using phage display) to select a *Repebody* that binds to the protein of interest (POI) <a class="ref" href="#repebodies-ref14">[21]</a>. Once selected, this *Repebody* can be fused to functional domains or with different effector proteins. This enables the use in assays, as one would use an antibody, e.g. with an attached alkaline phosphatase for use in ELISA <a class="ref" href="#repebodies-ref16">[23]</a>.

  *Repebodies* already have an advantage over antibodies in the design of novel binders for targets, by being animal-independent. Expression in *E. coli* also vastly simplifies production and purification. However, the diversity generated by artificial mutagenesis and selection is still limited in comparison to the diversity of naturally animal-generated VLRs and antibodies. Thus, while already promising, *Repebody* development has room for improvement in both diversity generation and selection throughput.

  In our project, we focused on improving these limitations. We employed an *in vivo* LRRV mutation system by applying [retron-based mutagenesis](/freiburg/description/#h3) inside living cells to enhance diversity generation. To accelerate binder discovery, we use a [high throughput selection system](/freiburg/description/#h4). 
  Finally, to demonstrate the practical value of our engineered *Repebodies*, we applied them in [standard lab assays](/freiburg/results/#h-5) and extended their application to [targeted protein degradation](/freiburg/description/#h5) in mammalian cells.

## Retrons {#h3}
A key challenge in synthetic biology that we are confronting is generating targeted, **confined** mutations, instead of relying on a global, uncontrolled and stochastic mutation rate. Some natural systems address this problem, of creating large amounts of variants of a single, functional gene. For example vertebrates create enormous diversity in their immune receptors through complex multi-enzyme systems, however for this reason among others, transposing this system into *Escherichia coli* or another prokaryotic cell would be too complex.

We want something simpler.  A stand-alone system that exploits the benefits of *E. coli* as a genetically-tractable, fast growing, experimental workhorse.

Since early on in the project, we were motivated to design a platform to create confined variability within specific regions of a consensus sequence, mimicking the results of immune system processes, but using prokaryote-friendly machinery.

Conceptually this meant maintaining conserved structural sites, while allowing delimitated regions to vary between individual bacteria. For scaffolds such as *Repebodies*, composed of repeating modular motifs as long as a controllable system for site-specific mutagenesis can be found there is potential that by targeting a repeating sequence a scalable mechanism to generate large combinatorial libraries becomes possible.

### *Repebodies* and ssDNA recombineering {#h3-1}
Our initial approach was inspired by modular immune proteins like variable lymphocyte receptors (VLRs), and related *Repebody*-like structures. These repeating motifs are attractive because substituting individual repeat elements theoretically allows combinatorial tuning of binding pockets and recognition surfaces. However, we needed to figure out how to implement such targeted substitutions efficiently in *E. coli*.
This led us to shortly explore ssDNA recombineering, a well-established technique for introducing mutations in prokaryotic genomes. In this system, short single-stranded DNA (ssDNA) oligonucleotides act as donor molecules that are aligned with transient ssDNA regions generated during replication, particularly on the lagging strand. With the help of single-strand annealing proteins (SSAPs) and strain-level optimizations such as mismatch repair knockouts or nuclease deletions, these oligos can integrate into the bacterial genome <a class="ref" href=”#retref1”>[24, </a><a class="ref" href=”#retref2”>25]</a>.
While promising, the technology showed several limitations. Most notably, it required the repeated external delivery of donor oligos, typically by electroporation, followed by growth cycles, before new rounds of mutagenesis could occur. This makes it impractical for generating scalable libraries. Moreover, although sequencing studies have demonstrated the success for nanobody diversification using this approach, its dependency on resupplying donors limits its appeal for an in vivo system intended to produce diversity autonomously <a class="ref" href=”#retref3”>[26, </a><a class="ref" href=”#retref1”>24]</a>.


### The rationale for retrons {#h3-2}
From this point, we asked ourselves: 
Could an in vivo system generate its own donor DNA continuously, without the need for external oligos?
This question brought us to retrons, which are naturally occurring elements found in certain bacteria. Retrons consist of two components: a non-coding RNA and a retron-specific reverse transcriptase (RT). The non-coding RNA folds into a secondary structure that self-primes reverse transcription. The retron RT then transcribes a portion of this RNA into DNA, forming a unique branched RNA–DNA hybrid, known as msDNA. Importantly, the DNA arm of this hybrid can serve as a donor molecule for recombineering, just like externally supplied single-stranded (ss)DNA <a class="ref" href=”#retref5”>[27, </a><a class="ref" href=”#retref7”>28]</a>.

{{< figure 
  src="https://static.igem.wiki/teams/5672/figures/retrons/retron-background.svg" 
  alt="Schematic pathway from ncRNA coding sequence to retron-expressed ssDNA" 
  caption="**Figure 4**: Schematic pathway from ncRNA coding sequence to retron-expressed ssDNA. Initially, the ncRNA is transcribed by a RNA polymerase, and quickly folds into the secondary structure shown. The reverse transcriptase expressed as part of the retron cassette binds to the double-stranded region at the termini, and begins reverse transcription of the ncRNA. This continues until a particular recognition sequence is reached, resulting in the ssDNA encoded by the retron being produced."
>}}

We realized that if we replaced the msd sequence with our own designed sequence, retrons could provide a continuous intracellular supply of ssDNA donors. This would confine diversity to our regions of interest while avoiding the practical limitations of electroporation-based ssDNA recombineering. In principle, a single retron donor could interact with multiple copies of our highly similar LRRV modules. By using *n* different retrons, we generate a combinatorial variability space of n<sup>4</sup> different *Repebodies*, since our *Repebody* has four retron-accessible repeats <a class="ref" href=”#retref5”>[27, </a><a class="ref" href=”#retret7”>28]</a>.

{{< figure 
  src="https://static.igem.wiki/teams/5672/figures/retrons/creation-of-variation2b.svg" 
  alt="Illustration of the retron integration loop." 
  caption="**Figure 5**: Illustration of the retron integration loop. If a retron ssDNA integrates into the lagging strand of the gene of interest, it leads to a base-pair mismatch, consisting of the original sequence, as well as the recombined sequence. After another DNA replication, this leads to one fully mutated copy of the gene of interest, as well as one which remains unchanged. This cycle may begin at any DNA replication, and two may occur in parallel."
>}}

{{< figure 
  src="https://static.igem.wiki/teams/5672/figures/retrons/combinatorics.svg" 
  alt="Illustration of the retron integration loop." 
  caption="**Figure 6**: Combinatorial recombination. Due to the repetitive nature of the *Repebody*, there is no particular preference for which repeat is mutated at any given time by our retrons. This allows for combinatorial recombination of the *Repebody* repeats, drastically increasing the number of possible *Repebodies* generated by this approach."
>}}


### Designing our retron system {#h3-3}
When designing our retron architecture, we evaluated recent retron tools described in the literature, including sophisticated multiplex retron libraries <a class="ref" href=”#retref9”>[29, </a><a class="ref" href=”#retref10”>30]</a>. Although these approaches offered high throughput, at this stage we focused on testing two donor cassettes in parallel to validate the system before scaling it up further.
We chose to work with the plasmid pMS366, which was deposited to Addgene (Plasmid #182131) and is described as a streamlined retron-recombineering vector <a class="ref" href=”#retref10”>[30]</a>. Several features made it attractive:
It encodes CspRecT, a specialized recombinase that requires lower expression levels than the more established SSAP lambda red beta recombinase, thereby reducing cellular stress.
Its recombinase expression is controlled by the pBAD promoter, which is inducible and less metabolically burdensome than stronger constitutive promoters, yielding faster bacterial growth.
It features a temperature-sensitive origin of replication (ori) that allows “curing” of the plasmid when cultures are shifted to high temperatures. This design provides an elegant way to switch off mutagenesis once diversity has been generated, so that further propagation occurs in a more stabilized genetic state.

#### Cloning strategy
One important technical consideration was where to place our custom retron RNA sequence. In pMS366, a multiple cloning site downstream of the RT and CspRecT gene offers accessibility. We deliberately chose this location, because positioning the retron RNA in close proximity to the origin of replication reduces competition between donor products and their own genetic template sequence. This could improve the efficiency of integration into our chosen target gene rather than into the retron locus itself <a class="ref" href=”#retref11”>[31]</a>.
This arrangement also helps to avoid a significant potential pitfall. In our case, *Repebody* modules are highly homologous sequences. Without careful design, donor DNA could recombine with other donor cassettes, creating a catastrophic “homogenization” feedback loop in which all designed cassettes converge into the same sequence. By [placing our retron in a position](/freiburg/plasmid-design/#pms) where it is more insulated from competing recombination, we reduce the risk of generating uniform populations rather than diverse ones.

### Conclusion - Why retrons matter for our project {#h3-4}
Retrons elegantly solve our initial problem of generating defined, scalable, and confined variability within a bacterial system. Unlike classical mutagenesis, which is random, and ssDNA recombineering, which is logistically intensive, retrons offer a continuous endogenous source of donor DNA. This enables programmability: the variability can be confined to specific regions of our target sequence, thus avoiding genome-wide mutagenesis.
For our project, this means that large libraries of [*Repebody*](/freiburg/description/#h2) variants can be generated autonomously inside *E. coli*, leveraging their natural growth dynamics to explore a vast combinatorial search space. With the benefits of switchable expression and curable plasmids, retrons provide both flexibility and control. This makes them a central part of our long-term strategy for engineering controllable self-creating binding protein libraries.


## Selection {#h4}
### BACTH {#h4-1}
  The Bacterial Adenylate Cyclase Two Hybrid (BACTH) system was developed in 1998 by Karimova et al. <a class="ref" href="#selection-ref1">[32]</a>. It is based on the reconstitution of the activity of a split adenylate cyclase and is used to detect protein-protein interactions. The BACTH system is capable of detecting the interaction between two cytoplasmic or inner membrane bound proteins <a class="ref" href="#selection-ref2">[33]</a>. 

  Adenylate cyclase catalyses the conversion of ATP to cyclic AMP (cAMP), an important second messenger not only in bacteria, but also in mammalian cells <a class="ref" href="#selection-ref3">[34]</a>. The BACTH system uses parts of the adenylate cyclase toxin from the bacterium *Bordetella pertussis*. In its natural context, after being secreted by *B. pertussis*, the toxin invades the mammalian host cell through a tunnel-forming hemolytic domain at its C-terminus. In the host, it binds to the mammalian protein calmodulin. The resulting conformational changes activate the catalytic properties of the adenylate cyclase. This leads to elevated intracellular cAMP levels in the invaded cell and disrupts many cellular signaling pathways <a class="ref" href="#selection-ref4">[35]</a>. 

  The BACTH system uses only the catalytic domain and the calmodulin-binding site of the adenylate cyclase. The hemolytic domain of the toxin is excluded. It was discovered that the catalytic and calmodulin binding sites, also called T25 and T18 respectively, can be separated into two inactive subunits, inactivating the adenylate cyclase. If both subunits are put in close proximity the enzymatic activity is restored. The BACTH system takes advantage of this by fusing the two subunits to proteins of interest. If the proteins, also called ‘prey’ and ‘bait’, interact, functional complementation occurs and the adenylate cyclase synthesizes cAMP from ATP <a class="ref" href="#selection-ref2">[33]</a>.

  In *E. coli*, cAMP can bind to the cAMP receptor protein (CRP), also known as catabolite activator protein (CAP). The cAMP-CRP complex can bind to specific DNA sequences and act as a transcription activator <a class="ref" href="#selection-ref3">[34]</a>. Among other processes, the cAMP-CRP complex can also activate the lactose and maltose operons, allowing for these sugars to be metabolized <a class="ref" href="#selection-ref2">[33]</a>. Therefore, one can monitor protein-protein interactions by assessing the ability of engineered *E. coli* cells, lacking their native adenylate cyclase, to metabolize sugars such as lactose or maltose.

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/bacth/two-hybrid-system.svg" 
  alt="BACTH-system" 
  caption="**Figure 7**: Functionality of the BACTH system: adenylate cyclase is split in two subunits preventing production of cAMP. Successful binding of pray to bait reconstitutes adenylate cyclase activity. Production of cAMP activates lac-operon dependent reporter gene.">}}

#### Protein interaction - reporter gene activation {#h4-1-1}
  In order to test whether two proteins interact, they are each fused to one of the subunits. These fusion proteins are introduced into an *E. coli* strain that lacks its endogenous adenylate cyclase. Such bacteria are unable to use lactose or maltose as an energy source, since cAMP is needed to express the necessary genes. If the proteins fused to the adenylate cyclase subunits interact, cAMP is produced, enabling the expression of proteins under control of the lactose or maltose operon. Different readout assays can be used to detect the activation of these operons <a class="ref" href="#selection-ref2">[33]</a>. 


#### Colony agar assays {#h4-1-2}
  The bacteria can be grown on MacConkey agar. MacConkey agar contains the pH-indicator neutral-red, which can detect pH-changes, caused by acidic byproducts of the lactose metabolism <a class="ref" href="#selection-ref5">[36]</a>. Pink-colored colonies indicate cAMP production and therefore that the proteins fused to the adenylate cyclase subunits are interacting, while off-white colonies suggest the opposite <a class="ref" href="#selection-ref2">[33, </a><a class="ref" href="#reselection-ref5">36]</a>. 
  An alternative to MacConkey agar is X-Gal. X-Gal can be cleaved by the beta-galactosidase, encoded by the lac-operon, into galactose and 4-chloro-3-bromoindigo <a class="ref" href="#selection-ref6">[37]</a>, which can self-dimerize to form a blue dye. Blue colonies indicate an interaction between the proteins fused to the adenylate cyclase subunits <a class=”ref” href="#selection-ref2">[33]</a>. 

#### Growth-based assays {#h4-1-3}
  Another readout confirming targeted protein interaction is the activation of the lactose or maltose operon. When bacteria are grown on minimal M63 agar supplemented only with lactose or maltose, survival depends on restored adenylate cyclase activity. If the fusion proteins interact, cAMP production enables operon expression, which allows the cells to metabolize the sugar and grow. In contrast, bacteria expressing non-interacting fusion proteins fail to generate cAMP and cannot survive under these conditions <a class="ref" href="#selection-ref2">[33]</a>.

#### Applicability {#h4-1-4}
  For the Concave toolbox we need a reliable and high-throughput selection system, capable of screening large libraries of various *Repebodies*, for the one with the desired target protein. This system would also need to function in life bacteria, as this would make sequencing of the selected *Repebody* significantly easier.
  The BACTH system might be suitable to be applied in the Concave toolbox. It functions *in vivo*, which means that the *Repebodies* in selected clones can easily be sequenced and produced. A growth based assay could especially be well suited to select single functional *Repebody*-target combinations from a large library. Finally, it may also be possible to adapt it to be high-throughput, using simple automation solutions. 
  Because of these characteristics, we decided to test the BACTH system on its applicability in at the Concave toolbox (see <a href="/freiburg/results/">results</a>, <a href="/freiburg/engineering/">engineering cycle</a> pages).

### Cell-Surface presentation {#h4-2}
#### Magnetic selection {#h4-2-1}
  We are also developing the magnetic selection system based on a publication by Aubrey et al. <a class="ref" href="#selection-ref7">[38]</a> The magnetic *E. coli* cells were designed by overexpressing a fusion construct of mCherry and ferritin. 
  Ferritin from *Pyroccocus Furiosus* is a homo-24-meric protein central to iron storage. Ferritins exist in all domains of life and are mainly used to prevent hydroxyl radical formation by shielding the iron from hydrogen peroxide and storing it in the less reactive Fe(III) form <a class="ref" href="#selection-ref9">[40]</a>. The subunits assemble into a hollow spherical structure, the center of which is used to store a ferrihydrite-like mineral core <a class="ref" href="#selection-ref8">[39]</a>. Each subunit contains an active centre which can oxidize Fe<sup>2+</sup> to Fe<sup>3+</sup>, using oxygen as the electron acceptor.
  By fusing each of the ferritin subunits to mCherry and overexpressing the resulting construct, the proteins aggregate and begin to degrade, leading to the formation of magnetic iron oxide inclusion bodies. <a class="ref" href="#selection-ref7">[38]</a>

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/surfacepresentation/ferritin1.svg" 
  alt="Basic structure of a VLR protein" 
  caption="**Figure 8**: Magnetic particle being pulled on by a magnet."
  >}}

  To implement a novel selection approach we plan to modify the magnetic *E. coli* described in this article by attaching the target antigen on their surface via a SpyTag/SpyCatcher-system. In turn, another strain of bacteria, expressing our randomized *Repebodies* on their surface, would be able to bind the target antigen, depending on their *Repebodies* binding affinity (see Fig. 9 below). 

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/surfacepresentation/surface-display.svg" 
  alt="Basic structure of a VLR protein" 
  caption="**Figure 9**: Only some of the *Repebodies* can bind the protein of interest (POI) attached to the magnetic bacteria">}}

  A mixture of magnetic bacteria presenting the target antigen and bacteria with a functional *Repebody* can then be pulled out of the culture using a magnet.

  {{< figure 
  src="https://static.igem.wiki/teams/5672/figures/surfacepresentation/magnetic-e-coli.svg" 
  alt="Basic structure of a VLR protein" 
  caption="**Figure 10**: Magnetic bacteria with attached *Repebody*-presenting bacteria forming a pellet under the influence of a magnetic field."
  >}}
  
  The *Repebody* presenting strain is then further selected from the mixture using antibiotic resistance. To select the optimal antigen-binding *Repebody*, we further assess  single colonies with our previously established assays. 


#### Cellulose-Gel selection {#h4-2-2}
  Developed in correspondence with Sebastian Cocioba, we planned this system as an alternative to magnetic selection in case the magnetic force exerted on the bacteria was too weak to efficiently separate them. 
  In this system, the target antigen is fused to a [cellulose binding domain (CBD)](https://parts.igem.org/Part:BBa_K4380000) from *Clostridium Thermocellum*, which then binds it to the fibres of a cellulose gel. 
  This cellulose gel can be produced from dissolved and reprecipitated cellulose from Schweizer’s reagent (tetraammine copper(II) hydroxide) <a class="ref" href="#selection-ref10">[41]</a>. After thorough washing, the gel can be treated with the CBD-target fusion construct and used as the stationary phase in cell chromatography, where the cells use the *Repebody* presented on their surface to bind to the gel.
  This method has the added advantage over magnetic selection, that the selection isn’t just qualitative. In this method, the stronger the binding strength, the slower the bacteria move through the column, meaning that later fractions bind stronger to the target antigen than previous fractions.


## Targeted protein degradation {#h5}

### Historical Background of Targeted Protein Degradation {#h5-1}
The development of therapeutic agents has traditionally focused on regulating protein activity. However, the efficacy of these approaches is highly limited to proteins with accessible enzymatic or binding domains. In 1999, the establishment of Targeted Protein Degradation (TPD) shifted the focus toward event-driven pharmacology. Instead of inhibiting protein function, TPD aims to leverage the cell's native quality control machinery to eliminate specific disease-associated proteins <a class="ref" href="#tpd-ref1">[42]</a>.
The mechanism underlying this concept is based on proteostasis. The term encompasses the network that governs protein synthesis, folding, transport, and degradation, which is essential for cellular vitality. In eukaryotic cells, there are two major interconnected pathways for degradation: the ubiquitin-proteasome system (UPS) and the autophagy-lysosomal pathway (ALP) <a class="ref" href="#tpd-ref2">[43]</a>.

### Ubiquitin–Proteasome System–Based Approaches {#h5-2}
The ubiquitin-proteasome system (UPS) mainly degrades short-lived, soluble proteins. This process is dictated by a sequential enzymatic cascade involving E1 (activating), E2 (conjugating), and E3 (ligase) enzymes, which culminates as polyubiquitination (Figure 11)<a class="ref" href="#tpd-ref1">[42]</a>. Early targeted protein degradation (TPD) approaches focused on utilizing the UPS system. First published methods like PROteolysis TArgeting Chimeras (PROTACs) are synthetic, heterobifunctional molecules composed of three parts: a ligand that binds to the target protein (protein of interest, POI), a ligand recruiting an E3 ubiquitin ligase, and a flexible linker that connects the two. By bringing the POI and the E3 ligase together, PROTACs induce ubiquitination and subsequent proteasomal degradation of the target protein. Their modular design allows different E3 ligases to be linked to diverse targets that lack traditional druggable sites. Moreover, they have proven to be highly effective in overcoming drug resistance caused by target mutations or overexpression. These features provide a new spectrum in drug discovery <a class="ref" href="#tpd-ref4">[45]</a>.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/background-tpd/proteasomaldegradation.svg"
alt="Protein degredation"
caption="**Figure 11:** Protein degradation via the ubiquitin-proteasome system (UPS). Proteins undergo ubiquitin-dependent degradation by a suite of three enzymes. E1 interacts with E2, and transfers the ubiquitin molecule to E2. E2 interacts with E3-binding substrate and transfers the ubiquitin molecule to the substrate. Repetition of these processes results in polyubiquitination of the substrate, which is subsequently degraded by the 26S proteasome. Adapted from Zhao, L. et al. (2022) <a class='ref' href='#overview-ref7'>[7]</a>."
>}}

Despite their therapeutic promises, they have high molecular weights (700-1000 Da), which can limit oral bioavailability and cell permeability <a class="ref" href="#tpd-ref5">[46]</a>. To resolve these issues, molecular glues (MGs) were developed. They stabilize the interaction between a ubiquitin ligase and a protein of interest (POI) without a linker (Figure 12) <a class="ref" href="#tpd-ref6">[47]</a>.  Although MGs offer a solution to the size problem, issues exist in designing them. This is because the binding interface between the two proteins was not pre-existing as in PROTACs, but emerges only when the glue is bound. Therefore, the binding energy arises from a ternary complex instead of binary binding, making the interface or induced structural rearrangement hard to predict computationally. Moreover, the limited repertoire of E3 ligases restricts the available chemical space for targeted degradation, reducing target specificity and ultimately hindering the development of UPS-based degraders for the majority of disease-associated proteins <a class="ref" href="#tpd-ref1">[42]</a>. These limitations demonstrate the necessity of alternatives to expand the applicability of TPD. As a result, strategies utilizing the autophagy-lysosomal pathway (ALP) were explored.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/background-tpd/typesoftpd.svg"
alt="PPROTAC and Molecular Glue"
caption="**Figure 12:** Schematic representation of PROTAC and Molecular Glue. a A PROTAC molecule consists of an E3 ligase-targeting ligand, a linker, and a POI-binding ligand. It simultaneously binds to the POI and the E3 ubiquitin ligase, and induces the polyubiquitination and degradation of the POI. b Molecular glue induces the interaction between a POI and an E3 ubiquitin ligase via binding to the E3 ubiquitin ligase, as illustrated, or the POI. Relative to PROTAC molecules, molecular glues do not have a linker and have a lower MW. Adapted from Adapted from Zhao, L. et al. (2022) <a class='ref' href='#overview-ref7'>[7]</a>."
>}}

### Autophagy–Lysosomal Pathway (ALP) {#h5-3}
The autophagy-lysosomal pathway (ALP) is responsible for the degradation of long-lived proteins, macromolecular complexes, and even damaged organelles. This system is essential for addressing proteinopathies that the proteasome cannot manage. The ALP encompasses three distinct modes: macroautophagy, microautophagy, and chaperone-mediated autophagy (CMA)(Figure 13) <a class="ref" href="#tpd-ref1">[42]</a>.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/background-tpd/typesofautophagy.svg"
alt="autophagy–lysosome pathway"
caption="**Figure 13:** Misfolded or aggregated proteins, damaged organelles, and intracellular pathogens, are removed by the autophagy–lysosome pathway. There are three different forms of autophagy: macroautophagy, microautophagy, and chaperone-mediated autophagy. Adapted from Adapted from Zhao, L. et al. (2022) <a class='ref' href='#overview-ref7'>[7]</a>."
>}}

The first ALP-based approach, lysosome-targeting chimeras (LYTACs), targets extracellular and membrane proteins via the endosome-lysosome pathway. These proteins represent approximately 40% of the encoded proteome and play key roles in many diseases. A LYTAC molecule works by simultaneously binding a protein of interest (POI) outside the cell and a cell-surface lysosome-targeting receptor (LTR). This creates a ternary complex that is then internalized through clathrin-mediated endocytosis, sending the POI to the lysosome for degradation <a class="ref" href="#tpd-ref3">[44]</a>. Beyond LYTACs, other lysosomal targeted proteins employing specialized scaffolds have also shown therapeutic potential. Examples include AbTACs (antibody-based PROTACs) <a class="ref" href="#tpd-ref7">[48]</a>, bispecific aptamer chimeras <a class="ref" href="#tpd-ref8">[49]</a>, and GlueTACs <a class="ref" href="#tpd-ref9">[50]</a>. Furthermore, strategies that recruit the autophagy machinery have proven effective in targeting diverse proteins. These include: AUTAC (autophagy-targeting chimera) <a class="ref" href="#tpd-ref10">[51]</a>, ATTEC (autophagosome tethering compound) <a class="ref" href="#tpd-ref11">[52]</a>, AUTOTAC (p62-mediated degradation) <a class="ref" href="#tpd-ref12">[53]</a>, and CMA-based degraders  <a class="ref" href="#tpd-ref13">[54]</a>. Nevertheless, these peptide-based degraders still face significant burdens regarding stability and intracellular delivery efficiency.

### The Nanobody-based P62 Degradation Factory (PDF-Bin) {#h5-4}
To overcome the size constraints of full antibodies and the pathway limitations of small-molecule TPDs, researchers further explored p62-induced degradation. p62 is a multifunctional adaptor protein that plays a central role in selective autophagy. It acts as a scaffold, linking polyubiquitinated proteins to the autophagic machinery, and therefore, bridging autophagy to the ubiquitin-proteasome system (UPS) <a class="ref" href="#tpd-ref14">[55]</a>. Using the highly modular bispecific nanobodies, the PDF-Bin system comprises a nanobody against p62 and a nanobody against the POI (Figure 14).  This approach is capable of dynamically engaging multiple degradation pathways and reduces reliance on any single E3 ligase or LTR route while enabling the targeting of complex and elusive proteins <a class="ref" href="#tpd-ref15">[56]</a>.

{{< figure
src="https://static.igem.wiki/teams/5672/figures/background-tpd/chimera.svg"
alt="PDF-Bin construct"
caption="**Figure 14:** Demonstration of PDF-Bin construct. The PDF-Bin system compromises a nanobody against p62 and a nanobody against the PO1. Upon binding, the construct undergoes p62-induced degradation. Adapted from Jia, W et al. (2024) <a class='ref' href='#tpd-ref15'>[56]</a>."
>}}

### Tackling the challenges - Our project {#h5-5}
Advancements in TPD have demonstrated the transformative potential of event-driven pharmacology in addressing real-world disease challenges—particularly in areas where traditional inhibitors have failed. Nevertheless, issues regarding bioavailability, accessibility, and flexibility while maintaining affinity and sensitivity must still be resolved for TPD to achieve its full therapeutic potential. Therefore, in our iGEM project, we address these challenges by using *Repebodies* as modular binding domains to guide targeted protein degradation (TPD) in mammalian cells. This design aims to improve degradation specificity, increase intracellular accessibility, and expand the toolkit for programmable protein-based therapeutics.


## Implementation  {#h6}
### The idea {#h6-1}
  Now the question stands: What do we envision Concave to be?
  Concave is supposed to be an evolution of conventional antibodies. We intend it to be a reliable alternative to antibodies that is not only more ethical and sustainable, but also allows researchers access to a cheaper and more accessible protein binder, with their desired specifications. The Concave toolbox is supposed to also allow smaller companies and academic labs to develop their own *Repebodies*. For that application it would need to incorporate every part needed:


  1. The toolbox needs a custom [*E. coli* strain](/freiburg/description/#h6-3) with all required mutations. This is not limited to mutations in the genome, to enable the functionality of the mutation and selection system, but also an integrated *Repebody*, for ease of selection, although this is not strictly necessary.  
  2. The ssDNA-optimized-*Repebody* ([BBa_25IQCJ3B](https://registry.igem.org/parts/bba-25iqcj3b)) gene itself, ideally included in the strains genome to ensure that every bacteria has only one *Repebody* gene. Thus the selection of the bacteria with the best *Repebody* and the purification of it is simplified. Alternatively, a plasmid with the *Repebody* gene can be introduced into the bacteria.
  3. [Plasmids with multiple retron cassettes](/freiburg/plasmid-design/#pms), for the production of the mutating ssDNAs. Multiple plasmids with retrons cassettes, causing different types of mutations (e.g. a cassette that mostly encodes for hydrophilic amino acids), can be included.  
  4. All parts of the selection system, that would be required in addition to the custom strain. This could include a second custom strain or additional plasmids.

  The Concave toolbox could either be used by research labs to create their own custom *Repebodies*, or by companies specialized on developing a vast array of different *Repebodies*. 
  We also wanted to test a pre-existing application using *Repebodies*, targeted protein degradation (TPD). This approach involves using a molecule possessing an affinity for a target and for proteins involved in protein degradation. The basic principle is that this bispecific-molecule would connect a target to the degradation machinery of a cell, causing it to selectively be degraded <a class=”ref” href="#overview-ref7">[7]</a>. We intended to employ this principle by using the *Repebody* as the component of the bispecific molecule binding the target, mCherry.

### Where we are at {#h6-2}
  We managed to assemble the mCherry-binding-*Repebody* ([BBa_25X0LA8K](https://registry.igem.org/parts/bba-25x0la8k)), as well as a *Repebody*, which is optimized to be mutated by single-stranded DNA pieces ([BBa_25IQCJ3B](https://registry.igem.org/parts/bba-25iqcj3b)). We have proven both *Repebodies* to be capable of specifically binding mCherry, while not interacting with eGFP (see [results page](/freiburg/results/#h2)). 
  Despite not directly proving mutation of our *Repebody*, we developed a robust approach on how to troubleshoot and improve the proof of concept (see [results page](/freiburg/results/#h3)). 
  We also explored different selection systems. In the case of the [BACTH system](/freiburg/results/#h4), we showed that it is capable of detecting the interaction between a *Repebody* and its specific target. 
  On the [TPD side](/freiburg/results/#h5), we have successfully shown expression of our target proteins and the degrader construct containing the *Repebody* in mammalian cells (HeLa and U2OS). For a more detailed breakdown of our results have a look at our [results page](/freiburg/results). Visit our [engineering success](/freiburg/engineering) page to see how we got our results.

### What’s missing? {#h6-3}
  We managed to lay the foundation for a complete toolbox that allows for the creation, selection and application of *Repebodies*. The Concave toolbox however is not finished yet. Critical components are still missing. The implementation of the *Repebody*, mutation and selection system were impossible, due to the time constraints we experienced. We would also need to characterize the mutation of the *Repebodies* further, to give more solid predictions on how large the potential library would be and how long it would take to develop a custom *Repebody*. Furthermore, the selection systems would need optimization and refinement. They were not tested in conjunction with the mutation system, so we couldn’t explore their limitations.
  All parts would need to be assembled into a system of plasmids, including the *Repebody* and at least parts of the selection system on an integrative plasmid, to guarantee only one *Repebody* species per bacterial cell. Finally, an *E. coli* strain with all necessary mutations, required by the mutation and selection system (e.g. cya<sup>-</sup>, recJ<sup>-</sup>, exoI<sup>-</sup>) needs to be engineered. 
  Unfortunately, we fell short of confirming degradation using the *Repebody*, as the complex nature of mammalian cell expression and behavior has resulted in several experimental challenges that must be addressed through iterative refinements regarding the design and execution of the experiments.
  Only if all these parts are successfully built and functional, the Concave toolbox can be considered finished. 
 



## Outlook {#h7}
### Mutation system {#h7-0}
  To fix the problems with the mutation system we have encountered, a more established system for retron mutation, keeping the plasmid architecture intact, while only changing the ssDNA-donor sequence, should be employed.

### Artifical intelligence {#h7-1}
  When thinking about implementing AI in our project, the general idea was to use it to generate or optimize *Repebody* sequences. To develop a more targeted approach to the topic, we contacted [Dr. Gabriel Kalweit](/freiburg/human-practices/#ihp), whose research background in bioinformatics includes the generation of antibody sequences. There are advantages and disadvantages to *Repebodies* compared to antibodies when working with AI. 
  On one hand, there is no large database for *Repebodies* to train the AI. On the other hand, the number of variables and subsequently the number of possible sequences is significantly lower. There are different approaches, one of which seems well suited for our project, because a pre-existing database is not required. 
  Instead, the sequences would be generated by constructing a physical model through fixed sequence blocks. By implementing this AI pipeline, we could generate *Repebody*-diversity more efficiently. Instead of creating random variants and subsequently selecting promising candidates, the AI could directly propose viable sequences specific to a given target. These could then be synthesized and experimentally validated, therefore skipping the step of generating diversity via *in-vivo* mutation.


### Applications {#h7-2}
  The *Repebodies* chemical and biological properties make them viable to be used in many different applications in analytics, diagnostics and therapeutics.

#### Analytics {#h7-3}
  As a part of our project we already developed a possible application of *Repebodies* for analytical purposes. Targeted protein degradation with a *Repebody* could be used to study the functions of proteins in live cells, by degrading them. From the resulting reaction of the cell the protein's function could be deduced. 
  But other applications are possible. During the BACTH assays we managed to prove that domains and even proteins can be fused N- and C-terminally to the *Repebody* without impeding its functionality. This opens the possibility to replace antibodies in protein analysis assays such as western blots or ELISA, since common reporters, such as HRP or fluorophors, could be fused to a *Repebody*. 


#### Diagnostics {#h7-4}
  Instead of detecting certain proteins of interest for analytical purposes, it is also possible to use them for diagnosing diseases.The targeted protein could be spike proteins of viruses, certain antibodies or other pathogen associated molecules. The Concave toolbox could make development of such diagnostics assays easier and more accessible.

#### Therapeutics {#h7-5}
  Targeted Protein Degradation with *Repebodies* could not only be used for analytical applications, but also therapeutics. With the right delivery system, TPD could degrade for example viral proteins in human cells and thereby act as an antiviral drug. 
  [Prof. Schäfer](/freiburg/human-practices/#ihp) also gave us the idea that you could potentially use *Repebodies* as a clotting agent, by allowing them to accumulate in place, where bleeding occurs. 
  The unique binding properties of *Repebodies* also make them exceptionally interesting for combating cancer. [Prof. Römer](/freiburg/human-practices/#ihp) told us that detecting specific glyco-motives could help identify cancerous cells. The ability of *Repebodies* to detect those, opens the possibility to use them as markers to enable the body's immune system to detect transformed cells more easily. There already exist multiple *Repebodies* that can detect certain types of cancer. The Concave toolbox could make research in this direction significantly easier.



## References {#re}
<span class="references">

[1] <a class="ref" name="overview-ref1"></a> Palma, J., Tokarz-Deptuła, B., Deptuła, J., & Deptuła, W. (2018). Natural antibodies – facts known and unknown. *Central European Journal of Immunology, 43*(4), 466–475. [https://doi.org/10.5114/ceji.2018.81354](https://doi.org/10.5114/ceji.2018.81354)

[2] <a class="ref" name="overview-ref2"></a> Fraunhofer-Gesellschaft. (2021, February). *Top speed antibody development*. Fraunhofer. [https://www.fraunhofer.de/en/press/research-news/2021/february-2021/top-speed-antibody-development.html](https://www.fraunhofer.de/en/press/research-news/2021/february-2021/top-speed-antibody-development.html), retrieved on: 07.09.2025.

[3] <a class="ref" name="overview-ref3"></a> Roche. (n.d.). *Antibody development: From discovery to therapeutic application*. Roche. [https://www.roche.com/stories/antibody-development](https://www.roche.com/stories/antibody-development), retrieved on: 07.09.2025.

[4] <a class="ref" name="overview-ref4"></a> MBL. (n.d.). *Antibody development technology: Strengths of MBL*. MBL. [https://www.mblbio.com/e/<wbr>company/strengths/<wbr>antibody_development_technology02.html](https://www.mblbio.com/e/company/strengths/antibody_development_technology02.html), retrieved on: 07.09.2025.

[5] <a class="ref" name="overview-ref5"></a> Zhou, Y., Zhang, Y., & Xu, W. (2023). Antibody engineering for infectious diseases: Advances and prospects. *mAbs, 15*(1), 2273018. https://doi.org/10.1080/19420862.2023.2273018

[6] <a class="ref" name="overview-ref6"></a> Lee, S.-C., Park, K., Han, J., Lee, J.-J., Kim, H. J., Hong, S., Heu, W., Kim, Y. J., Ha, J.-S., Lee, S.-G., Cheong, H.-K., Jeon, Y. H., Kim, D., & Kim, H.-S. (2012). Design of a binding scaffold based on variable lymphocyte receptors of jawless vertebrates by module engineering. *Proceedings of the National Academy of Sciences of the United States of America, 109*(9), 3299–3304. https://doi.org/10.1073/pnas.1113193109

[7] <a class="ref" name="overview-ref7"></a>Zhao, L., Zhao, J., Zhong, K., Tong, A., & Jia, D. (2022). Targeted protein degradation: Mechanisms, strategies and application. Signal Transduction and Targeted Therapy, 7, 113. https://doi.org/10.1038/s41392-022-00966-4

[8] <a class="ref" name="repebodies-ref1"></a> Alder, M. N., Rogozin, I. B., Iyer, L. M., Glazko, G. V., Cooper, M. D., & Pancer, Z. (2005). Diversity and Function of Adaptive Immune Receptors in a Jawless Vertebrate. Science, 310(5756), 1970–1973. https://doi.org/10.1126/science.1119420

[9] <a class="ref" name="repebodies-ref2"></a> Herrin, B. R., Alder, M. N., Roux, K. H., Sina, C., Ehrhardt, G. R. A., Boydston, J. A., Turnbough, C. L., & Cooper, M. D. (2008). Structure and specificity of lamprey monoclonal antibodies. Proceedings of the National Academy of Sciences, 105(6), 2040–2045. https://doi.org/10.1073/pnas.0711619105

[10] <a class="ref" name="repebodies-ref3"></a> Bella, J., Hindle, K. L., McEwan, P. A., & Lovell, S. C. (2008). The leucine-rich repeat structure. Cellular and Molecular Life Sciences, 65(15), 2307–2333. https://doi.org/10.1007/s00018-008-8019-0

[11] <a class="ref" name="repebodies-ref4"></a> Waters, E. A., & Shusta, E. V. (2018). The variable lymphocyte receptor as an antibody alternative. Current Opinion in Biotechnology, 52, 74–79. https://doi.org/10.1016/j.copbio.2018.02.016

[12] <a class="ref" name="repebodies-ref5"></a> Han, B. W., Herrin, B. R., Cooper, M. D., & Wilson, I. A. (2008). Antigen Recognition by Variable Lymphocyte Receptors. Science, 321(5897), 1834–1837. https://doi.org/10.1126/science.1162484

[13] <a class="ref" name="repebodies-ref6"></a> Velikovsky, C. A., Deng, L., Tasumi, S., Iyer, L. M., Kerzic, M. C., Aravind, L., Pancer, Z., & Mariuzza, R. A. (2009). Structure of a lamprey variable lymphocyte receptor in complex with a protein antigen. Nature Structural & Molecular Biology, 16(7), 725–730. https://doi.org/10.1038/nsmb.1619

[14] <a class="ref" name="repebodies-ref7"></a> Bassing, C. H., Swat, W., & Alt, F. W. (2002). The Mechanism and Regulation of Chromosomal V(D)J Recombination. Cell, 109(2), S45–S55. https://doi.org/10.1016/S0092-8674(02)00675-X

[15] <a class="ref" name="repebodies-ref8"></a> Nagawa, F., Kishishita, N., Shimizu, K., Hirose, S., Miyoshi, M., Nezu, J., Nishimura, T., Nishizumi, H., Takahashi, Y., Hashimoto, S., Takeuchi, M., Miyajima, A., Takemori, T., Otsuka, A. J., & Sakano, H. (2007). Antigen-receptor genes of the agnathan lamprey are assembled by a process involving copy choice. Nature Immunology, 8(2), 206–213. https://doi.org/10.1038/ni1419

[16] <a class="ref" name="repebodies-ref9"></a> Boehm, T., McCurley, N., Sutoh, Y., Schorpp, M., Kasahara, M., & Cooper, M. D. (2012). VLR-based adaptive immunity. Annual Review of Immunology, 30, 203–220. https://doi.org/10.1146/annurev-immunol-020711-075038

[17] <a class="ref" name="repebodies-ref10"></a> Das, S., Boehm, T., Holland, S. J., Rast, J. P., Fontenla-Iglesias, F., Morimoto, R., Valadez, J. G., Heimroth, R. D., Hirano, M., & Cooper, M. D. (2023). Evolution of two distinct variable lymphocyte receptors in lampreys: VLRD and VLRE. Cell Reports, 42(8), 112933. https://doi.org/10.1016/j.celrep.2023.112933

[18] <a class="ref" name="repebodies-ref11"></a> Bela-ong, D. B., Kim, J., Thompson, K. D., & Jung, T. S. (2024). Leveraging the biotechnological promise of the hagfish variable lymphocyte receptors: Tools for aquatic microbial diseases. Fish & Shellfish Immunology, 150, 109565. https://doi.org/10.1016/j.fsi.2024.109565

[19] <a class="ref" name="repebodies-ref12"></a> McKitrick, T. R., Goth, C. K., Rosenberg, C. S., Nakahara, H., Heimburg-Molinaro, J., McQuillan, A. M., Falco, R., Rivers, N. J., Herrin, B. R., Cooper, M. D., & Cummings, R. D. (2020). Development of smart anti-glycan reagents using immunized lampreys. Communications Biology, 3(1), 91. https://doi.org/10.1038/s42003-020-0819-2

[20] <a class="ref" name="repebodies-ref13"></a> Appelt, E. A., Thoden, J. B., Dancy, C., Bachmeier, H. D., Gehrke, S. A., Staffenson, M. A., Rayment, I., Katt, M. E., Holden, H. M., & Shusta, E. V. (2025). A method for facile production of variable lymphocyte receptors using SHuffle Escherichia coli. Biotechnology Progress, 41(3), e3530. https://doi.org/10.1002/btpr.3530

[21] <a class="ref" name="repebodies-ref14"></a> Lee, S.-C., Park, K., Han, J., Lee, J., Kim, H. J., Hong, S., Heu, W., Kim, Y. J., Ha, J.-S., Lee, S.-G., Cheong, H.-K., Jeon, Y. H., Kim, D., & Kim, H.-S. (2012). Design of a binding scaffold based on variable lymphocyte receptors of jawless vertebrates by module engineering. Proceedings of the National Academy of Sciences, 109(9), 3299–3304. https://doi.org/10.1073/pnas.1113193109 <!-- doubled with #6 -->

[22] <a class="ref" name="repebodies-ref15"></a> Marino, M., Braun, L., Cossart, P., & Ghosh, P. (1999). Structure of the InlB Leucine-Rich Repeats, a Domain that Triggers Host Cell Invasion by the Bacterial Pathogen L. monocytogenes. Molecular Cell, 4(6), 1063–1072. https://doi.org/10.1016/S1097-2765(00)80234-8

[23] <a class="ref" name="repebodies-ref16"></a> Seo, H.-D., Lee, J., Kim, Y. J., Hantschel, O., Lee, S.-G., & Kim, H.-S. (2017). Alkaline phosphatase-fused *Repebody* as a new format of immuno-reagent for an immunoassay. Analytica Chimica Acta, 950, 184–191. https://doi.org/10.1016/j.aca.2016.11.013

[24] <a class="ref" name=”retref1”></a> Higgins, S. A., Ouonkap, S. V. Y., & Savage, D. F. (2017a). Rapid and Programmable Protein Mutagenesis Using Plasmid Recombineering. ACS Synthetic Biology, 6(10), 1825–1833. https://doi.org/10.1021/acssynbio.7b00112

[25] <a class="ref" name=”retref2”></a> Caldwell, B. J., & Bell, C. E. (2019). Structure and mechanism of the Red recombination system of bacteriophage λ. Progress in Biophysics and Molecular Biology, 147, 33–46. https://doi.org/10.1016/j.pbiomolbio.2019.03.005

[26] <a class="ref" name=”retref3”></a> Al-ramahi, Y., Nyerges, A., Margolles, Y., Cerdán, L., Ferenc, G., Pál, C., Fernández, L. Á., & de Lorenzo, V. (2021). ssDNA recombineering boosts in vivo evolution of nanobodies displayed on bacterial surfaces. Communications Biology, 4(1), 1169. https://doi.org/10.1038/s42003-021-02702-0

[27] <a class="ref" name=”retref5”></a> Zheng, X., Xing, X.-H., & Zhang, C. (2017). Targeted mutagenesis: A sniper-like diversity generator in microbial engineering. Synthetic and Systems Biotechnology, 2(2), 75–86. https://doi.org/10.1016/j.synbio.2017.07.001

[28] <a class="ref" name=”retref7”></a> Simon, A. J., Ellington, A. D., & Finkelstein, I. J. (2019). Retrons and their applications in genome engineering. Nucleic Acids Research, 47(21), 11007–11019. https://doi.org/10.1093/nar/gkz865

[29] <a class="ref" name=”retref9”></a> González-Delgado, A., Lopez, S. C., Rojas-Montero, M., Fishman, C. B., & Shipman, S. L. (2024). Simultaneous multi-site editing of individual genomes using retron arrays. Nature Chemical Biology, 20(11), 1482–1492. https://doi.org/10.1038/s41589-024-01665-7

[30] <a class="ref" name=”retref10”></a> Schubert, M. G., Goodman, D. B., Wannier, T. M., Kaur, D., Farzadfard, F., Lu, T. K., Shipman, S. L., & Church, G. M. (2021). High-throughput functional variant screens via in vivo production of single-stranded DNA. Proceedings of the National Academy of Sciences, 118(18), e2018181118. https://doi.org/10.1073/pnas.2018181118

[31] <a class="ref" name=”retref11”></a> Ni, Y., Wang, Y., Shi, X., Yu, F., Ruan, Q., Tian, N., He, J., & Wang, X. (2024). Reducing competition between msd and genomic DNA improves retron editing efficiency. EMBO Reports, 25(12), 5316–5330. https://doi.org/10.1038/s44319-024-00311-6

[32] <a class="ref" name="selection-ref1"></a> Karimova, G., Pidoux, J., Ullmann, A., & Ladant, D. (1998). A bacterial two-hybrid system based on a reconstituted signal transduction pathway. Proceedings of the National Academy of Sciences, 95(10), 5752–5756. https://doi.org/10.1073/pnas.95.10.5752

[33] <a class="ref" name="selection-ref2"></a> Battesti, A., & Bouveret, E. (2012). The bacterial two-hybrid system based on adenylate cyclase reconstitution in Escherichia coli. Methods, 58(4), 325–334. https://doi.org/10.1016/j.ymeth.2012.07.018 

[34] <a class="ref" name="selection-ref3"></a> Gancedo, J. (2013). Biological roles of cAMP: variations on a theme in the different kingdoms of life. Biological Reviews, 88(3), 645-668. https://doi.org/10.1111/brv.12020

[35] <a class="ref" name="selection-ref4"></a> Carbonetti, N. H. (2010). Pertussis toxin and adenylate cyclase toxin: Key virulence factors of Bordetella pertussis and cell biology tools. Future Microbiology, 5(3), 455–469. https://doi.org/10.2217/fmb.09.133

[36] <a class="ref" name="selection-ref5"></a> Jung, B., & Hoilat, G. J. (2022). MacConkey Medium. In StatPearls. StatPearls Publishing. https://www.ncbi.nlm.nih.gov/books/NBK557394/

[37] <a class="ref" name="selection-ref6"></a> X-Gal 1 g | Buy Online | Thermo ScientificTM | thermofisher.com. (n.d.). https://www.thermofisher.com/order/catalog/product/de/en/R0404

[38] <a class="ref" name="selection-ref7"></a> Mary Aubry, Wei-An Wang, Yohan Guyodo, Eugénia Delacou, Jean-Michel Guigner, Olivier Espeli, Alice Lebreton, François Guyot, and Zoher Gueroui. Engineering *E. coli* for Magnetic Control and the Spatial Localization of Functions. ACS Synthetic Biology 2020 9 (11), 3030-3041. https://doi.org/10.1021/acssynbio.0c00286 

[39] <a class="ref" name="selection-ref8"></a> Honarmand Ebrahimi, K., Hagedoorn, PL., Jongejan, J.A. et al. Catalysis of iron core formation in Pyrococcus furiosus ferritin. J Biol Inorg Chem 14, 1265–1274 (2009). https://doi.org/10.1007/s00775-009-0571-z

[40] <a class="ref" name="selection-ref9"></a> Bai, L., Xie, T., Hu, Q. et al. Genome-wide comparison of ferritin family from Archaea, Bacteria, Eukarya, and Viruses: its distribution, characteristic motif, and phylogenetic relationship. Sci Nat 102, 64 (2015). https://doi.org/10.1007/s00114-015-1314-3

[41] <a class="ref" name="selection-ref10"></a> Yasmin J. Dias, Alexander Kolbasov, Suman Sinha-Ray, Behnam Pourdeyhimi, Alexander L. Yarin. Theoretical and experimental study of dissolution mechanism of cellulose. Journal of Molecular Liquids, Volume 312, 2020, 113450, ISSN 0167-7322, https://doi.org/10.1016/j.molliq.2020.113450.

[42] <a class="ref" name="tpd-ref1"></a> Zhao, L., Zhao, J., Zhong, K. et al. Targeted protein degradation: mechanisms, strategies and application. Sig Transduct Target Ther 7, 113 (2022). https://doi.org/10.1038/s41392-022-00966-4 <!-- doubled with #7 -->

[43] <a class="ref" name="tpd-ref2"></a> Shukla, M., Narayan, M. Proteostasis and Its Role in Disease Development. Cell Biochem Biophys 83, 1725–1741 (2025). https://doi.org/10.1007/s12013-024-01581-6

[44] <a class="ref" name="tpd-ref3"></a> Banik, S.M., Pedram, K., Wisnovsky, S. et al. Lysosome-targeting chimaeras for degradation of extracellular proteins. Nature 584, 291–297 (2020). https://doi.org/10.1038/s41586-020-2545-9

[45] <a class="ref" name="tpd-ref4"></a> Wang, C., Zhang, Y., Chen, W. et al. New-generation advanced PROTACs as potential therapeutic agents in cancer therapy. Mol Cancer 23, 110 (2024). https://doi.org/10.1186/s12943-024-02024-9

[46] <a class="ref" name="tpd-ref5"></a>  Aishwarya L. Saraswat, Richa Vartak, Rehab Hegazy, Akanksha Patel, Ketan Patel, Drug delivery challenges and formulation aspects of proteolysis targeting chimera (PROTACs), Drug Discovery Today, Volume 28, Issue 1, 2023, 103387, ISSN 1359-6446, https://doi.org/10.1016/j.drudis.2022.103387.

[47] <a class="ref" name="tpd-ref6"></a> Stoeckli E. T. (2014). Protocadherins: not just neuron glue, more too!. Developmental cell, 30(6), 643–644. https://doi.org/10.1016/j.devcel.2014.09.008

[48] <a class="ref" name="tpd-ref7"></a> Cotton, A. D. et al. Development of antibody-based PROTACs for the degradation of the cell-surface immune checkpoint protein PD-L1. J. Am. Chem. Soc. 143,593–598 (2021). DOI: 10.1021/jacs.0c10008

[49] <a class="ref" name="tpd-ref8"></a> Miao, Y., Gao, Q., Mao, M., Zhang, C., Yang, L., Yang, Y., & Han, D. (2021). Bispecific Aptamer Chimeras Enable Targeted Protein Degradation on Cell Membranes. Angewandte Chemie (International ed. in English), 60(20), 11267–11271. https://doi.org/10.1002/anie.202102170

[50] <a class="ref" name="tpd-ref9"></a> Zhang, H., Han, Y., Yang, Y., Lin, F., Li, K., Kong, L., Liu, H., Dang, Y., Lin, J., & Chen, P. R. (2021). Covalently Engineered Nanobody Chimeras for Targeted Membrane Protein Degradation. Journal of the American Chemical Society, 143(40), 16377–16382. https://doi.org/10.1021/jacs.1c08521

[51] <a class="ref" name="tpd-ref10"></a>Takahashi, D., Moriyama, J., Nakamura, T., Miki, E., Takahashi, E., Sato, A., Akaike, T., Itto-Nakama, K., & Arimoto, H. (2019). AUTACs: Cargo-Specific Degraders Using Selective Autophagy. Molecular cell, 76(5), 797–810.e10. https://doi.org/10.1016/j.molcel.2019.09.009

[52] <a class="ref" name="tpd-ref11"></a> Li, Z., Zhu, C., Ding, Y., Fei, Y., & Lu, B. (2020). ATTEC: a potential new approach to target proteinopathies. Autophagy, 16(1), 185–187. https://doi.org/10.1080/15548627.2019.1688556

[53] <a class="ref" name="tpd-ref12"></a> Ji, C. H., Kim, H. Y., Lee, M. J., Heo, A. J., Park, D. Y., Lim, S., Shin, S., Ganipisetti, S., Yang, W. S., Jung, C. A., Kim, K. Y., Jeong, E. H., Park, S. H., Bin Kim, S., Lee, S. J., Na, J. E., Kang, J. I., Chi, H. M., Kim, H. T., Kim, Y. K., … Kwon, Y. T. (2022). The AUTOTAC chemical biology platform for targeted protein degradation via the autophagy-lysosome system. Nature communications, 13(1), 904. https://doi.org/10.1038/s41467-022-28520-4

[54] <a class="ref" name="tpd-ref13"></a> Fan, X., Jin, W. Y., Lu, J., Wang, J., & Wang, Y. T. (2014). Rapid and reversible knockdown of endogenous proteins by peptide-directed lysosomal degradation. Nature neuroscience, 17(3), 471–480.
https://doi.org/10.1038/nn.3637

[55] <a class="ref" name="tpd-ref14"></a> Cha-Molstad, H., Yu, J. E., Feng, Z., Lee, S. H., Kim, J. G., Yang, P., Han, B., Sung, K. W., Yoo, Y. D., Hwang, J., McGuire, T., Shim, S. M., Song, H. D., Ganipisetti, S., Wang, N., Jang, J. M., Lee, M. J., Kim, S. J., Lee, K. H., Hong, J. T., … Kim, B. Y. (2017). p62/SQSTM1/Sequestosome-1 is an N-recognin of the N-end rule pathway which modulates autophagosome biogenesis. Nature communications, 8(1), 102. https://doi.org/10.1038/s41467-017-00085-7

[56] <a class="ref" name="tpd-ref15"></a> Jia, W., Li, W., Li, Z. et al. An all-in-one targeted protein degradation platform guided by degradation condensates-bridging bi-specific nanobodies. Cell Res 34, 389–392 (2024). https://doi.org/10.1038/s41422-024-00942-3.

</span>