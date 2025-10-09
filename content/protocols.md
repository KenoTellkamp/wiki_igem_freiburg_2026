---
title: Protocols
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/protocols.jpg'
omit_header_text: true
sidecontent: true
sidebar: true
leftRocks: true
rightRocks: true
headerTitle: true
description: Access Our Standard Protocols Here.
js: "protocols.js"
toc:
  - id: "h1"
    text: "General Protocols"
    subpoints:
      - id: "h1-1"
        text: "<i>Repebody</i> Characterization"
      - id: "h1-2"
        text: "Retron"
      - id: "h1-3"
        text: "Selection"
      - id: "h1-4"
        text: "TPD"
  - id: "h2"
    text: "Lists"
    subpoints:
      - id: "h2-1"
        text: Buffers and Media
      - id: "h2-2"
        text: "Plasmids"
      - id: "h2-3"
        text: "Primers"
---


## General Protocols {#h1}

{{< protocol title="<i>Repebody</i> characterization"
id="h1-1" >}}

{{< protocol-content 
name="*E.* *Coli*&nbsp;BL21 (DE3) protein expression and extraction" 
button-id="e-coli-bl21-de3-protein-expression-and-extraction" >}}
{{< pdf name="repebody/general/e-coli-bl21-de3-protein-expression-and-extraction">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Batch/Gravity-Flow Column Purification" 
button-id="co-nta-columns-usage-talon-gravity-flow" >}}
{{< pdf name="repebody/general/co-nta-columns-usage-talon-gravity-flow">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Pulldown with Ni-NTA columns" 
button-id="ni-nta-column-usage-zymo-protein-miniprep" >}}
{{< pdf name="repebody/general/ni-nta-column-usage-zymo-protein-miniprep">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="SDS PAGE gel" 
button-id="sds-page-gel" >}}
{{< pdf name="repebody/general/sds-page-gel">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Western blot" 
button-id="western-blot" >}}
{{< pdf name="repebody/general/western-blot">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< /protocol >}}



{{< protocol title="Retron" 
id="h1-2">}}


{{< protocol-content 
name="Induction of pMS_366 based constructs" 
button-id="pms-366-based-constructs" >}}
{{< pdf name="retron/general/induction-of-pms-366-based-constructs">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Time-dependent fluorescence measurement" 
button-id="time-dependent-fluorescence-measurement" >}}
{{< pdf name="retron/general/time-dependent-fluorescence-measurement">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< /protocol >}}



{{< protocol title="Selection" 
id="h1-3">}}


{{< protocol-content 
name="BACTH - qualitative assay" 
button-id="qualitative-assay" >}}
{{< pdf name="bacth/general/qualitative-assay">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="BACTH - Dot-blot" 
button-id="dot-blot" >}}
{{< pdf name="bacth/general/doot-blot">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="BACTH - Serial dilution" 
button-id="serial-dilution" >}}
{{< pdf name="bacth/general/serial-dilution">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< /protocol >}}




{{< protocol title="TPD" 
id="h1-4">}}


{{< protocol-content 
name="Culture media preparation" 
button-id="culture-media-preparation" >}}
{{< pdf name="mammaliancells/general/culture-media-preparation">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Cell Thawing" 
button-id="cell-thawing" >}}
{{< pdf name="tpd/general/cell-thawing">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Cell splitting" 
button-id="cell-splitting" >}}
{{< pdf name="tpd/general/cell-splitting">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Cell Counting" 
button-id="cell-counting" >}}
{{< pdf name="tpd/general/cell-counting">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="PEI transfection" 
button-id="pei-transfection" >}}
{{< pdf name="tpd/general/pei-transfection">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Cell preparation for FACS and WB" 
id="cell-preparation-for-facs"
button-id="cell-preparation-for-facs-and-wb" >}}
{{< pdf name="tpd/general/cell-preparation-for-facs-and-wb">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Cell lysis for WB" 
button-id="cell-lysis-for-wb" >}}
{{< pdf name="tpd/general/cell-lysis-for-wb">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Coat coverslips for microscopy" 
button-id="coat-coverslips-for-microscopy" >}}
{{< pdf name="tpd/general/coat-coverslips-for-microscopy">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< protocol-content 
name="Fixation" 
button-id="fixation" >}}
{{< pdf name="tpd/general/fixation">}}

{{< /pdf >}}
{{< /protocol-content >}}

{{< /protocol >}}




## Lists {#h2}

{{< protocol-content 
id="h2-1"
name="Buffers and media list" 
button-id="buffers-and-media-list" >}}
{{< pdf name="buffers-and-media-list">}}

{{< /pdf >}}
{{< /protocol-content >}}




{{< plasmid-list
    id="h2-2"
    title="Plasmid List">}}
   {{< plasmid-list-content
        number = "pIG25_00"
        name = "pET22b"
        backbone = "pET22b"
        insert = "none"
        resistance = "Amp"
    >}}

    {{< plasmid-list-content
        number = "pIG25_01"
        name = "pET303_EGFP-TEV-10xHis"
        backbone = "pET303"
        insert = "EGFP-TEV-10x His-Tag"
        resistance = "Amp"
    >}}

    {{< plasmid-list-content
        number = "pIG25_02"
        name = "pETDuet-1"
        backbone = "pETDuet-1"
        insert = "none"
        resistance = "Amp"
    >}}

    {{< plasmid-list-content
        number = "pIG25_03"
        name = "pBAD33"
        backbone = "pBAD"
        insert = "none"
        resistance = "Cm"
    >}}

{{< plasmid-list-content
        number = "pIG25_04"
        name = "pTrc99A"
        backbone = "pTrc99A"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25_05"
        name = "pCDFDuet-1"
        backbone = "pCDFDuet-1"
        insert = "none"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25_06"
        name = "pJET1.2"
        backbone = "pJET1.2"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25_07"
        name = "pSB1C3_sfGFP"
        backbone = "pSB1C3"
        insert = "super-folder GFP"
        resistance = "Cm"
    >}}

{{< plasmid-list-content
        number = "pIG25_08"
        name = "pTrham"
        backbone = "pTrham"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25_09"
        name = "pEGFP-C1/N1/N3"
        backbone = "pEGFP"
        insert = "EGFP"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "pIG25_10"
        name = "pCMV"
        backbone = "pCMV"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25_11"
        name = "pcDNA3.1"
        backbone = "pcDNA"
        insert = "none"
        resistance = "Amp, NeoR"
    >}}

{{< plasmid-list-content
        number = "pIG25-12"
        name = "pET303_mCherry-TEV-10xHis"
        backbone = "pET303"
        insert = "mCherry-TEV-10xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-13"
        name = "pRB10"
        backbone = "pRB10"
        insert = "none"
        resistance = "Amp, HygR"
    >}}

{{< plasmid-list-content
        number = "plG25-14"
        name = "pRB90_mcherry-p62-wt"
        backbone = "pRB90"
        insert = "mCherry-p62"
        resistance = "Amp, HygR"
    >}}

{{< plasmid-list-content
        number = "plG25-15"
        name = "pET303_mCherry-TEV-10xHis (#1521)"
        backbone = "pET303"
        insert = "mCherry-TEV-10xHis"
        resistance = "AmpR"
    >}}

{{< plasmid-list-content
        number = "plG25-16"
        name = "pRSET_6xHis-T7-FLAG-EGFP"
        backbone = "eGFP Clontech"
        insert = "6xHis-T7-FLAG-EGFP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-17"
        name = "pML52-6xHis-GFP"
        backbone = "eGFP Clontech"
        insert = "6xHis-EGFP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-18"
        name = "pHAGE-mt-mKeima-P2A-FRB-Fis1"
        backbone = "pCE38"
        insert = "mt-mKeima-P2A-FRB-FIS1"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-19"
        name = "pHM190(GST-thrombin-BFP-GBP_pGEX-4T-1)"
        backbone = "pGEX"
        insert = "GST-mTagBFP2-GBP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-20"
        name = "pHM193(GST-thrombin-BFP-GBP F103A E104R_pGEX-4T-1)"
        backbone = "pGEX"
        insert = "GST-mTagBFP2-mGBP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-21"
        name = "pmTagBFP2"
        backbone = "pEGFP"
        insert = "mTagBFP2"
        resistance = "KanR, NeoR"
    >}}

