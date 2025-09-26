---
title: Human Practices
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/human-practices.jpg'
description: "Speak so that I see you."
sidebar: false
headerTitle: false
layout: "single-no-sidebar"
js: "human-practices.js"
---


<header class="f1 athelas mt3 mb1 tc" style="color:#30646d">Human Practices</header>

<div>
    <div class="image-container">
        <img src="https://static.igem.wiki/teams/5672/humanpractices/ihp12-no-people.svg"></img>
        {{< hp-human-button name="Jung" X="24" Y="31" >}}
        {{< hp-human-button name="Babic" X="11" Y="55" >}}
        {{< hp-human-button name="Kraft" X="36" Y="42" >}}
        {{< hp-human-button name="Salavei" X="32" Y="56" >}}
        {{< hp-human-button name="Huesgen" X="16" Y="63" >}}
        {{< hp-human-button name="Delgado" X="45" Y="52" >}}
        {{< hp-human-button name="Boehm" X="58" Y="26" >}}
        {{< hp-human-button name="Bouveret" X="61" Y="52" >}}
        {{< hp-human-button name="Römer" X="81" Y="40" >}}
        {{< hp-human-button name="Icking" X="83" Y="55" >}}
        {{< hp-human-button name="Cocioba" X="78" Y="69" >}}
        <button class="sun-person" id="Boldt" style="left:96.7%; top:5%;" onclick="showPopup()">
            <div class="hp-button-text">
                Boldt
            </div>
        </button>
        <div id="Team">
            <button class="human-button" id="Team1" style="left:37%; top: 31%" onclick="window.location.href='../team-members'"></button>
            <button class="human-button" id="Team3" style="left:41%; top: 31%" onclick="window.location.href='../team-members'"></button>
            <button class="human-button" id="Team2" style="left:39%; top: 32%" onclick="window.location.href='../team-members'">
                <div class="hp-button-text">
                    Team
                </div>
            </button> <!-- 2 in front so the text isn't hidden behind 3 -->
        </div>
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" style="display: none" id="person-popup">
        <div style="display: inline-flex">
            <img src="https://static.igem.wiki/teams/5672/humanpractices/stare.webp" style="width: 20%; height: auto; border-radius: 5%"/>
            <div style="width: 80%; height: 20%; margin-left: 4%">
                <div style="display: grid; grid-template-columns: 1fr 5%; column-gap: 5px"> 
                    <div id="person-name" style="color: #911b29; font-weight: bold; font-size: 25px; height: 100%">
                        Name
                    </div>
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/exit.svg" onclick="hidePopup()"/>
                </div>
                <div id="person-field" style="display: flex; margin-top: 25px">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/field-of-study.svg" style="width: 7%"/>
                    <div style="margin-left: 20px">
                        <span style="color: #911b29">Field of Study</span><br>Test
                    </div>
                </div> 
                <div id="person-research" style="display: flex">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/research.svg" style="width: 7%"/>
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

<div style="width: 90%; margin-left: 5%">
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" style="display: inline-flex">
        <img src="https://static.igem.wiki/teams/5672/humanpractices/stare.webp" style="width: 20%; height: auto; border-radius: 5%"/>
        <div style="width: 80%; height: 20%; margin-left: 4%">
            <div style="display: grid; grid-template-columns: 1fr 5%; column-gap: 5px"> 
                <div id="person-name" style="color: #911b29; font-weight: bold; font-size: 25px; height: 100%">
                    Cat
                </div>
                <img src="https://static.igem.wiki/teams/5672/humanpractices/exit.svg" onclick="hidePopup()"/>
            </div>
            <div id="person-field" style="display: flex; margin-top: 25px">
                <img src="https://static.igem.wiki/teams/5672/humanpractices/field-of-study.svg" style="width: 7%"/>
                <div style="margin-left: 20px">
                    <span style="color: #911b29">Field of Study</span><br>Arson
                </div>
            </div> 
            <div id="person-research" style="display: flex">
                <img src="https://static.igem.wiki/teams/5672/humanpractices/research.svg" style="width: 7%"/>
                <div style="margin-left: 20px">
                    <span style="color: #911b29">Research</span><br>Burning properties of various substances, Law
                </div>
            </div>
        </div>
    </div>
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
