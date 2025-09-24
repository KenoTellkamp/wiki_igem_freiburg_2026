---
title: Human Practices
featured_image: 'https://static.igem.wiki/teams/5057/featuredimages/human-practices.jpg'
description: "Speak so that I see you."
layout: "single-no-sidebar"
js: "human-practices.js"
---


<header class="f1 athelas mt3 mb1 tc" style="color:#30646d">Human Practices</header>

<div>
    <div class="image-container">
        <img src="https://static.igem.wiki/teams/5672/humanpractices/ihp12-no-people.svg"></img>
        <button class="human-button" id="Jung" style="left:24%; top:31%" onclick="showPopup()">
            <div class="button-text">
                Jung
            </div>
        </button>
        <button class="human-button" id="Babic" style="left:11%; top:55%" onclick="window.location.href='#babic-text'">
            <div class="button-text">
                Babic
            </div>
        </button>
        <button class="human-button" id="Kraft" style="left:36%; top:42%" onclick="window.location.href='#kraft-text'">
            <div class="button-text">
                Kraft
            </div>
        </button>
        <button class="human-button" id="Salavei" style="left:32%; top:56%" onclick="window.location.href='#salavei-text'">
            <div class="button-text">
                Salavei
            </div>
        </button>
        <button class="human-button" id="Huesgen" style="left:16%; top:63%" onclick="window.location.href='#huesgen-text'">
            <div class="button-text">
                Huesgen
            </div>
        </button>
        <button class="human-button" id="Delgado" style="left:45%; top:52%" onclick="window.location.href='#delgado-text'">
            <div class="button-text">
                Delgado
            </div>
        </button>
        <button class="human-button" id="Boehm" style="left:58%; top:26%" onclick="window.location.href='#boehm-text'">
            <div class="button-text">
                Boehm
            </div>
        </button>
        <button class="human-button" id="Bouveret" style="left:61%; top:52%" onclick="window.location.href='#bouveret-text'">
            <div class="button-text">
                Bouveret
            </div>
        </button>
        <button class="human-button" id="Römer" style="left:81%; top:40%" onclick="window.location.href='#roemer-text'">
            <div class="button-text">
                Römer
            </div>
        </button>
        <button class="human-button" id="Icking" style="left:83%; top:55%" onclick="window.location.href='#icking-text'">
            <div class="button-text">
                Icking
            </div>
        </button>
        <button class="human-button" id="Cocioba" style="left:78%; top:69%" onclick="window.location.href='#cocioba-text'">
            <div class="button-text">
                Cocioba
            </div>
        </button>
        <button class="sun-person" id="Boldt" style="left:96.7%; top:5%;" onclick="window.location.href='#boldt-text'">
            <div class="button-text">
                Boldt
            </div>
        </button>
        <div id="Team">
            <button class="human-button" id="Team1" style="left:37%; top: 31%" onclick="window.location.href='../team-members'"></button>
            <button class="human-button" id="Team3" style="left:41%; top: 31%" onclick="window.location.href='../team-members'"></button>
            <button class="human-button" id="Team2" style="left:39%; top: 32%" onclick="window.location.href='../team-members'">
                <div class="button-text">
                    Team
                </div>
            </button> <!-- 2 in front so the text isn't hidden behind 3 -->
        </div>
    </div>
    <div class="nested-copy-line-height lh-copy tj f4 nested-links w-100 box-with-shadow" style="display: block" id="person-popup">
        <div style="display: inline-flex">
            <img src="https://static.igem.wiki/teams/5672/larrys/larry-with-background.svg" style="width: 20%; height: auto"/>
            <div style="width: 80%; height: 20%">
                <div style="display: grid; grid-template-columns: 1fr 5%; column-gap: 5px"> 
                    <div id="person-name">
                        Name
                    </div>
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/exit.svg" onclick="hidePopup()"/>
                </div>
                <div id="person-field" style="display: flex">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/field-of-study.svg" style="width: 7%; padding: 5px"/>
                    <div>
                        <span style="color: #911b29">Field of Study</span><br>Test
                    </div>
                </div> 
                <div id="person-research" style="display: flex">
                    <img src="https://static.igem.wiki/teams/5672/humanpractices/research.svg" style="width: 7%; padding: 5px"/>
                    <div>
                        <span style="color: #911b29">Research</span><br>Test
                    </div>
                </div>
            </div>
        </div>
        <div style="color: #5aaeae">
            <span style="font-size: 25px; font-weight: bold">Purpose</span><br>Purpose here
        </div>
        <div style="color: #5aaeae">
            <span style="font-size: 25px; font-weight: bold">Contribution</span><br>Contribution here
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