{{< plasmid-list-content
        number = "plG25-22"
        name = "pMS366"
        backbone = "pMS366"
        insert = "EC86-RT,Csprect"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-23"
        name = "pET303-mTagBFP2-TEV-10xHis"
        backbone = "pET303"
        insert = "mTagBFP2-TEV-10xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-24"
        name = "pHM135 (GST-thrombin-BFP_pGEX-4T-1)"
        backbone = "pGEX"
        insert = "GST-mTagBFP2"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-25"
        name = "pmCherry"
        backbone = "pEGFP"
        insert = "mCherry"
        resistance = "KanR, NeoR"
    >}}

{{< plasmid-list-content
        number = "plG25-26"
        name = "pTurboGFP-mito"
        backbone = "pTurbo"
        insert = "MTS-GFP"
        resistance = "KanR, NeoR"
    >}}

{{< plasmid-list-content
        number = "plG25-30"
        name = "pKNT25"
        backbone = "pSU40"
        insert = "none"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-31"
        name = "pKT25"
        backbone = "pSU40"
        insert = "none"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-32"
        name = "pUT18"
        backbone = "pUC19"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-33"
        name = "pUT18C"
        backbone = "pUC19"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-34"
        name = "pKT25-zip"
        backbone = "pSU40"
        insert = "none"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-35"
        name = "pUT18C-zip"
        backbone = "pUC19"
        insert = "none"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-100"
        name = "pRB42-mCherry"
        backbone = "pRB42"
        insert = "mCherry"
        resistance = "FKBP-GFP-NDP52(LIR)"
    >}}

{{< plasmid-list-content
        number = "pIG25-101"
        name = "pCDFDuetKO"
        backbone = "pCDFDuet-1"
        insert = "none"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-102"
        name = "pCDFDuetIso"
        backbone = "pIG25-101"
        insert = "pCDFDuet-1 MCS2"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-103"
        name = "pET303-EGFP::G21D"
        backbone = "pET303"
        insert = "EGFP::G21D"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-104"
        name = "pET303-EGFP::G68P"
        backbone = "pET303"
        insert = "EGFP::G68P"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-105"
        name = "pET303-EGFP::G92D"
        backbone = "pET303"
        insert = "EGFP::G92D"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-108"
        name = "pET303_anti-mCh-Rb-6xHis"
        backbone = "pET303"
        insert = "anti-mCherry-*Repebody*-6xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-109"
        name = "pET303_unmod_anti-mCh-Rb-6xHis"
        backbone = "pET303"
        insert = "unmodified_anti-mCherry-*Repebody*-6xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-110"
        name = "pET303_mCherry-HA"
        backbone = "pET303"
        insert = "mCherry-Ha"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-111"
        name = "pET303_EGFP-HA"
        backbone = "pET303"
        insert = "EGFP-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "pIG25-112"
        name = "pCDFDuet_anti-mCh-Rb-6xHis"
        backbone = "pCDFDuet-1"
        insert = "anti-mCherry-*Repebody*-6xHis"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-113"
        name = "pCDFDuet_anti-mCh-Rb-6xHis_mCherry-HA"
        backbone = "pCDFDuet-1"
        insert = "anti-mCherry-*Repebody*-6xHis (MCS1), mCherry-HA (MCS2)"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-114"
        name = "pCDFDuet_anti-mCh-Rb-6xHis_EGFP-HA"
        backbone = "pCDFDuet-1"
        insert = "anti-mCherry-*Repebody*-6xHis (MCS1), EGFP-HA (MCS2)"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-115"
        name = "pCDFDuet_unmod_anti-mCh-Rb-6xHis"
        backbone = "pCDFDuet-1"
        insert = "unmodified_anti-mCherry-*Repebody*-6xHis (MCS1)"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-116"
        name = "pCDFDuet_unmod_anti-mCh-Rb-6xHis_mCherry-HA"
        backbone = "pCDFDuet-1"
        insert = "unmodified_anti-mCherry-*Repebody*-6xHis (MCS1), mCherry-HA (MCS2)"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "pIG25-117"
        name = "pCDFDuet_unmod_anti-mCh-Rb-6xHis_EGFP-HA"
        backbone = "pCDFDuet-1"
        insert = "unmodified_anti-mCherry-*Repebody*-6xHis (MCS1), EGFP-HA (MCS2)"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-118"
        name = "pcDNA3.1_EGFP-mCh-FIS"
        backbone = "pcDNA"
        insert = "EGFP-mCh-FIS"
        resistance = "Amp, Hyg"
    >}}

{{< plasmid-list-content
        number = "plG25-119"
        name = "pcDNA3.1_EGFP-mCh"
        backbone = "pcDNA"
        insert = "EGFP-mCh"
        resistance = "Amp, Hyg"
    >}}

{{< plasmid-list-content
        number = "plG25-120"
        name = "pcDNA3.1_mCh-EGFP-FIS"
        backbone = "pcDNA"
        insert = "mCh-EGFP-FIS"
        resistance = "Amp, Hyg"
    >}}

{{< plasmid-list-content
        number = "plG25-121"
        name = "pRB10-RB-degr"
        backbone = "pRB10"
        insert = "RB-4GGS-mTagBFP2-4GGS-HA-A1E"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-122"
        name = "pRB10-RB-BFP-HA"
        backbone = "pRB10"
        insert = "RB-4GGS-mTagBFP2-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-123"
        name = "pET303-10xHis-GBP"
        backbone = "pET303"
        insert = "10xHis-GBP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-124"
        name = "pET303-10xHis-mGBP"
        backbone = "pET303"
        insert = "10xHis-mGBP"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-125"
        name = "pCDFDuet1-mCherry"
        backbone = "pCDFDuet1"
        insert = "mCherry-10xHis"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-126"
        name = "pCDFDuetIso-mCherry"
        backbone = "pCDFDuetIso"
        insert = "mCherry-10xHis"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-127"
        name = "pCDFDuet1-EGFP-mCherry"
        backbone = "pCDFDuet1-mCherry"
        insert = "EGFP-HA"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-128"
        name = "pCDFDuetIso-EGFP-mCherry"
        backbone = "pCDFDuetIso-mCherry"
        insert = "EGFP-HA"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-129"
        name = "pcDNA3.1_GBP-mTagBFP2-HA-A1E"
        backbone = "pcDNA"
        insert = "GBP-4GGS-mTagBFP2-4GGS-HA-A1E"
        resistance = "Amp, Hyg"
    >}}

{{< plasmid-list-content
        number = "plG25-130"
        name = "pcDNA3.1_mGBP-mTagBFP2-HA-A1E"
        backbone = "pcDNA"
        insert = "mGBP-4GGS-mTagBFP2-4GGS-HA-A1E"
        resistance = "Amp, Hyg"
    >}}

{{< plasmid-list-content
        number = "plG25-131"
        name = "pMS366-Ret"
        backbone = "pMS366"
        insert = "internal mutating Retron"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-132"
        name = "pMS366-RibojRet"
        backbone = "pMS366"
        insert = "riboJ-internal mutating Retron"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-133"
        name = "pMS366-ret_rb_rs-gb-single"
        backbone = "pMS366"
        insert = "ret_rb_rs-gb-single"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-134"
        name = "pMS366-ret_rb_rs-gb-single-ret_rb_rs-gb-double"
        backbone = "pMS366"
        insert = "ret_rb_rs-gb-single, -double"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-135"
        name = "pCDFDuetIso-anti-mCh-Rb-6xHis"
        backbone = "pCDFDuetIso"
        insert = "anti-mCh-Rb-6xHis"
        resistance = "Spec"
    >}}

