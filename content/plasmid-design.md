---
title: Plasmid Design 
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/plasmid.jpg'
omit_header_text: true
description: Exploring Innovative Concepts and Strategies.
sidecontent: true
sidebar: true
leftRocks: true
rightRocks: true
headerTitle: true
toc:
  - id: "h1"
    text: "Antimicrobial Peptide" 
    subpoints: 
    - id: "h1-1"
      text: "<em>P. aeruginosa</em>"
js: "plasmid-design.js"
---

<span style="font-size: 5vh">MAKE SURE ALL PLASMID NAMES ARE pIG-NUMBERS AND LINK TO THE PLASMID LIST!!!</span>


## Retrons

{{< plasmid-design id="iso" >}}
  {{< pd-carousel-item  
  Title="Backbone and resistance"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pCDFDuetIso"
  href="../" >}}
  The pCDFDuet1 backbone is a widely used lac-inducible expression plasmid that encodes two multiple cloning sites (MCS) for expression of two separate coding sequences. Using the CloDF13 origin of replication, it allows us to have a low copy number, and its streptomycin/spectinomycin resistance permits its use in combination with the retron plasmids (pMS366 derivatives), which have a chloramphenicol resistance. For this reason, we decided to use this backbone to insert our gene of interest for retron-mediated mutation.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="Redesign"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pCDFDuetIso"
  href="../" >}}
  To achieve an optimal mutation efficiency, we redesigned the vector as follows:
  One of the coding frames was moved next to the origin of replication (ORI). This is because the integration of ssDNA into a target gene is highly dependent on the direction of DNA replication relative to the DNA’s own reading direction. 
  In order to generate this construct, we deleted the second MCS from pCDFDuet1, a region starting before the second T7 promoter and ending before the plasmid’s only T7 terminator.  This region, extended to include the terminator, was then re-inserted between the ORI and the LacI terminator.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="Multiple Cloning Site & Operon Structure"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pCDFDuetIso"
  href="../" >}}
  The two operons of this plasmid both share a common structure, and are not particularly unique compared to a prototypical operon. Each operon contains a lactose controlled T7 promoter, followed by a ribosome binding site (RBS). Shortly after the RBS, each operon features a different multiple cloning site, in order to allow for selective insertion of new genetic material into each operon. Finally, each operon has a T7 terminator.
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}

{{< plasmid-design id="" >}}
This plasmid is missing one link
  {{< pd-carousel-item 
  Title="Backbone and resistance"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pMS366"
  href="../" >}}
  This plasmid is a low-copy, temperature sensitive backbone designed to allow retron-based recombineering. Since recombineering is not supposed to take place without regulation, the strict arabinose induction system is included in order to express the retron machinery. The low-copy pSC101 origin of replication is used for this plasmid, since it was determined <a class=”ref” href="#Ref1">[1]</a> that this is optimal for expressing the retron for recombineering. This ORI requires the Rep101 protein for copy number control, which denatures at around 37˚C, further drastically reducing the copy number of the plasmid. This plasmid is expressed in bMS.346 *E. coli* cells, in order to allow for optimal ssDNA and non-coding RNA (ncRNA) expression. 
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="araBAD promoter, AraC"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pMS366"
  href="../" >}}
  In the development of pMS366 by Schubert et al. <a class=”ref” href="#Ref1">[1]</a>, the araBAD expression system was chosen in order to express the retron cassette, consisting of the ncRNA, reverse transcriptase and single-strand annealing protein. According to their publication, this was done to enable tight control over the expression of the retron, both in repressing the editing system and in allowing for fine-grained control over its expression when desired <a class=”ref” href="#Ref1">[1]</a>. For our purposes, it also allows us to use an additional lac-induced expression system in parallel to this plasmid.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="ncRNA, RT and CspRecT"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pMS366"
  href="../" >}}
  The generation of ssDNA using retrons requires both a reverse transcriptase, as well as an appropriate non-coding RNA. The sequence containing the ncRNA and the reverse transcriptase was originally isolated from the wild-type Eco1 retron, also known as Ec86, from *E. coli* (Schubert et al. <a class=”ref” href="#Ref1">[1]</a>). This ncRNA was modified in order to mutate the cell’s RNA polymerase to be resistant against the antibiotic Rifampicin for the above paper. In order to increase recombineering efficiency, the single-strand annealing protein CspRecT is included, which helps in annealing single-stranded DNA molecules.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="pMS366-RiboJRet"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pMS366"
  href="../" >}}
  This variant of pMS366 was designed for two purposes. Firstly, to demonstrate the capability of the retron system to modify a specific DNA region. Secondly, to investigate the functionality of the RiboJ self-cleaving ribozyme and its effect on the retron ssDNA’s recombination compared to a plasmid without RiboJ. The retron ncRNA in this plasmid is designed to generate a ssDNA fragment that anneals to a known non-coding region close to the ORI. We used this sequence as a primer binding site for our qPCR readout to measure the strength of the retron recombineering system. (LINK to results?)
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item 
  Title="pMS366-double"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp" 
  Plasmid-name="pMS366"
  href="../" >}}
  In order to test the retron recombineering system against our gene of interest, we engineered a pMS366 derivative containing retron ncRNAs that target the *Repebody*'s repeat region. This allows us to exchange one repeat variant with another. Here, we introduced two different ncRNA sequences, each of which causes a mutation in the repeats and thereby generating  different *Repebody* variants. This particular setup is intended to demonstrate a key feature of our approach: the ability to introduce substantial variability into the *Repebody* by inserting a variable number of ncRNAs. With this we can create a vast library of possible *Repebodies*.  
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}

