---
title: Human Practices
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/human-practices.jpg'
description: "Speak so that I see you."
sidebaroverlay: true
headerTitle: true
layout: "single-no-sidebar"
js: "human-practices.js"
toc:
  - id: "hp"
    text: "Human practices"
  - id: "ihp"
    text: "Integrated Human Practices"
---

<header class="f1 mt3 mb1 tc verdana" style="color:#30646d">Human Practices</header>


<div class="nested-copy-line-height lh-copy tj f4 nested-links box-with-shadow verdana" style="margin-left: 300px; margin-right: 5%">
    Human Practices Text Yay
</div>

<header class="f1 mt3 mb1 tc verdana" style="color:#30646d">Integrated Human Practices</header>

<div>
    <div class="image-container verdana">
        <img src="https://static.igem.wiki/teams/5672/humanpractices/ihp-background2.svg"></img>
        {{< hp-human-button name="Jung" X="39" Y="28" >}}
        {{< hp-human-button name="Kraft" X="48" Y="30" >}}
        {{< hp-human-button name="Babic" X="32" Y="40" >}}
        {{< hp-human-button name="Römer" X="27" Y="50" >}}
        {{< hp-human-button name="Ganley" X="20" Y="57" >}}
        {{< hp-human-button name="Huesgen" X="36" Y="48" >}}
        {{< hp-human-button name="Dierig" X="31" Y="59" >}}
        {{< hp-human-button name="Salavei" X="46" Y="52" >}}
        {{< hp-human-button name="Gensch" X="58" Y="30" >}}
        {{< hp-human-button name="Boehm" X="69" Y="26" >}}
        {{< hp-human-button name="Delgado" X="53" Y="42" >}}
        {{< hp-human-button name="Koch" X="87" Y="38" >}}
        {{< hp-human-button name="Bouveret" X="68" Y="52" >}}
        {{< hp-human-button name="Icking" X="87" Y="52" >}}
        {{< hp-human-button name="Cocioba" X="75" Y="63" >}}
        {{< hp-human-button name="Schwab" X="34" Y="89" >}}
        {{< hp-human-button name="Iannetti" X="70" Y="87" >}}
        {{< hp-human-button name="Schäfer" X="81" Y="88" >}}
        <button class="sun-person" id="Boldt" style="left:96.7%; top:5%;" onclick="showPopup()">
            <div class="hp-button-text" style="margin-left: -100px; margin-right: 0px">
                Boldt
            </div>
        </button>
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" style="display: none" id="person-popup">
        <div style="display: grid; grid-template-columns: 200px 1fr; width: 100%; height: 200px">
            <img src="https://static.igem.wiki/teams/5672/humanpractices/stare.webp" style="border-radius: 5%; grid-column-start: 1"/>
            <div style="position: relative; margin-left: 4%">
                <div style="grid-column-start: 2; display: grid; grid-template-columns: 1fr 50px; column-gap: 5px; height: 50px"> 
                    <div id="person-name" style="color: #911b29; font-weight: bold; grid-column-start: 1">
                        Name
                    </div>
                    <button id="hp-exit-button" style="grid-column-start: 2" onclick="hidePopup()"></button>
                </div>
                <div id="person-field" style="position: absolute; display: flex; height: 50px; top: 33%">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/field-of-study-new.svg" style="height: 100%; width: 50px"/>
                    <div style="margin-left: 20px">
                        <span style="color: #911b29">Field of Study</span><br>Test
                    </div>
                </div> 
                <div id="person-research" style="position: absolute; display: flex; height: 50px; top: 66%">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/research-new.svg" style="height: 100%; width: 50px"/>
                    <div style="margin-left: 20px">
                        <span style="color: #911b29">Research</span><br>Test
                    </div>
                </div>
            </div>
        </div>
        <div>
            <span style="font-size: 25px; font-weight: bold; color: #911b29">Purpose</span><br>Purpose here
        </div>
        <div>
            <span style="font-size: 25px; font-weight: bold; color: #911b29">Contribution</span><br>Contribution here
        </div>
    </div>
</div>

<div style="margin-left: 300px; margin-right: 5%">
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="jung-text">
        <h3>Prof. Dr. Manfred Jung</h3>
        Text about Jung here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="babic-text">
        <h3>Riccardo Babic</h3>
        Text about Babic here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="kraft-text">
        <h3>Prof. Claudine Kraft</h3>
        Text about Kraft here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="salavei-text">
        <h3>Pavel Salavei</h3>
        Text about Salavei here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="huesgen-text">
        <h3>Pitter Huesgen</h3>
        Text about Huesgen here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="delgado-text">
        <h3>Alejandro Gonzales Delgado</h3>
        Text about Delgado here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="boehm-text">
        <h3>Dr. Thomas Boehm</h3>
        Text about Boehm here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="bouveret-text">
        <h3>Dr. Emanuelle Bouveret</h3>
        Text about Bouveret here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="roemer-text">
        <h3>Prof. Dr. Winfried Römer</h3>
        Text about Römer here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="icking-text">
        <h3>Leon-Samuel Icking</h3>
        Text about Icking here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="cocioba-text">
        <h3>Sebastian Cocioba</h3>
        Text about Cocioba here
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" id="boldt-text">
        <h3>Dr. Joachim Boldt</h3>
        Text about Boldt here
    </div>
</div>