{{< plasmid-list-content
        number = "plG25-136"
        name = "pET303-p62-GGSGG-10xHis"
        backbone = "pET303"
        insert = "p62-linker-His"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-137"
        name = "pET303-A1E-GGSGG-HA"
        backbone = "pET303"
        insert = "A1E-linker-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-138"
        name = "pET303-GBP-GGSGG-10xHis"
        backbone = "pET303"
        insert = "GBP-linker-10xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-139"
        name = "pET303-mGBP-GGSGG-10xHis"
        backbone = "pET303"
        insert = "mGBP-linker-10xHis"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-140"
        name = "pMS366-ret_rb_rs-gb-single-ret_rb_rs-gb-double-fix"
        backbone = "pMS366"
        insert = "ret_rb_rs-gb-single, -double"
        resistance = "Camp"
    >}}

{{< plasmid-list-content
        number = "plG25-141"
        name = "pcDNA-rb-BFP-A1E-HA"
        backbone = "pcDNA"
        insert = "rb-BFP-A1E-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-142"
        name = "pCDNA-rb-BFP-HA"
        backbone = "pcDNA"
        insert = "rb-BFP-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-143"
        name = "pJet-rb-BFP-A1E-HA"
        backbone = "pJET"
        insert = "rb-BFP-A1E-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-144"
        name = "pJet-rb-BFP-HA"
        backbone = "pJET"
        insert = "rb-BFP-HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-145"
        name = "pJet-Ret"
        backbone = "pJet"
        insert = "Ret_msrmsd"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-146"
        name = "pJet-RibojRet"
        backbone = "pJet"
        insert = "Ribojret_msrmsd"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-147"
        name = "pKNT25-unmodified-repebody-6xHis"
        backbone = "pKNT25"
        insert = "unmodified-mCherry-bindig-*Repebody* with 6xHis"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-148"
        name = "pKNT25-unmodified-repebody-6xHis-GGS3"
        backbone = "pKNT25"
        insert = "unmodified-mCherry-bindig-*Repebody* with 6xHis and GGS3 linker"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-149"
        name = "pKT25-unmodified-repebody-6xHis"
        backbone = "pKT25"
        insert = "unmodified-mCherry-bindig-*Repebody* with 6xHis"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-150"
        name = "pKT25-unmodified-repebody-6xHis-GGS3"
        backbone = "pKT25"
        insert = "unmodified-mCherry-bindig-*Repebody* with 6xHis and GGS3 linker"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-151"
        name = "pKNT25-ssDNA-optimized-repebody-6xHis"
        backbone = "pKNT25"
        insert = "ssDNA-optimized-mCherry-bindig-*Repebody* with 6xHis"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-152"
        name = "pKNT25-ssDNA-optimized-repebody-6xHis-GGS3"
        backbone = "pKNT25"
        insert = "ssDNA-optimized-mCherry-bindig-*Repebody* with 6xHis and GGS3 linker"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-153"
        name = "pKT25-ssDNA-optimized-repebody-6xHis"
        backbone = "pKT25"
        insert = "ssDNA-optimized-mCherry-bindig-*Repebody* with 6xHis"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-154"
        name = "pKT25-ssDNA-optimized-repebody-6xHis-GGS3"
        backbone = "pKT25"
        insert = "ssDNA-optimized-mCherry-bindig-*Repebody* with 6xHis and GGS3 linker"
        resistance = "Kan"
    >}}

{{< plasmid-list-content
        number = "plG25-155"
        name = "pUT18-mCherry-HA"
        backbone = "pUT18"
        insert = "mCherry with HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-156"
        name = "pUT18-mCherry-HA-GGS3"
        backbone = "pUT18"
        insert = "mCherry with HA and GGS3 linker"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-157"
        name = "pUT18C-mCherry-HA"
        backbone = "pUT18C"
        insert = "mCherry with HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-158"
        name = "pUT18C-mCherry-HA-GGS3"
        backbone = "pUT18C"
        insert = "mCherry with HA and GGS3 linker"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-159"
        name = "pUT18-eGFP-HA"
        backbone = "pUT18"
        insert = "eGFP with HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-160"
        name = "pUT18-eGFP-HA-GGS3"
        backbone = "pUT18"
        insert = "eGFP with HA and GGS3 linker"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-161"
        name = "pUT18C-eGFP-HA"
        backbone = "pUT18C"
        insert = "eGFP with HA"
        resistance = "Amp"
    >}}

{{< plasmid-list-content
        number = "plG25-162"
        name = "pUT18C-eGFP-HA-GGS3"
        backbone = "pUT18C"
        insert = "eGFP with HA and GGS3 linker"
        resistance = "Amp"
    >}}
{{< /plasmid-list >}}




{{< primer-list
    id="h2-3"
    title="Primer List">}}
{{< primer-list-content 
        number = "1000"
        name = "mCherry-amp-fwd"
        sequence = "TAATCTCGAGATGGTGAGCAAGGGCGAGGAGGATAAC"
    >}}
    
{{< primer-list-content 
        number = "1001"
        name = "mCherry-amp-rev"
        sequence = "AATTTCTAGATCTTGTACAGCTCGTCCATGCCGC"
    >}} 

{{< primer-list-content 
        number = "1002"
        name = "pCDF-msc2-ko-fwd"
        sequence = "TAGTAGGTATAGTGCCAAACCTCACTGCCACCGCTGAGC"
    >}}

{{< primer-list-content 
        number = "1003"
        name = "pCDF-msc2-ko-rev"
        sequence = "TGAGGTTTGGCACTATACCTACTAATGCGGCCGTGTACAATAC"
    >}}

{{< primer-list-content 
        number = "1004"
        name = "pCDF-adj-fwd"
        sequence = "CCTCAGGCATTTGAGAAGCACAATGTAGCACCTGAAGTCA"
    >}}

{{< primer-list-content 
        number = "1005"
        name = "pCDF-adj-rev"
        sequence = "CGATTATGCGGCCGTGTACATTGAAGAGATAAATTGCACTG"
    >}}

{{< primer-list-content 
        number = "1006"
        name = "pCDF-mcs2-amp-fwd"
        sequence = "CAGTGCAATTTATCTCTTCAATGTACACGGCCGCATAATCG"
    >}}

{{< primer-list-content 
        number = "1007"
        name = "pCDF-mcs2-amp-fwd"
        sequence = "TGACTTCAGGTGCTACATTGTGCTTCTCAAATGCCTGAGG"
    >}}

{{< primer-list-content 
        number = "1008"
        name = "pCDF-no-ori-fwd"
        sequence = "ACCGCTCTAGATTTCAGTGC"
    >}}

{{< primer-list-content 
        number = "1009"
        name = "pCDF-no-ori-rev"
        sequence = "GACCGAGTGAGCTAGCTATT"
    >}}

{{< primer-list-content 
        number = "1010"
        name = "p15A-ori-fwd"
        sequence = "AATAGCTAGCTCACTCGGTCGGAAGATACTTAACAGGGAA"
    >}}

{{< primer-list-content 
        number = "1011"
        name = "p15A-ori-rev"
        sequence = "GCACTGAAATCTAGAGCGGTGGGCTCATGAGCAAATATTT"
    >}}

{{< primer-list-content 
        number = "1012"
        name = "EGFP-lof1-fwd"
        sequence = "TGGAACTTGACGACGATGTGAATGGC"
    >}}

{{< primer-list-content 
        number = "1013"
        name = "EGFP-lof1-rev"
        sequence = "GTCAAGTTCCACAAGAATGGGC"
    >}}

{{< primer-list-content 
        number = "1014"
        name = "EGFP-lof2-fwd"
        sequence = "CGCTGACGTATCCGGTTCAGTGCTTC"
    >}}

{{< primer-list-content 
        number = "1015"
        name = "EGFP-lof2-rev"
        sequence = "ATACGTCAGCGTAGTGACCAAG"
    >}}

{{< primer-list-content 
        number = "1016"
        name = "EGFP-lof3-fwd"
        sequence = "CGATGCCAGAAGATTATGTGCAGGAA"
    >}}

{{< primer-list-content 
        number = "1017"
        name = "EGFP-lof3-rev"
        sequence = "TTCTGGCATCGCGCTCTTAAAG"
    >}}

{{< primer-list-content 
        number = "1018"
        name = "PCR-fus-repebody-gBlock-R1-rev"
        sequence = "AAACGCCAGATTGAGGTAC"
    >}}

