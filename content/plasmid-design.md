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

## Retrons

{{< plasmid-design >}}

{{< pd-carousel-item  
Title="Backbone"
img="https://static.igem.wiki/teams/5057/plasmid-design/pd-s1-1-new.svg"
Plasmid-name="ABBA">}}
We decided to use the vector pUCP18 as a starting point to build our plasmid. It contains the origin of replication pRO1600 oriV [BBa_K4083013](https://parts.igem.org/Part:BBa_K4083013) which originates from *Pseudomonas aeruginosa* POA and enables plasmid amplification in various Gram-negative bacteria [[1]](#Ref1). Additionally, a high copy number origin of replication, ColE1 [BBa_K4278506](https://parts.igem.org/Part:BBa_K4278506), is included in the backbone. This allows efficient plasmid replication and maintenance in  *E.&nbsp;coli* [[2]](#Ref2), facilitating cloning procedures and plasmid manipulation.

We decided to use the vector pUCP18 as a starting point to build our plasmid. It contains the origin of replication pRO1600 oriV [BBa_K4083013](https://parts.igem.org/Part:BBa_K4083013) which originates from *Pseudomonas aeruginosa* POA and enables plasmid amplification in various Gram-negative bacteria [[1]](#Ref1). Additionally, a high copy number origin of replication, ColE1 [BBa_K4278506](https://parts.igem.org/Part:BBa_K4278506), is included in the backbone. This allows efficient plasmid replication and maintenance in  *E.&nbsp;coli* [[2]](#Ref2), facilitating cloning procedures and plasmid manipulation. 
We decided to use the vector pUCP18 as a starting point to build our plasmid. It contains the origin of replication pRO1600 oriV [BBa_K4083013](https://parts.igem.org/Part:BBa_K4083013) which originates from *Pseudomonas aeruginosa* POA and enables plasmid amplification in various Gram-negative bacteria [[1]](#Ref1). Additionally, a high copy number origin of replication, ColE1 [BBa_K4278506](https://parts.igem.org/Part:BBa_K4278506), is included in the backbone. This allows efficient plasmid replication and maintenance in  *E.&nbsp;coli* [[2]](#Ref2), facilitating cloning procedures and plasmid manipulation. 
We decided to use the vector pUCP18 as a starting point to build our plasmid. It contains the origin of replication pRO1600 oriV [BBa_K4083013](https://parts.igem.org/Part:BBa_K4083013) which originates from *Pseudomonas aeruginosa* POA and enables plasmid amplification in various Gram-negative bacteria [[1]](#Ref1). Additionally, a high copy number origin of replication, ColE1 [BBa_K4278506](https://parts.igem.org/Part:BBa_K4278506), is included in the backbone. This allows efficient plasmid replication and maintenance in  *E.&nbsp;coli* [[2]](#Ref2), facilitating cloning procedures and plasmid manipulation. 
{{< /pd-carousel-item>}}

{{< pd-carousel-item 
Title="Promoter and Terminator"
img="https://static.igem.wiki/teams/5057/plasmid-design/pd-s1-2-new.svg" 
Plasmid-name="ABBA">}}
The promoter is the most important building block to restrict antimicrobial peptide production to the targeted bacteria. CAPTURE uses a mutated version of the *P.&nbsp;aeruginosa* specific *pel* promoter.
{{< /pd-carousel-item>}}

{{< pd-carousel-item 
Title="Promoter and Terminator"
img="https://static.igem.wiki/teams/5057/plasmid-design/pd-s1-3-new.svg" 
Plasmid-name="ABBA">}}
In addition to the constitutive *pel* promoter, we also needed an inducible promoter for  testing in the lab. We settled on the natural, *Pseudomonas* specific and xylose-inducible *P<sub>xut</sub>* promoter, which is already characterized in *Pseudomonas&nbsp;aeruginosa* as well as in *Pseudomonas&nbsp;fluorescens* [[7]](#Ref7).
{{< /pd-carousel-item>}}

{{< pd-carousel-item 
Title="Antimicrobial Peptide"
img="https://static.igem.wiki/teams/5057/plasmid-design/pd-s1-4-new.svg" 
Plasmid-name="ABBA">}}
The heart of the plasmid is the gene encoding an antimicrobial peptide which is produced by the target pathogen *Pseudomonas&nbsp;aeruginosa*, eventually leading to the death of the bacterial cell.
{{< /pd-carousel-item>}}

{{< /plasmid-design >}}


## Ref {#h3}
<div class="f5"> 
<p id="Ref1"> [1] </p>
</div>