## *Repebody*

{{< plasmid-design id="srbexp" >}}
  This plasmid is missing some links
  {{< pd-carousel-item  
  Title="Backbone and Resistance, T7 promoter, T7 terminator, LacO, LacI, RBS"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pIG25-108"
  href="../" >}}
  This plasmid was created for the characterization of our ssDNA optimized mCherry-binding *Repebody* <!-- link to part registry -->. It was designed to inducibly express the ssDNA optimized *Repebody* along with a 6xHis-tag (<!-- link to composite part -->). For this, we used a pET303 bacterial expression backbone. It contains an AmpR gene, encoding for beta-lactamase, which confers resistance to ampicillin. This is used to select transformed bacteria in the lab. The gene of interest is expressed using a T7 promoter and terminator, transcribed by the T7 polymerase. It is regulated by the lactose controlled operon lacO, with the inhibitor protein being expressed by the gene lacI. The backbone also contains a ribosome binding site (RBS), needed for translation of the encoded protein We are expressing this plasmid in the *Escherichia coli* strain BL21 (DE3), which contains a T7 polymerase also controlled by a lactose operon. This way, the gene of interest is only transcribed after induction of the bacterial culture with Isopropyl-β-D-thiogalactopyranoside (IPTG). <!-- link to expression experiments -->
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="*Repebody*, 6xHis"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pIG25-108"
  href="../" >}}
  The multiple cloning site (MCS) transcribed by the T7 polymerase contains our ssDNA optimized mCherry-binding *Repebody* (<!-- Link to registry part -->), a short XhoI restriction enzyme scar, and a 6xHis-tag <!-- link to registry part -->). The XhoI restriction enzyme was used in our cloning strategy to insert the ssDNA optimized *Repebody* into the vector. The 6xHis-tag is used to detect and purify the ssDNA optimized *Repebody* in our experiments.  
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}

{{< plasmid-design id="coexp" >}}
  This plasmid is missing some links
  {{< pd-carousel-item  
  Title="Backbone and Resistance, T7 promoter, T7 terminator, LacO, LacI, RBS"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pIG-113"
  href="../" >}}
  This plasmid was created for the characterization of our ssDNA optimized mCherry-binding *Repebody* <!-- link to part registry -->. It was designed to inducibly express the ssDNA optimized *Repebody* along with a 6xHis-tag (<!-- link to composite part -->). For this, we used a pET303 bacterial expression backbone. It contains an AmpR gene, encoding for beta-lactamase, which confers resistance to ampicillin. This is used to select transformed bacteria in the lab. The gene of interest is expressed using a T7 promoter and terminator, transcribed by the T7 polymerase. It is regulated by the lactose controlled operon lacO, with the inhibitor protein being expressed by the gene lacI. The backbone also contains a ribosome binding site (RBS), needed for translation of the encoded protein We are expressing this plasmid in the *Escherichia coli* strain BL21 (DE3), which contains a T7 polymerase also controlled by a lactose operon. This way, the gene of interest is only transcribed after induction of the bacterial culture with Isopropyl-β-D-thiogalactopyranoside (IPTG). <!-- link to expression experiments -->. 
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="*Repebody*, 6xHis, RBS, mCherry, HA"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pIG-113"
  href="../" >}}
  The first multiple cloning site (MCS) transcribed by the T7 polymerase contains our ssDNA optimized mCherry-binding *Repebody* (<!-- Link to registry part -->), a short XhoI restriction enzyme scar, and a 6xHis-tag <!-- link to registry part -->). The XhoI restriction enzyme was used in our cloning strategy to insert the ssDNA optimized *Repebody* into the vector. The 6xHis-tag is used to detect and purify the ssDNA optimized *Repebody* in our experiments. The second MCS contains mCherry (<!-- Link to registry part -->) and an HA-tag (<!-- link to registry part -->). The HA-tag is used to detect mCherry in our experiments.
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}


## Selection