{{< primer-list-content 
        number = "1019"
        name = "PCR-fus-repebody-gBlock-R2-for"
        sequence = "CGTACCTCAATCTGGCG"
    >}}

{{< primer-list-content 
        number = "1020"
        name = "EGFP-HATag-pCDFDuet-ins-for"
        sequence = "TATAAGAAGGAGATATACATATGGTCAGTAAAGGTGAAGAGC"
    >}}

{{< primer-list-content 
        number = "1021"
        name = "EGFP-HATag-pCDFDuet-ins-rev"
        sequence = "ATTAAGCTGCGCTAGTAGACTTACGCATAGTCTGGCACATCGTATGGGTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1022"
        name = "EGFP-HATag-pET303-ins-rev"
        sequence = "GGTGGTGCTCGAGTTACGCATAGTCTGGCACATCGTATGGGTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1023"
        name = "mCherry-pCDFDuet-ins-for"
        sequence = "TATAAGAAGGAGATATACATATGGTGAGCAAGGGCGAG"
    >}}

{{< primer-list-content 
        number = "1024"
        name = "mCherry-pCDFDuet-ins-rev"
        sequence = "GTTTCTTTACCAGACTCGAGTTACTTGTACAGCTCGTCCATGCC"
    >}}

{{< primer-list-content 
        number = "1025"
        name = "mCherry-pCDFDuet-ins-rev-alt"
        sequence = "ATTAAGCTGCGCTAGTAGACTTA"
    >}}

{{< primer-list-content 
        number = "1026"
        name = "ssDNA-mCherry-RB-pCDFDuet-ins-for"
        sequence = "CTTTAATAAGGAGATATACCATGGAGACTATCACTGTTTCCACTCC"
    >}}

{{< primer-list-content 
        number = "1027"
        name = "unmod-mCherry-RB-pCDFDuet-ins-for"
        sequence = "CTTTAATAAGGAGATATACCATGGAAACCATCACCGTGAGC"
    >}}

{{< primer-list-content 
        number = "1028"
        name = "pET303-HisTag-pCDFDuet-ins-rev"
        sequence = "CATTATGCGGCCGCAAGCTTTTAGCAGCCGGATCTCAGTG"
    >}}

{{< primer-list-content 
        number = "1029"
        name = "mCherry-pET303-ins-for"
        sequence = "CTTTAAGAAGGAGGTCTAGAATGGTGAGCAAGGGCGAG"
    >}}

{{< primer-list-content 
        number = "1030"
        name = "mCherry-pET303-ins-rev"
        sequence = "TGGTGGTGGTGGTGCTCGAGTTACTTGTACAGCTCGTCCATGCC"
    >}}

{{< primer-list-content 
        number = "1031"
        name = "pCDF-MCS1-seq-fwd"
        sequence = "CCTTATGCGACTCCTGC"
    >}}

{{< primer-list-content 
        number = "1032"
        name = "pCDF-MCS1-seq-rev-us"
        sequence = "AGTGAGGTTTGGCACTATACC"
    >}}

{{< primer-list-content 
        number = "1033"
        name = "pCDF-MCS1-seq-rev-ds"
        sequence = "GGTTTATTGACTACCGGAAGC"
    >}}

{{< primer-list-content 
        number = "1034"
        name = "pCDF-MCS2-seq-fwd"
        sequence = "CTCTTCAATGTACACGGCC"
    >}}

{{< primer-list-content 
        number = "1035"
        name = "pCDF-MCS2-seq-rev-us"
        sequence = "CAGCAGCCTAGGTTAATTAAGC"
    >}}

{{< primer-list-content 
        number = "1036"
        name = "pCDF-MCS2-seq-rev-ds"
        sequence = "TATGGGGCTGACTTCAGG"
    >}}

{{< primer-list-content 
        number = "1037"
        name = "pMS_366-qpcr-ref-rev"
        sequence = "GTGAAAACCTGGCCTATTTCCC"
    >}}

{{< primer-list-content 
        number = "1038"
        name = "pMS_366-qpcr-ref-fwd"
        sequence = "TTTGCCCATGGTGAAAACGG"
    >}}

{{< primer-list-content 
        number = "1039"
        name = "pMS_366-qpcr-test-fwd"
        sequence = "GATGTCGCAAACGCTGTTTG"
    >}}

{{< primer-list-content 
        number = "1040"
        name = "pMS_366-qpcr-test-rev"
        sequence = "AAAAGACAGCGACTCAGGTG"
    >}}

{{< primer-list-content 
        number = "1041"
        name = "PCR-fus-repebody-gBlock-N-for"
        sequence = "CTTTAAGAAGGAGGTCTAGAATGG"
    >}}

{{< primer-list-content 
        number = "1042"
        name = "PCR-fus-repebody-gBlock-R2-rev"
        sequence = "ATAGCTCAGATCGAGTTCC"
    >}}

{{< primer-list-content 
        number = "1043"
        name = "PCR-fus-repebody-gBlock-C-rev"
        sequence = "TGGTGGTGGTGGTGCTC"
    >}}

{{< primer-list-content 
        number = "1044"
        name = "EGFP-ins-pET303-for"
        sequence = "AAGAAGGAGGTCTAGAATGGTC"
    >}}

{{< primer-list-content 
        number = "1045"
        name = "EGFP-ins-pET303-rev"
        sequence = "GGTGGTGCTCGAGTTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1046"
        name = "Rev:GBP"
        sequence = "TGAGGAGACGGTGAC"
    >}}

{{< primer-list-content 
        number = "1047"
        name = "For:GBP"
        sequence = "GTGCAGCTGGTGGAG"
    >}}

{{< primer-list-content 
        number = "1048"
        name = "For:HA/4GGS"
        sequence = "GTAGCGGCGGCAGCGGTGGTAGTTATCCGTATGATGTTCCGG"
    >}}

{{< primer-list-content 
        number = "1049"
        name = "Rev:pGEX/4GGS"
        sequence = "CACTTCCACCGCTCCCGCCCATGAATACTGTTTCCTGTG"
    >}}

{{< primer-list-content 
        number = "1050"
        name = "Rev:GBP/4GGS"
        sequence = "CACTTCCACCGCTCCCGCCTGAGGAGACGGTGAC"
    >}}

{{< primer-list-content 
        number = "1051"
        name = "For:pGEX/A1E"
        sequence = "GCACCCAGGTGACAGTGTCCAGTTAAAGTCGACTCGAGCG"
    >}}

{{< primer-list-content 
        number = "1052"
        name = "Rev:pGEX/HA"
        sequence = "CATAATCCGGAACATCATACGGATACATGAATACTGTTTCCTGTG"
    >}}

{{< primer-list-content 
        number = "1053"
        name = "For:pGEX/LIRb"
        sequence = "GACTTTGAGATTCTGAGCCTGTAAAGTCGACTCGAGCG"
    >}}

{{< primer-list-content 
        number = "1054"
        name = "For:pGEX/MAP1LC3b-6xHis"
        sequence = "GTGCACCACCACCACCATCATTAAAGTCGACTCGAGCG"
    >}}

{{< primer-list-content 
        number = "1055"
        name = "rev pGEX/MAP1LC3b-ATG"
        sequence = "CTGTTTAAAGGTTTTTTCAGAAGGCATGAATACTGTTTCCTGTG"
    >}}

{{< primer-list-content 
        number = "1056"
        name = "rev LIRb/pRB10"
        sequence = "GCTAATGCGGCCGCCTACAGAGACAGAATTTCGAAGTCC"
    >}}

{{< primer-list-content 
        number = "1057"
        name = "rev A1E/pRB10"
        sequence = "GCTAATGCGGCCGCCTAACTGGACACTGTCACCTG"
    >}}

{{< primer-list-content 
        number = "1058"
        name = "for FIS"
        sequence = "CCTCTCGAGATGGCTTC"
    >}}

{{< primer-list-content 
        number = "1059"
        name = "rev FIS"
        sequence = "TCAGGATTTGGACTTGGAC"
    >}}

{{< primer-list-content 
        number = "1060"
        name = "rev mCh/4GGS-FIS"
        sequence = "CTAGAAGCCATCTCGAGAGGACTACCTCCGCTACCGCCACTTCCACCGCTCCCGCCCTTGTACAGCTCGTCCATG"
    >}}

