# WebGL Projekt 
# ![Alt-Text](./images/pngegg.png) Gallerie

## Inhaltsverzeichnis
1. [Hochschule Hannover Fakultät IV](#hochschule-hannover-fakultät-iv)
2. [Teammitglieder](#teammitglieder)
3. [Projektbeschreibung](#projektbeschreibung)
4. [Steuerung](#steuerung)
5. [Startanleitung](#startanleitung)
6. [Für die Unit Tests](#für-die-unit-tests)
7. [Projektstruktur](#projektstruktur)
8. [Medien & Quellen](#medien--quellen)
9. [Hinweise zur Entwicklung](#hinweise-zur-entwicklung)
10. [Über Iron Maiden](#über-iron-maiden)
11. [Lizenz](#lizenz)


---


## Hochschule Hannover Fakultät IV 
**Kurs:** Computergrafik 1 (MDI) – SS 2025  
**Dozent:** Prof. Dr. Dennis Allerkamp  
**Abgabe:** 20. Juni 2025

---

## Teammitglieder
| Name       | Aufgabe                                                                                                                                                                                                                            |
|------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Christian  | Kamera-Rotation, Matrix-Funktionen bearbeitet, Dokumentation                                                                                                                                                                                                     |
| Timo       | Idee zum Projekt, Objekt-Integration, Skybox-Implementierung, UI, Sliders, Kamera-Rotation, Animation von Objekten, Videos in Fernseher eingebaut, 3D-Modelle erstellt (zum Teil schon 2024), Texturen gezeichnet (zum Teil schon 2024), README |
| Daria      | Texturen einbauen, Videos als Textur einlesen, Unit-Tests, Skybox, README                                                                                                                                                          |
| Niko       | Idee zum Projekt, UI, Sliders, README, Licht                                                                                                                                                                                       |

---

## Projektbeschreibung
Dieses Projekt ist eine interaktive 3D-Galerie im Stil von Iron Maiden. Ziel ist es, eine immersive Umgebung zu schaffen, die die ikonischen Designs und Kunstwerke der Band präsentiert. Die Galerie verfügt über drei Lampen, deren Lichtintensität per Slider angepasst werden kann. Weiterhin kann man die Größe der Leinwand anpassen (Fullscreen und Taskleiste ausblenden) sowie Videos
im Fernseher abspielen lassen und die Lautsstärke regeln.

---

## Steuerung
| Taste | Funktion                     |
|-------|------------------------------|
| W/S   | Vor/Zurück                   |
| A/D   | Links/Rechts                 |
| Strg  | Crouch                       |
| P     | Pause ein-/ausschalten und Slidermenü |

**Slider-Steuerung:**
1. **1er Slider:** Kamera Field of View  
2. **2er Slider:** Near Plane  
3. **3er Slider:** Far Plane
4. **4er Slider:** Lichtintensität der Lampen
5. **5er Dropdown:** Video Auswahl
6. **5er Slider:** Video Lautstärke 

---

## Startanleitung
1. Öffne das Projekt in Visual Studio Code.  
2. Rechtsklick auf die `index.html` und im Kontextmenü `Open with Live Server` auswählen.  
3. Die Galerie wird im Browser gestartet.

## Für die Unit Tests:
1. Öffne die Datei unitTests.js in dem javascript Ordner
2. Klicke auf Run Code (Ctrl+Alt+N) um die Unit Tests auszuführen 
3. Die Ergebnisse werden im Output ausgegeben 

---

## Projektstruktur
```
📁 Iron-Maiden-Projekt
└──Abgabe_grey/
    ├──3dModels/
    |   ├──covers/
    |   |  └── ...
    |   ├──Fernseher/
    |   |  └── ...
    |   ├──paintings/
    |   |  └── ...
    |   ├──room/
    |   |  └── ...
    |   ├──sofa/
    |   |  └── ...
    |   ├──spitfire/
    |   |  └── ...
    |   └──union_jack/
    |      └── ...
    |──images/
    |   └── ...
    |──javascript/
    |   └── ...
    |──shader/
    |   └── ...
    |──skybox/
    |   └── ...
    ├── index.html
    ├── index.css
    └── README.md
```

---

## Medien & Quellen
### Schriftarten
- **Iron Maiden Font:**  
  Die Schriftart für das Projekt stammt von [dafont.com](https://www.dafont.com/de/iron-maiden.font).

### Hintergrundbilder
- **Galerie-Hintergrund:**  
  Das Hintergrundbild wurde von Behance bezogen:  
  [Iron Maiden Background](https://mir-s3-cdn-cf.behance.net/project_modules/1400/c088c251758245.58f8cf0a77281.jpg).

### 3D-Modelle
- Die 3D-Modelle wurden mit Maya erstellt und in den Unterordnern (`covers`, `paintings`, etc.) organisiert.
- Die Texturen der 3D-Modelle wurden von Timo-Vincent in Photoshop gezeichnet.
- Die Skybox Textur wurde von den Teammitgliedern Timo-Vincent und Daria in Photoshop gezeichnet.

### Videos
- Die Videos die im Fernseher gezeigt werden kann man über folgende Quellen finden:

  ["The Number of The Beast"] The Number Of the Beast (Official Video)
    (https://www.youtube.com/watch?v=WxnN05vOuSM&list=RDWxnN05vOuSM&start_radio=1)   
  ["Run to the Hills"] Iron Maiden - Run to the Hills (Official Video) 
    https://www.youtube.com/watch?v=86URGgqONvA&list=RD86URGgqONvA&start_radio=1)   
  [The Trooper] Iron Maiden - The Trooper (Official Video) 
    (https://www.youtube.com/watch?v=X4bgXH3sJ2Q&list=RDX4bgXH3sJ2Q&start_radio=1)   
  ["Aces High"] Iron Maiden -Aces High (Official Video) (https://www.youtube.com/watch?v=Xg9aQvjMS60&list=RDXg9aQvjMS60&start_radio=1)  
  ["Cat Battle"] Uni the Cat in Super Mario Galaxy (https://www.youtube.com/watch?v=eKXNxRZIqE8)

### Album-Cover, Art-Work und Aufdrücke bzw. Aufkleber

Auch wenn die Texturen zu 90 Prozent selbstgezeichnet sind, so befinden sich in ihnen zum Teil auch externe Medien, welche in die Textur mit eingearbeitet sind, z.B. die Alben-Cover oder Aufkleber auf dem Fernseher. Wobei hier aber auch bei den ersteren Öl-Farben-Filter draufgelegt wurde, um den Grafikstil etwas anzupassen.

- Cover: Iron Maiden: https://i.discogs.com/2x2keuaV9R7MVGoW6jbE5-FOLQdPTaflgz3jSHaCewQ/rs:fit/g:sm/q:90/h:524/w:515/czM6Ly9kaXNjb2dz/LWRhdGFiYXNlLWlt/YWdlcy9SLTI2NjE5/NDAtMTM5NzM3MzY3/Mi04MTIyLmpwZWc.jpeg
- Cover: Killers: https://m.media-amazon.com/images/I/81Ih+-GSyUL.jpg
- Cover: The Number of the Beast: https://www.rockantenne.de/media/cache/3/version/3625/159021_iron_maiden_number_of_the_beast1000x1000.011c6919-v1.jpg/bd28a902a68dfb2592c9a873a097bd60.jpg
- Cover: Piece of Mind: https://upload.wikimedia.org/wikipedia/en/8/85/Iron_Maiden_-_Piece_Of_Mind.jpg
- Cover: Powerslave: https://www.metal-hammer.de/wp-content/uploads/2016/05/31/13/iron-maiden-powerslave.jpg
- Cover: Somewhere in Time: https://rockers.de/wp-content/uploads/2023/04/Iron-Maiden-Somewhere-In-Time-LP-Vinyl-1.jpg
- Cover: Seventh son of a seventh son: https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/24/cf/d7/24cfd71d-d45a-ded4-85f7-8bb9ec5e4489/825646129164.jpg/1200x630bf-60.jpg
- Cover: No Prayer for the Dying: https://upload.wikimedia.org/wikipedia/en/5/5c/IronMaidenNoPrayerForTheDying.jpg
- Cover: X Factor: https://m.media-amazon.com/images/I/81MCb0rY+-L._UF894,1000_QL80_.jpg
- Cover: Virtual XI: https://m.media-amazon.com/images/I/81VxO9sHLfL._UF894,1000_QL80_.jpg
- Cover: Brave New World: https://m.media-amazon.com/images/I/81BVsdXqg6L._UF894,1000_QL80_.jpg
- Cover: Dance of Dead: https://www.progarchives.com/progressive_rock_discography_covers/2629/cover_1881330102016_r.jpg
- Cover: A Matter of Live and Death: https://m.media-amazon.com/images/I/81QkOfx0csL._UF1000,1000_QL80_DpWeblab_.jpg
- Cover: The Final Frontier: https://m.media-amazon.com/images/I/81TEBlbygBL._UF894,1000_QL80_.jpg
- Cover: The Book of Souls: https://m.media-amazon.com/images/I/81IoZlwP9AL._UF894,1000_QL80_.jpg
- Cover: Senjutzu: https://www.ironmaiden.com/media/images/teddy.jpg
- Maiden-Schriftzug auf der Spitfire: https://logonoid.com/images/iron-maiden-logo.png
- Aces High-Artwork: https://m.media-amazon.com/images/I/71mJMwG5pfL._AC_SX466_.jpg 
- The Trooper-Artwork: https://www.emp.de/dw/image/v2/BBQV_PRD/on/demandware.static/-/Sites-master-emp/default/dwa7675ec6/images/5/1/7/8/517845a.jpg?sfrm=png 
- Eddie-Aufkleber: https://ih1.redbubble.net/image.4589728575.6969/st,small,507x507-pad,600x600,f8f8f8.jpg
- The Trooper-Aufkleber:https://www.webwandtattoo.com/de/img/asmu141-jpg/folder/products-listado-merchant/aufkleber-iron-maiden---the-trooper.jpg 
- Iron Maiden Symbol: https://ih1.redbubble.net/image.4001561929.7174/st,small,507x507-pad,600x600,f8f8f8.jpg
- Number of the Beast Aufleber: https://ih1.redbubble.net/image.4781227443.9249/st,small,507x507-pad,600x600,f8f8f8.jpg
- Bild der Band: https://www.ironmaiden.com/files/2024/08/WS_2023_Lineup.jpg
- Iron Maiden-Schriftzug Readme: https://www.pngegg.com/de/png-fnwyg/download


---

## Hinweise zur Entwicklung
- **Shader:**  
  Die Datei `fragmentShader.glsl` enthält die GLSL-Shader-Logik für die visuelle Darstellung für alle Objekte außer der SkyBox.
  Die Datei `skyboxfragmentShader.glsl` enthält die GLSL-Shader-Logik für die visuelle Darstellung für die SkyBox.
  
- **Kamera:**  
  Die Datei `camera.js` steuert die Kamerabewegungen und Interaktionen.

- **3D-Modelle:**  
  Die Modelle sind in verschiedenen Unterordnern (`covers`, `paintings`, etc.) organisiert und können in der Galerie angezeigt werden.

---

## Über Iron Maiden
### Vorgeschichte
Gegründet wurde die Band von Steve Harris im Dezember 1975 in London, welcher bis heute ihr Bassist ist. Maiden gelten als die Mitbegründer der "New Wave of British Heavy Metal" und die Band gilt als eine der bedeutensten Heavy Metal Bands Großbritanniens. 
Ihr gleichnamiges Debütalbum erschien bereits im Jahr 1980, gefolgt von Killers in 1981. Den Durchbruch gelang der Band allerdings erst mit ihren dritten Album "The Number of the Beast" in dem Bruce Dickinson, Paul Di'Anno im Gesang ablöste. Seit ihrer Gründung erschienen 17 Alben, das neuste ist "Senjutzu" aus dem Jahr 2021.

### Über die Songs

In ihren Songs behandeln Iron Maiden häufig sowohl geschichtliche als auch literarische Themen.
So handelt beispielsweise "Aces High" von der Luftschlacht um England während des zweiten Weltkriegs. "Run to the Hills" beschäftigt sich mit der Vertreibung der amerikanischen Ureinwohner durch die europäischen Siedler, mit der Besonderheit, dass beide Seiten beleuchtet werden. Der Song "To Tame a Land" wiederum bedient sich der literarischen Vorlage "Dune" von "Frank Herbert". Ähnlich ist es mit dem Fan-Liebling "Where Eagles Dare", welcher den gleichnamigen Roman von Alistair MacLean refernziert.

Im Song "The Number of the Beast", welcher zu den bekanntesten Songs der Band gehört, verarbeitete Steve Harris nicht nur einen persönlichen Albtraum sondern ließ sich dafür auch von dem Gedicht "Tam o’ Shanter" des schottischen Schriftstellers Robert Burns inspirieren.

Der Song "The Prisoner" vom selben Album, referenziert wiederum eine gleichnamige TV-Serie und fängt sogar mit einem Sample aus dieser an. 

Dies sind nur ein paar Beispiele.

Die Musikvideos zu "Aces High", "Run to the Hills" und "The Number of the Beast", können zusammen mit einigen weiteren, auf den Fernseher in der Gallerie abgespielt werden. Bei "Aces High" fliegt die Spitfire Kreise durch den Raum, Bei "The Trooper", wird es Bruce Dickinson auf der Bühne gleichgetan und der Union Jack geschwenkt.

### Band-Maskottchen Eddie The Head

Eddie ist das Maskottochen der Band und taucht in unterschiedlichsten Formen auf jeden Album-Cover auf. Das Aussehen Eddies war nie uniform, sondern wandelte sich mit der Zeit erheblich und wurde thematisch an jedes neu erschienene Album angepasst. Charakteristische Merkmale des Gesichts, wie die Nasenregion und der lippenlose Mund mit freistehendem Gebiss, wurden dabei weitgehend beibehalten.


Quelle: eigenes Wissen und Wikipedia

---

## Lizenz
Dieses Projekt ist ausschließlich für Bildungszwecke gedacht und verwendet Medien und Designs, die möglicherweise urheberrechtlich geschützt sind.