{{< plasmid-design id="" >}}
  This plasmid is missing some links
  {{< pd-carousel-item  
  Title="pKNT25 Backbone"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pKNT25"
  href="../" >}}
  The first part of the two-hybrid system consists of a *Repebody*-carrying plasmid. For those we used two slightly different backbones, shown here and on the next slide. The pKNT25 backbone has a wild-type lac promoter and no terminator. Besides the p15A origin of replication, originating from the natural *E. coli* plasmid p15A and generating a medium number of replications, it carries a neomycin resistance gene (neoR), controlled by an nptII promoter.  The resistance gene also works against kanamycin, because both of the antibiotics belong to the aminoglycosides. Therefore, in this instance, their structural differences are negligible, allowing us to use kanamycin as a way to verify successful cloning and as experimental validation in the laboratory. Additionally, the plasmid encodes for the T25 subunit, which is a fragment of the *Bordetella pertussis* adenylate cyclase toxin (CyaA). As shown in the picture on the left, on this backbone, the MCS is on the N-terminal side of the T25 subunit.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="pKT25 Backbone"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pKT25"
  href="../" >}}
  The pKT25 backbone is very similar to pKNT25. The main difference is that the MCS is now on the C-terminal side of the T25 subunit. Both *Repebodies* (the unmodified mCherry-binding and the ssDNA-optimized mCherry-binding variant) were cloned individually into the multiple cloning sites of the *Repebody* plasmids. They both have a His-Tag for experimental validation via [dot-blot](/freiburg/results/#h4-2). For each combination, we additionally cloned a plasmid with a GGS-linker between the fusion protein and the T25-subunit. This was done to increase the flexibility of the *Repebody*, resulting in 8 different constructs. Four constructs with pKNT25 as backbone, and four with pKT25.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="Plasmid"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pKNT25 - ssDNA-optimized-mCherry-binding *Repebody* - 6xHis - GGS"
  href="../" >}}
  The pKNT25 - ssDNA-optimized-mCherry-binding *Repebody* - 6xHis - GGS plasmid is one of the before-mentioned constructs. Here, it serves as an example to show all the different features. The ssDNA-optimized-mCherry-binding *Repebody* with a His-Tag, cloned into the backbone on the N-terminal side of the T25 subunit. In between you can see the GGS-linker.
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}

{{< plasmid-design id="" >}}
  This plasmid is missing some links
  {{< pd-carousel-item  
  Title="pUT18 Backbone"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pUT18"
  href="../" >}}
  The second half of the two-hybrid system consists of an mCherry-carrying plasmid. The set-up is very similar to how we cloned the *Repebody* plasmids. Again, we used two slightly different backbones, shown here and on the next slide, with an example plasmid on the third slide. The pUT18 backbone has a wild-type lac promoter and no terminator. It contains the high-copy number origin of replication ColE1 and an ampicillin resistance gene (ampR) controlled by an amp promoter, used to verify cloning and validate our experiments.  This plasmid encodes for the T18 subunit, which is the other fragment of CyaA. As shown in the picture on the left, on this backbone, the MCS is on the N-terminal side of the T18 subunit.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="pUT18C Backbone"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pUT18C"
  href="../" >}}
  As with the *Repebody* plasmids, the main difference between the pUT18 and pUT18C backbones is the position of the fusion protein relative to the respective subunit. Here, the MCS is on the C-terminal side of T18. We cloned both mCherry and eGFP individually into the multiple cloning sites of the two plasmids. The mCherry is to be bound by the mCherry-binding *Repebody*, enabling the two CyaA fragments to interact, and the eGFP serves as a negative control. They both have an HA-Tag for experimental validation via [dot-blot](/freiburg/results/#h4-2). For each combination, we additionally cloned a plasmid with a GGS-linker between the fusion protein and the T18-subunit. This was done to increase the flexibility of the fluorescent protein and assess whether it impacts the interaction between the CyaA subunits, resulting in 8 different constructs. Four constructs with pUT18 as backbone, and four with pUT18C.
  {{< /pd-carousel-item>}}

  {{< pd-carousel-item  
  Title="Plasmid"
  img="https://static.igem.wiki/teams/5672/membersintroduction/stare2.webp"
  Plasmid-name="pUT18C - mCherry - HA - GGS"
  href="../" >}}
  The pUT18C - mCherry - HA - GGS plasmid is one of the before-mentioned constructs. Here, it serves as an example to show all the different features. mCherry with an HA-Tag, cloned into the backbone on the C-terminal side of the T18 subunit. In between you can see the GGS-linker.
  {{< /pd-carousel-item>}}
{{< /plasmid-design >}}

## Ref {#h3}
<div class="f5"> 
<p id="Ref1"> [1] M.G. Schubert, D.B. Goodman, T.M. Wannier, D. Kaur, F. Farzadfard, T.K. Lu, S.L. Shipman, & G.M. Church, High-throughput functional variant screens via in vivo production of single-stranded DNA, Proc. Natl. Acad. Sci. U.S.A. 118 (18) e2018181118, <a href="url">https://doi.org/10.1073/pnas.2018181118</a> (2021). </p>
</div>