{{< primer-list-content 
        number = "1061"
        name = "for mCh/EGFP-4GGS"
        sequence = "GTATGGACGAGCTGTATAAAGGCGGGAGCGGTGGAAGTGGCGGTAGCGGAGGTAGTATGGTGAGCAAGGGCG"
    >}}

{{< primer-list-content 
        number = "1062"
        name = "for EGFP/mCh-4GGS"
        sequence = "GCATGGACGAGCTGTACAAGGGCGGGAGCGGTGGAAGTGGCGGTAGCGGAGGTAGTATGGTCAGTAAAGGTGAAG"
    >}}

{{< primer-list-content 
        number = "1063"
        name = "rev EGFP/4GGS-FIS"
        sequence = "CTAGAAGCCATCTCGAGAGGACTACCTCCGCTACCGCCACTTCCACCGCTCCCGCCTTTATACAGCTCGTCCATAC"
    >}}

{{< primer-list-content 
        number = "1064"
        name = "for EGFP/BamHI-Kozak"
        sequence = "TACTAGGGATCCGCCACCATGGTCAGTAAAGGTGAAG"
    >}}

{{< primer-list-content 
        number = "1065"
        name = "for mCh/BamHI-Kozak"
        sequence = "TACTAGGGATCCGCCACCATGGTGAGCAAGGGCG"
    >}}

{{< primer-list-content 
        number = "1066"
        name = "rev mCh/TAA-XhoI"
        sequence = "ACGTAGCTCGAGTTACTTGTACAGCTCGTCCATG"
    >}}

{{< primer-list-content 
        number = "1067"
        name = "rev FIS/TAA-XhoI"
        sequence = "ACGTAGCTCGAGTTATCAGGATTTGGACTTGGAC"
    >}}

{{< primer-list-content 
        number = "1068"
        name = "rev p62/pGEX"
        sequence = "GCGGCCGCTCGAGTCGACTTTATCACAACGGCGGGGGATG"
    >}}

{{< primer-list-content 
        number = "1069"
        name = "for p62/pGEX-6xHis"
        sequence = "CACACAGGAAACAGTATTCATGCACCACCACCACCATCATGCGTCGCTCACCGTGAAG"
    >}}

{{< primer-list-content 
        number = "1070"
        name = "for pGEX/p62"
        sequence = "CAAAGCATCCCCCGCCGTTGTGATAAAGTCGACTCGAGCG"
    >}}

{{< primer-list-content 
        number = "1071"
        name = "rev pGEX/p62-ATG"
        sequence = "CCTTCACGGTGAGCGACGCCATGAATACTGTTTCCTGTG"
    >}}

{{< primer-list-content 
        number = "1072"
        name = "for GBP/XbaI-ATG-HA"
        sequence = "TCTAGAATGTATCCGTATGATGTTCCGGATTATGCAGTTCAGCTGGTGGAAAG"
    >}}

{{< primer-list-content 
        number = "1073"
        name = "for RB/pRB10"
        sequence = "GCATTAGGATCCGCCACCATGGAAACCATCACCGTG"
    >}}

{{< primer-list-content 
        number = "1074"
        name = "for GBP/pRB10"
        sequence = "GCATTAGGATCCGCCACCATGGTGCAGCTGGTGGAG"
    >}}

{{< primer-list-content 
        number = "1075"
        name = "pMS_366/pADG355-csp-fwd"
        sequence = "AATGGATCAAGCGCAACAGC"
    >}}

{{< primer-list-content 
        number = "1076"
        name = "pMS_366/pADG355-csp-rev"
        sequence = "CACCACAAACAGCAGTCATACC"
    >}}

{{< primer-list-content 
        number = "1077"
        name = "pMS_366/pADG355-pbad-rev"
        sequence = "CGTTCTGATTTAATCTGTATCAGGCTG"
    >}}

{{< primer-list-content 
        number = "1078"
        name = "for FIS/4GGS"
        sequence = "GGCGGAAGCGGTGGTAGCGGCGGCAGCGGTGGTAGTACTAGTTACGTCCGCG"
    >}}

{{< primer-list-content 
        number = "1079"
        name = "rev FIS/pCDNA3.1"
        sequence = "CGGCCGCCACTGTGCTGGATTCAGGATTTGGACTTGGAC"
    >}}

{{< primer-list-content 
        number = "1080"
        name = "new for EGFP/pCDNA3.1"
        sequence = "TGTGGTGGAATTCTGCAGATGCCACCATGGTCAGTAAAGGTGAAGAG"
    >}}

{{< primer-list-content 
        number = "1081"
        name = "rev EGFP"
        sequence = "TTTATACAGCTCGTCCATACC"
    >}}

{{< primer-list-content 
        number = "1082"
        name = "rev EGFP/4GGS"
        sequence = "ACTACCACCGCTGCCGCCGCTACCACCGCTTCCGCCTTTATACAGCTCGTCCATACC"
    >}}

{{< primer-list-content 
        number = "1083"
        name = "rev mCh/4GGS"
        sequence = "ACTACCACCGCTGCCGCCGCTACCACCGCTTCCGCCCTTGTACAGCTCGTCCATGC"
    >}}

{{< primer-list-content 
        number = "1084"
        name = "rev mCh/pCDNA3.1"
        sequence = "CGGCCGCCACTGTGCTGGATTTACTTGTACAGCTCGTCCATGC"
    >}}

{{< primer-list-content 
        number = "1085"
        name = "for mCh/pCDNA3.1"
        sequence = "TGTGGTGGAATTCTGCAGATGCCACCATGGTGAGC"
    >}}

{{< primer-list-content 
        number = "1086"
        name = "new for GBP/pRB10"
        sequence = "TGTGGTGGAATTCTGCAGATGCCACCATGGTGCAGCTGGTGGAG"
    >}}

{{< primer-list-content 
        number = "1087"
        name = "new rev GBP/4GGS"
        sequence = "ACTACCTCCGCTACCGCCACTTCCACCGCTCCCGCCTGAGGAGACGGTGACC"
    >}}

{{< primer-list-content 
        number = "1088"
        name = "new for Rb/pRB10"
        sequence = "TGTGGTGGAATTCTGCAGATGCCACCATGGAAACCATCACCGTG"
    >}}

{{< primer-list-content 
        number = "1089"
        name = "new rev Rb/4GGS"
        sequence = "ACTACCTCCGCTACCGCCACTTCCACCGCTCCCGCCGGTGGGGCAGATGATG"
    >}}

{{< primer-list-content 
        number = "1090"
        name = "new rev LIRb/pRB10"
        sequence = "ACTACCTCCGCTACCGCCACTTCCACCGCTCCCGCC"
    >}}

{{< primer-list-content 
        number = "1091"
        name = "new rev A1E/pRB10"
        sequence = "ATCCAGCACAGTGGCGGCCGCTAACTGGACACTGTCACCTG"
    >}}

{{< primer-list-content 
        number = "1092"
        name = "for mTagBFP/4GGS"
        sequence = "GGCGGGAGCGGTGGAAGTGGCGGTAGCGGAGGTAGTGTTAGCAAGGGCGAAGAACTG"
    >}}

{{< primer-list-content 
        number = "1093"
        name = "rev mTagBFP/4GGS"
        sequence = "ACTACCACCGCTGCCGCCGCTACCACCGCTTCCGCCATTCAGCTTGTGGCCCAG"
    >}}

{{< primer-list-content 
        number = "1094"
        name = "for mCh"
        sequence = "ATGGTGAGCAAGGGCG"
    >}}

{{< primer-list-content 
        number = "1095"
        name = "mCherry-HATag_pET303_ins_rev"
        sequence = "TGGTGGTGGTGGTGCTCGAGTTACGCATAGTCTGGCACATCGTATGGGTACTTGTACAGCTCGTCCATGCC"
    >}}

{{< primer-list-content 
        number = "1096"
        name = "mCherry-HATag_pCDFDuet_ins_rev"
        sequence = "ATTAAGCTGCGCTAGTAGACTTACGCATAGTCTGGCACATCGTATGGGTACTTGTACAGCTCGTCCATGCC"
    >}}

{{< primer-list-content 
        number = "1097"
        name = "qpcr-16rRNA-MG1655-ref-rev"
        sequence = "TTTCACAACACGAGCTGACG"
    >}}

{{< primer-list-content 
        number = "1098"
        name = "qpcr-16rRNA-MG1655-ref-fwd"
        sequence = "TTCGATGCAACGCGAAGAAC"
    >}}

{{< primer-list-content 
        number = "1099"
        name = "rev mTagBFP2/pCDNA3.1"
        sequence = "ATCCAGCACAGTGGCGGCCGCTAATTCAGCTTGTGGCCCAG"
    >}}

{{< primer-list-content 
        number = "1100"
        name = "for mTagBFP/no OH"
        sequence = "GTTAGCAAGGGCGAAGAACTG"
    >}}

{{< primer-list-content 
        number = "1101"
        name = "rev mTagBFP/no OH"
        sequence = "ATTCAGCTTGTGGCCCAG"
    >}}

{{< primer-list-content 
        number = "1102"
        name = "rev mCherry"
        sequence = "cttgtacagctcgtccatgc"
    >}}

{{< primer-list-content 
        number = "1103"
        name = "rev mTagBFP2/HA-pRB10"
        sequence = "ATCCAGCACAGTGGCGGCCGCTATGCATAATCCGGAACATCATACGGATAATTCAGCTTGTGGCCCAG"
    >}}

{{< primer-list-content 
        number = "1104"
        name = "rev:pGEX,w/ATG"
        sequence = "CATGAATACTGTTTCCTGTG"
    >}}

{{< primer-list-content 
        number = "1105"
        name = "for:pGEX,w/TAA"
        sequence = "TAAAGTCGACTCGAGCG"
    >}}

{{< primer-list-content 
        number = "1106"
        name = "New for Xba1-ATG-HA-(m)GBP"
        sequence = "GTTTAACTTTAAGAAGGAGGTCTAGAATGTATCCGTATGATGTTCCGGATTATGCAGTGCAGCTGGTGGAGTC"
    >}}

{{< primer-list-content 
        number = "1107"
        name = "New rev Xho1-(m)GBP"
        sequence = "CTCAGTGGTGGTGGTGGTGGTGCTCGAGTGAGGAGACGGTGACCTG"
    >}}

{{< primer-list-content 
        number = "1108"
        name = "New for mTagBFP2"
        sequence = "GGCGGGAGCGGTGGAAGTGGCGGTAGCGGAGGTAGTATGAGCGAGCTGATTAAGG"
    >}}

{{< primer-list-content 
        number = "1109"
        name = "New rev mTagBFP2"
        sequence = "ACTACCACCGCTGCCGCCGCTACCACCGCTTCCGCCATTAAGCTTGTGCCCCAG"
    >}}

{{< primer-list-content 
        number = "1110"
        name = "New for Xba1-ATG-10xHis-(m)GBP"
        sequence = "GTTTAACTTTAAGAAGGAGGTCTAGAATGCATCATCATCACCATCACCATCATCATCATGTGCAGCTGGTGGAGTC"
    >}}

{{< primer-list-content 
        number = "1111"
        name = "new rev mTagBFP2-HA"
        sequence = "ATCCAGCACAGTGGCGGCCGCTATGCATAATCCGGAACATCATACGGATAATTAAGCTTGTGCCCCAG"
    >}}

{{< primer-list-content 
        number = "1112"
        name = "for pRB10/pcDNA seq"
        sequence = "GTCGTAACAACTCCGCC"
    >}}

{{< primer-list-content 
        number = "1113"
        name = "rev pRB10/pcDNA seq"
        sequence = "CAGATGGCTGGCAACTAG"
    >}}

{{< primer-list-content 
        number = "1114"
        name = "for pms366-qpcrPosCtrl"
        sequence = "GAATGTCACGAAATAGTCAACTCATTGAGTGCCTGATG"
    >}}

{{< primer-list-content 
        number = "1115"
        name = "for EGFP sdm"
        sequence = "GTAAAGGTGAgGAGCTGTTTACCG"
    >}}

{{< primer-list-content 
        number = "1116"
        name = "rev EGFP sdm"
        sequence = "TGACCATGGTGGCATCTG"
    >}}

{{< primer-list-content 
        number = "1117"
        name = "for mCh sdm"
        sequence = "AGAAGAAGACaATGGGCTGGG"
    >}}

{{< primer-list-content 
        number = "1118"
        name = "rev mCh sdm"
        sequence = "GCATTACGGGGCCGT"
    >}}

{{< primer-list-content 
        number = "1119"
        name = "MCS2-seq-fwd-us"
        sequence = "CCGCTCTAGATTTCAGTGC"
    >}}

{{< primer-list-content 
        number = "1120"
        name = "Enzyme pKNT25_RB_rev_6xHis_EcoRI"
        sequence = "TATAATGAATTCGTGGTGGTGGTGGTGGTGGGTGGGGCAGATGATGG"
    >}}

{{< primer-list-content 
        number = "1121"
        name = "Enzyme pKNT25_RB_rev_6xHis_GGS3_EcoRI"
        sequence = "TATAATGAATTCAGATCCGCCCGACCCACCCGAGCCACCGTGGTGGTGGTGGTGGTGGGTGGGGCAGATGATG"
    >}}

{{< primer-list-content 
        number = "1122"
        name = "Enzyme pKT25_RB_for_GGS3_XbaI"
        sequence = "ATTATATCTAGATGGTGGCTCGGGTGGGTCGGGCGGATCTATGGAAACCATCACCGTGAG"
    >}}

{{< primer-list-content 
        number = "1123"
        name = "Enzyme pKT25_RB_rev_6xHis_EcoRI"
        sequence = "TATAATGAATTCTTACTTACTTAGGTACCCGGGGATCCTTTAGTGGTGGTGGTGGTGGTGGGTGGGGCAGATGATGG"
    >}}

{{< primer-list-content 
        number = "1124"
        name = "Enzyme pUT18_eGFP_for_HindIII"
        sequence = "ATTATAAAGCTTAATGGTCAGTAAAGGTGAAGAGC"
    >}}

{{< primer-list-content 
        number = "1125"
        name = "Enzyme pUT18_eGFP_rev_HA_GGS3_EcoRI"
        sequence = "TATAATGAATTCTGAGATCCGCCCGACCCACCCGAGCCACCAGCGTAATCTGGAACATCGTATGGGTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1126"
        name = "Enzyme pUT18_mCherry_for_HindIII"
        sequence = "ATTATAAAGCTTAAGAATGGTGAGCAAGGGC"
    >}}

{{< primer-list-content 
        number = "1127"
        name = "Enzyme pUT18_mCherry_rev_HA_GGS3_EcoRI"
        sequence = "TATAATGAATTCTGAGATCCGCCCGACCCACCCGAGCCACCAGCGTAATCTGGAACATCGTATGGGTACTTGTACAGCTCGTCCATGC"
    >}}

{{< primer-list-content 
        number = "1128"
        name = "Enzyme pUT18C_eGFP_for_AccI"
        sequence = "GTCGACATTATATATGGTCAGTAAAGGTGAAGAGC"
    >}}

{{< primer-list-content 
        number = "1129"
        name = "Enzyme pUT18C_eGFP_for_GGS3_AccI"
        sequence = "GTCGACATTATATGGTGGCTCGGGTGGGTCGGGCGGATCTATGGTCAGTAAAGGTGAAGAGC"
    >}}

{{< primer-list-content 
        number = "1130"
        name = "Enzyme pUT18C_mCherry_for_AccI"
        sequence = "GTCGACATTATATAGAATGGTGAGCAAGGGC"
    >}}

{{< primer-list-content 
        number = "1131"
        name = "Enzyme pUT18C_mCherry_for_GGS3_AccI"
        sequence = "GTCGACATTATATGGTGGCTCGGGTGGGTCGGGCGGATCTAGAATGGTGAGCAAGGGC"
    >}}

{{< primer-list-content 
        number = "1132"
        name = "Enzyme T18_eGFP_rev_HA_EcoRI"
        sequence = "TATAATGAATTCTGAGCGTAATCTGGAACATCGTATGGGTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1133"
        name = "Enzyme T18_mCherry_rev_HA_EcoRI"
        sequence = "TATAATGAATTCTGAGCGTAATCTGGAACATCGTATGGGTACTTGTACAGCTCGTCCATGC"
    >}}

{{< primer-list-content 
        number = "1134"
        name = "Enzyme T25_RB_for_XbaI"
        sequence = "ATTATATCTAGATATGGAAACCATCACCGTGAG"
    >}}

{{< primer-list-content 
        number = "1135"
        name = "for:RB-degr"
        sequence = "GTCCAGTGTGGTGGAATTC"
    >}}

{{< primer-list-content 
        number = "1136"
        name = "rev:RB-degr"
        sequence = "GCTGGATTCAAGATGACACAG"
    >}}

{{< primer-list-content 
        number = "1137"
        name = "rev:RB-degr/pRB10-overlap"
        sequence = "CTCGAGCGGCCGCCACTGTGCTGGATTCAAGATGACACAG"
    >}}

{{< primer-list-content 
        number = "1138"
        name = "rev:RB-BFP-HA"
        sequence = "CTTGTGTCCGAGTTTAGATGG"
    >}}

{{< primer-list-content 
        number = "1139"
        name = "rev:RB-BFP-HA/pRB10-overlap"
        sequence = "CTCGAGCGGCCGCCACTGTGCTGGATTCAAGCATAATCGGGGACATCATATG"
    >}}

{{< primer-list-content 
        number = "1140"
        name = "for:GBP sdm"
        sequence = "taaCTCGAGCACCACCAC"
    >}}

{{< primer-list-content 
        number = "1141"
        name = "rev:GBP sdm"
        sequence = "TGAGGAGACGGTGACC"
    >}}

{{< primer-list-content 
        number = "1142"
        name = "pCDFDuet-MCS2-amp-fwd"
        sequence = "TGTACACGGCCGCATAATCG"
    >}}

{{< primer-list-content 
        number = "1143"
        name = "pCDFDuet-MCS2-amp-rev"
        sequence = "TGTGCTTCTCAAATGCCTGAGG"
    >}}

{{< primer-list-content 
        number = "1144"
        name = "New rev:RB-degr"
        sequence = "CTAGACTCGAGCGGCC"
    >}}

{{< primer-list-content 
        number = "1145"
        name = "qpcr-pos-ctrl"
        sequence = "CATTCAGTTCGCTGCGC"
    >}}

{{< primer-list-content 
        number = "1146"
        name = "qpcr-pCDFDuetr-ref-fwd"
        sequence = "TACTGCGCTGTACCAAATGC"
    >}}

{{< primer-list-content 
        number = "1147"
        name = "qpcr-pCDFDuetr-ref-rev"
        sequence = "GAACTCTTTGATCCGGTTCCTG"
    >}}

{{< primer-list-content 
        number = "1148"
        name = "EGFP-pCDFDuet-MCS1-ins-for"
        sequence = "ACTTTAATAAGGAGATATACCATGGTCAGTAAAGGTGAAGAGC"
    >}}

{{< primer-list-content 
        number = "1149"
        name = "EGFP-HATag-pCDFDuet-MCS1-ins-rev"
        sequence = "TTAAGCATTATGCGGCCGCAAGCTTTTATCACGCATAGTCTGGCACATCGTATGGGTATTTATACAGCTCGTCCATACCC"
    >}}

{{< primer-list-content 
        number = "1150"
        name = "mCherry-pCDFDuet-MCS2-ins-fwd"
        sequence = "GTATAAGAAGGAGATATACATATGGTGAGCAAGGGCGAG"
    >}}

{{< primer-list-content 
        number = "1151"
        name = "mCherry-HisTag-pCDFDuet-MCS2-ins-rev"
        sequence = "CAGCGGTTTCTTTACCAGACTCGAGTTATCAATGATGATGATGGTGATGGTGATGATGATGCTTGTACAGCTCGTCCATGC"
    >}}

{{< primer-list-content 
        number = "1152"
        name = "Repe-pCDFDuet-MCS2-ins-fwd"
        sequence = "GTATAAGAAGGAGATATACATATGGAGACTATCACTGTTTCCA"
    >}}

{{< primer-list-content 
        number = "1153"
        name = "Repe-HisTag-pCDFDuet-MCS2-ins-rev"
        sequence = "CAGCGGTTTCTTTACCAGACTCGAGTTATCAATGATGATGATGGTGATGGTGATGATGATGCGTCGGGCAGATAATGG"
    >}}

{{< primer-list-content 
        number = "1154"
        name = "EGFP-NdeI-mutation-fwd"
        sequence = "ATCCGGACCACATGAAACAGC"
    >}}

{{< primer-list-content 
        number = "1155"
        name = "EGFP-NdeI-mutation-rev"
        sequence = "AACGTGAGAAGCACTG"
    >}}

{{< primer-list-content 
        number = "1156"
        name = "mCherry-NcoI-mutation-fwd"
        sequence = "AGAAGAAGACGATGGGCTGGG"
    >}}

{{< primer-list-content 
        number = "1157"
        name = "mCherry-NcoI-mutation-rev"
        sequence = "GCATTACGGGGCCGT"
    >}}

{{< primer-list-content 
        number = "1158"
        name = "TB183"
        sequence = "GCGGATAACAATTTCACACAG"
    >}}

{{< primer-list-content 
        number = "1159"
        name = "TB675"
        sequence = "CTACTCAGGAGAGCGTTCAC"
    >}}

{{< primer-list-content
number = "1160"
name = "for:(m)GBP/pET303"
sequence = "GTTTAACTTTAAGAAGGAGGTCTAGAATGGTGCAGCTGGTGGAGTC"
>}}

{{< primer-list-content
number = "1161"
name = "q:rb-1_fwd"
sequence = "CGTACCTCAATCTGGGTCAG"
>}}

{{< primer-list-content
number = "1162"
name = "q:rb-2_fwd"
sequence = "GAAGGAACTCCAACTGTGGG"
>}}

{{< primer-list-content
number = "1163"
name = "q:rb-3_fwd"
sequence = "GACGTACCTCAATCTGGCG"
>}}

{{< primer-list-content
number = "1164"
name = "q:rb-4_fwd"
sequence = "CGGAACTCGATCTGAGCTATAACC"
>}}

{{< primer-list-content
number = "1165"
name = "q::rb_rev"
sequence = "AGACGCAGGTCTTTCAGTTG"
>}}

{{< primer-list-content
number = "1166"
name = "rev:GBP/GGSGG-10xHis-TAA/pET"
sequence = "GTGGTGGTGGTGGTGCTCGAGTTAATGATGATGATGGTGATGGTGATGATGATGACCGCCGCTACCGCCTGAGGAGACGGTGACCTG"
>}}

{{< primer-list-content
number = "1167"
name = "rev:GBP/GGSGG-HA-TAA/pET"
sequence = "GTGGTGGTGGTGGTGCTCGAGTTATGCATAATCCGGAACATCATACGGATAACCGCCGCTACCGCCTGAGGAGACGGTGACCTG"
>}}

{{< primer-list-content
number = "1168"
name = "long for mTagBFP2"
sequence = "TCACCGTCTCCTCAGGCGGGAGCGGTGGAAGTGGCGGTAGCGGAGGTAGTATGAGCGAGCTGATTAAGG"
>}}

{{< primer-list-content
number = "1169"
name = "long rev mTagBFP2"
sequence = "ACATCATACGGATAACTACCACCGCTGCCGCCGCTACCACCGCTTCCGCCATTAAGCTTGTGCCCCAG"
>}}

{{< primer-list-content
number = "1170"
name = "for:A1E/pET"
sequence = "GTTTAACTTTAAGAAGGAGGTCTAGAATGGAAGTGCAGCTGCAAGC"
>}}

{{< primer-list-content
number = "1171"
name = "rev:A1E/pET"
sequence = "GTGGTGGTGGTGGTGCTCGAGTTATGCATAATCCGGAACATCATACGGATAACCGCCGCTACCGCCACTGGACACTGTCACCTG"
>}}

{{< primer-list-content
number = "1172"
name = "for:p62/pET"
sequence = "GTTTAACTTTAAGAAGGAGGTCTAGAATGGCGTCGCTCACCG"
>}}

{{< primer-list-content
number = "1173"
name = "rev:p62-2GGS-10xHis/pET"
sequence = "GTGGTGGTGGTGGTGCTCGAGTTAATGATGATGATGGTGATGGTGATGATGATGACCGCCGCTACCGCCTCACAACGGCGGGGGATG"
>}}

{{< primer-list-content
number = "1174"
name = "Enzyme T25_mod_RB_for_XbaI"
sequence = "ATTATATCTAGATATGGAGACTATCACTGTTTCCAC"
>}}

{{< primer-list-content
number = "1175"
name = "Enzyme pKT25_mod_RB_rev_6xHis_EcoRI"
sequence = "TATAATGAATTCTTACTTACTTAGGTACCCGGGGATCCTTTAGTGGTGGTGGTGGTGGTGCGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1176"
name = "Enzyme pKT25_mod_RB_for_GGS3_XbaI"
sequence = "ATTATATCTAGATGGTGGCTCGGGTGGGTCGGGCGGATCTATGGAGACTATCACTGTTTCCAC"
>}}

{{< primer-list-content
number = "1177"
name = "Enzyme pKNT25_mod_RB_rev_6xHis_GGS3_EcoRI"
sequence = "TATAATGAATTCGTGGTGGTGGTGGTGGTGCGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1178"
name = "Enzyme pKNT25_mod_RB_rev_6xHis_EcoRI"
sequence = "TATAATGAATTCAGATCCGCCCGACCCACCCGAGCCACCGTGGTGGTGGTGGTGGTGCGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1179"
name = "Enzyme pUT18C_eGFP_for_GGS3_SalI"
sequence = "TATAATGTCGACGGTGGCTCGGGTGGGTCGGGCGGATCTATGGTCAGTAAAGGTGAAGAGC"
>}}

{{< primer-list-content
number = "1180"
name = "Enzyme pUT18C_eGFP_for_SalI"
sequence = "TATAATGTCGACATGGTCAGTAAAGGTGAAGAGC"
>}}

{{< primer-list-content
number = "1181"
name = "Enzyme pUT18C_mCherry_for_GGS3_SalI"
sequence = "TATAATGTCGACGGTGGCTCGGGTGGGTCGGGCGGATCTAGAATGGTGAGCAAGGGC"
>}}

{{< primer-list-content
number = "1182"
name = "Enzyme pUT18C_mCherry_for_SalI"
sequence = "TATAATGTCGACAGAATGGTGAGCAAGGGC"
>}}

{{< primer-list-content
number = "1183"
name = "cPCR pKNT25_for"
sequence = "GCTATGACCATGATTACGCC"
>}}

{{< primer-list-content
number = "1184"
name = "cPCR pKNT25_rev"
sequence = "CCTTGATGCCATCGAGTAC"
>}}

{{< primer-list-content
number = "1185"
name = "cPCR pKT25_for"
sequence = "ATTCGGTGACCGATTACCTG"
>}}

{{< primer-list-content
number = "1186"
name = "cPCR pKT25_rev"
sequence = "TTTTCCCAGTCACGACGTTG"
>}}

{{< primer-list-content
number = "1187"
name = "cPCR pUT18_for"
sequence = "GTGAGCGGATAACAATTTCACAC"
>}}

{{< primer-list-content
number = "1188"
name = "cPCR pUT18_rev"
sequence = "TCCACAACAAGTCGATGCG"
>}}

{{< primer-list-content
number = "1189"
name = "cPCR pUT18C_for"
sequence = "GGATGTACTGGAAACGGTG"
>}}

{{< primer-list-content
number = "1190"
name = "cPCR pUT18C_rev"
sequence = "GGCATCAGAGCAGATTGTAC"
>}}

{{< primer-list-content
number = "1191"
name = "c::rinr_f"
sequence = "GAACTCCAACTGTGGGCC"
>}}

{{< primer-list-content
number = "1192"
name = "c::rinrd_f"
sequence = "GCTCCGCCTGAGAGTC"
>}}

{{< primer-list-content
number = "1193"
name = "q-ramp_f"
sequence = "GGCGAGGTGTTTTAATC"
>}}

{{< primer-list-content
number = "1194"
name = "q-ramp_r"
sequence = "GCCAAAACAGCCAAG"
>}}

{{< primer-list-content
number = "1195"
name = "new rev pET-p62-GGSGG-10xHis"
sequence = "GTGGTGGTGGTGGTGCTCGAGTTAATGATGATGATGGTGATGGTGATGATGATGACCGCCGCTACCGCCCAACGGCGGGGGATG"
>}}

{{< primer-list-content
number = "1196"
name = "Enzyme pUT18C_eGFP_for_GGS3_SalI v2"
sequence = "TATAATGTCGACTGGTGGCTCGGGTGGGTCGGGCGGATCTATGGTCAGTAAAGGTGAAGAGC"
>}}

{{< primer-list-content
number = "1197"
name = "Enzyme pUT18C_eGFP_for_SalI v2"
sequence = "TATAATGTCGACTATGGTCAGTAAAGGTGAAGAGC"
>}}

{{< primer-list-content
number = "1198"
name = "Enzyme pUT18C_mCherry_for_GGS3_SalI v2"
sequence = "TATAATGTCGACTGGTGGCTCGGGTGGGTCGGGCGGATCTAGAATGGTGAGCAAGGGC"
>}}

{{< primer-list-content
number = "1199"
name = "Enzyme pUT18C_mCherry_for_SalI v2"
sequence = "TATAATGTCGACTAGAATGGTGAGCAAGGGC"
>}}

{{< primer-list-content
number = "1200"
name = "cPCR eGFP_for v2"
sequence = "ATGGTCAGTAAAGGTGAAGAGC"
>}}

{{< primer-list-content
number = "1201"
name = "cPCR eGFP_rev v2"
sequence = "TTTATACAGCTCGTCCATACCC"
>}}

{{< primer-list-content
number = "1202"
name = "cPCR mCherry_for v2"
sequence = "AGAATGGTGAGCAAGGGC"
>}}

{{< primer-list-content
number = "1203"
name = "cPCR mCherry_rev v2"
sequence = "CTTGTACAGCTCGTCCATG"
>}}

{{< primer-list-content
number = "1204"
name = "cPCR RB_for v2"
sequence = "ATGGAAACCATCACCGTGAG"
>}}

{{< primer-list-content
number = "1205"
name = "cPCR RB_rev v2"
sequence = "GGTGGGGCAGATGATGG"
>}}

{{< primer-list-content
number = "1206"
name = "cPCR ssDNA_RB_for v2"
sequence = "ATGGAGACTATCACTGTTTCCAC"
>}}

{{< primer-list-content
number = "1207"
name = "cPCR ssDNA_RB_rev v2"
sequence = "CGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1208"
name = "Enzyme pKNT25_mod_RB_rev_6xHis_EcoRI v2"
sequence = "TATAATGAATTCATGTGGTGGTGGTGGTGGTGCGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1209"
name = "Enzyme pKNT25_mod_RB_rev_6xHis_GGS3_EcoRI v2"
sequence = "TATAATGAATTCATAGATCCGCCCGACCCACCCGAGCCACCGTGGTGGTGGTGGTGGTGCGTCGGGCAGATAATGGAAC"
>}}

{{< primer-list-content
number = "1210"
name = "bGH-pA-Term seq"
sequence = "CCAGTTTGGAACAAGAGTC"
>}}

{{< primer-list-content
number = "1211"
name = "pKNT25_unmod-RB_rev_6xHis_GGS3_EcoRI v2"
sequence = "TATAATGAATTCCCAGATCCGCCCGACCCACCCGAGCCACCGTGGTGGTGGTGGTGGTGGGTGGGGCAGATGATGG"
>}}


{{< /primer-list >}}