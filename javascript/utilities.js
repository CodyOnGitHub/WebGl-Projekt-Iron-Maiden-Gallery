'use strict';

import GraphicObj from "./graphicObj.js";
import {
    perspective,
} from "./matrix.js";

export let playmode = true;
let crouch = false;
let tvState;
let canvasSizeSwitched = false;
let tvProgramSwitched = false;
let volumeValue = 0.5;

export function getTvState(){
    return tvState;
}


/**
 * This method creates a canvas to render on from the html canvas object specified in index.html.
 * @returns {*}
 */

export function createCanvas(){
    return document.getElementById("cg1-canvas");
}

/**
 * This method returns the webGL context of the used canvas.
 * @param {*} gCanvas   the canvas object that is being used   
 * @returns 
 */
export function getWebGLContext(gCanvas){

    if(!gCanvas.getContext("webgl")){
        console.log("WebGL not supported");
    }else{
        return gCanvas.getContext("webgl");
    }
}

/**
 * This method returns the shader text from a .glsl file containing shader code.
 * Internally, a promise object is saved and its text is read.
 * @param {String} gPath        the address of the .glsl file containing the shader text
 * @returns {String}
 */
export async function getShaderText(gPath){
    let textResponse = await fetch(gPath);
    let shaderText = await textResponse.text();
    
    return shaderText;
}

/**
 * Creates a vertex buffer object from an object's vertices and saves it in the respective GraphicObj object.
 * @param {GraphicObj} obj      the graphic object which has its VBO created
 * @param {*} context           the webGL context 
 */
export function setVertAndColBOforObj(obj, context){
    obj.setVertBo(createBufferFromVertices(context, obj.getVertecies()));
}

/**
 * Saves the uniform locations for all relevant uniforms of a graphic object.
 * The uniforms being saved are:
 * translate, scale, rotateX, rotateY, rotateZ, objectColor, sample and uvPosition
 * @param {GraphicObj} obj      the graphic obj
 * @param {*} context           the webGL context 
 * @param {*} program           the shader program containing the uniforms of which the locations are saved
 */
export function setUniformVariablesForObj(obj, context, program){
    obj.setUniTranslateLocation(context.getUniformLocation(program, 'translate'));
    obj.setUniScaleLocation(context.getUniformLocation(program, 'scale'));
    obj.setUniRotateXLocation(context.getUniformLocation(program, 'rotateX'));
    obj.setUniRotateYLocation(context.getUniformLocation(program, 'rotateY'));
    obj.setUniRotateZLocation(context.getUniformLocation(program, 'rotateZ'));
    obj.setUniColorLocation(context.getUniformLocation(program, 'objectColor'));
    obj.setSample(context.getUniformLocation(program, 'sample'));
    obj.setUVPosition(context.getAttribLocation(program, 'uvPosition'));
}

/**
 * This method binds the VBO of a GraphicObj and correctly initializes the different attributes.
 * This method initializes the vertPosition, uvPosition and vertNormal attributes.
 * @param {*} context           the webGL context 
 * @param {GraphicObj} obj      the graphicObj 
 * @param {*} program           the shader program containing the attributes
 */
export function bindBuffersForObj(context, obj, program){
    // Ausgelagert, damit die Speicheradresse abrufbar ist und es ist sauberer, man kann besser fehler nachvollziehen
    // Es wird die Speicheradresse von vertPosition aus dem Programm gespeichert
    context.bindBuffer(context.ARRAY_BUFFER, obj.getVertBo()); // Es wird ein TriangleVertexBufferObject als Array eingelesen (unser Objekt)
    obj.setPosAttribLocation(context.getAttribLocation(program, `vertPosition`));
    matchAttributeToolPos(context, obj.getPosAttribLocation(), 0, 3, 8);
    context.enableVertexAttribArray(obj.getPosAttribLocation());


    // // Es wird die Speicheradresse von uvPosition aus dem Programm gespeichert, für die vertexTextures
    obj.setUVAttribLocation(context.getAttribLocation(program, `uvPosition`));
    matchAttributeToolPos(context, obj.getUVAttribLocation(), 3, 2, 8);
    context.enableVertexAttribArray(obj.getUVAttribLocation());

    // Es wird die Speicheradresse von vertNormal aus dem Programm gespeichert
    obj.setNormAttribLocation(context.getAttribLocation(program, `vertNormal`));
    matchAttributeToolPos(context, obj.getNormAttribLocation(), 5, 3, 8);
    context.enableVertexAttribArray(obj.getNormAttribLocation());
}

/**
 * This method creates a shader object from a given glsl-code converted as String
 * The shader object is compiled before it is returned.
 * @param {WEBGL} gGl 
 * @param {WebGLShader} kind 
 * @param {String} shaderText 
 * @returns 
 */
export function createShaderFromText(gGl, kind, shaderText){
    let shader = gGl.createShader(kind);
    gGl.shaderSource(shader, shaderText);
    gGl.compileShader(shader);
    if(!gGl.getShaderParameter(shader, gGl.COMPILE_STATUS)){
        console.error("Error compiling shader", gGl.getShaderInfoLog(shader));
    }
    return shader;
}

/**
 * This method creates a shader program from a specified vertex shader objec and fragment shader object.
 * Both shader objects are attached and linked.
 * @param {*} gGl               the WebGL context
 * @param {*} vertexShader      the vertex shader object
 * @param {*} fragmentShader    the fragment shader object 
 * @returns 
 */
export function createProgramFromShader(gGl, vertexShader, fragmentShader){
    let program = gGl.createProgram();
    gGl.attachShader(program, vertexShader);
    gGl.attachShader(program, fragmentShader);
    gGl.linkProgram(program);

    if(!gGl.getProgramParameter(program, gGl.LINK_STATUS)){
        console.error(`ERROR linking program`, gGl.getProgramInfoLog(program));
    }
    
    gGl.validateProgram(program);
    if(!gGl.getProgramParameter(program, gGl.VALIDATE_STATUS)){
        console.error(`ERROR validating program`, gGl.getProgramInfoLog(program))
    }

    return program
}

/**
 * Creates a VBO from an array of vertices.
 * @param {*} gGl                 the webGL context to bind the buffer to
 * @param {float[]} vertices      the array of vertices
 * @returns 
 */
export function createBufferFromVertices(gGl, vertices){
    let vertexBufferObject = gGl.createBuffer();
    gGl.bindBuffer(gGl.ARRAY_BUFFER, vertexBufferObject);
    gGl.bufferData(gGl.ARRAY_BUFFER, new Float32Array(vertices), gGl.STATIC_DRAW);
    gGl.bindBuffer(gGl.ARRAY_BUFFER, null);

    return vertexBufferObject;
}

/**
 * This method is a more readable version of the vertexAttribPointer method.
 * The startValue is only required if a VBO contains data for multiple attributes, otherwise it is 0.
 * The amountValue is equal to the dimension of the attribute, so a position containing x, y, z would have it at 3.
 * The block specifies how many floats of the array represent a single vertex, after this number is reached the next vertex's data begins.
 * @param {*} gGl                       the WebGL context 
 * @param {*} attribLocation            the attribute location of the attribute to be set 
 * @param {int} startValue              the offset from the start of a vertex to the start of the attribute
 * @param {int} amountValue             the width of the attribute
 * @param {int} block                   the total amount of floats per vertex 
 */
export function matchAttributeToolPos(gGl, attribLocation, startValue, amountValue, block){
    gGl.vertexAttribPointer(
        attribLocation, // Speicheradresse im Programm
        amountValue, // Die Anzahl der Werte die eingelesen werden sollen 
        gGl.FLOAT,
        gGl.FALSE,
        block*Float32Array.BYTES_PER_ELEMENT, // wie groß ist der eingelesene Block
        startValue * Float32Array.BYTES_PER_ELEMENT // ab wann soll gelesen werden 
    );
}


/**
 * This function loads an image texture, creates the texture object and binds it to the object.
 * As part of creating the texture object, mip maps are created.
 * @param {*} gl                        The webGL context 
 * @param {GraphicObj} obj              The graphicObj to be textured
 * @param {TEXTUREI} activeTexture      The texture to make active. Must be between 0 and gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS - 1     
 * @param {int} textureNumber           The number for the uv texture
 * @param {String} imagePath            The path to the texture image 
 */
export async function loadTexture(gl, obj, activeTexture, textureNumber, imagePath){
    let texture = gl.createTexture();
    //flipped die bilder damit die richtig rum sind
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    //wir setzen im Obj unsere Textur
    obj.setUVTexture(activeTexture);
    //setzt die NR der Textur
    obj.setUVTextureNR(textureNumber);
    gl.activeTexture(activeTexture);
    gl.bindTexture(gl.TEXTURE_2D, texture);
   // siehe https://developer.mozilla.org/de/docs/Web/API/WebGLRenderingContext/texImage2D
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, document.getElementById(imagePath));
    gl.generateMipmap(gl.TEXTURE_2D);
    obj.setCreateTexture(texture);
	gl.bindTexture(gl.TEXTURE_2D, null);  

}

/**
 * This method creates a video texture and applies it to the object.
 * As part of creating the object, mip maps are created.
 * @param {*} gl                        The webGL context 
 * @param {GraphicObj} obj              The graphicObj to be textured
 * @param {TEXTUREI} activeTexture      The texture to make active. Must be between 0 and gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS - 1     
 * @param {int} textureNumber           The number for the uv texture
 * @param {boolean} active              Determines if the video texture is supposed to be playing, if false the black screen texture is displayed. 
 */
export async function loadVideoTexture(gl, obj, activeTexture, textureNumber, imagePath, active){
    let texture = gl.createTexture();
    //flipped die bilder damit die richtig rum sind
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    //wir setzen im Obj unsere Textur
    obj.setUVTexture(activeTexture);
    //setzt die NR der Textur
    obj.setUVTextureNR(textureNumber);
    
    if(active == true){
        gl.activeTexture(activeTexture);
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, document.getElementById(imagePath));
        obj.setCreateTexture(texture);
        obj.setUVTextureNR(textureNumber);

    }
     else{
         gl.activeTexture(activeTexture);
         gl.bindTexture(gl.TEXTURE_2D, texture);
         gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, document.getElementById("screen"));
         gl.generateMipmap(gl.TEXTURE_2D);
         obj.setCreateTexture(texture);

    }

	gl.bindTexture(gl.TEXTURE_2D, null);

}

/**
 * 
 * @param {*} objectPath 
 * @param {*} obj 
 */
export async function loadObject(objectPath, obj) {
    let shaderText = await getShaderText(objectPath);
    let lineList = shaderText.split(/\r*\n/);

    let positionList = [];
    let textureCoordList = [];
    let normalList = [];

    let resultDataList = [];

    for (let line of lineList) {
        let partList = line.trim().split(/\s+/);
        let prefix = partList.shift();

        if (prefix === 'v') {
            positionList.push(partList.map(parseFloat));
        }
        if (prefix === 'vt') {
            textureCoordList.push(partList.map(parseFloat));
        }
        if (prefix === 'vn') {
            normalList.push(partList.map(parseFloat));
        }
        if (prefix === 'f') {
            for (let facePart of partList) {
                let indexList = facePart.split('/').map(x => parseInt(x));

                let singlePosition = positionList[indexList[0] - 1];
                let singleTextureCoord = textureCoordList[indexList[1] - 1];
                let singleNormal = normalList[indexList[2] - 1];

                resultDataList.push(singlePosition[0], singlePosition[1], singlePosition[2]);
                resultDataList.push(singleTextureCoord[0], singleTextureCoord[1]);
                resultDataList.push(singleNormal[0], singleNormal[1], singleNormal[2]);
            }
        }
    }

    obj.setVertecies(resultDataList);
};

// bewegt, LookAt und Eye der Kamera auf der Line, zwischen beiden Objekten (forward) nach vorne
function moveForward(cam, forward, speed, lookAt){
    if((cam.getEyeX()+forward[0] * speed) < 98 && 
    (cam.getEyeX()+forward[0] * speed) > -98){
        cam.setEyeX(cam.getEyeX()+forward[0] * speed);
        lookAt[0] += forward[0] * speed;
    }
    if((cam.getEyeZ()+forward[2] * speed) < 70 &&
    (cam.getEyeZ()+forward[2] * speed > -71)){
        cam.setEyeZ(cam.getEyeZ()+forward[2] * speed);
        lookAt[2] += forward[2] * speed;
    }
            
}

// bewegt, LookAt und Eye der Kamera auf der Line, zwischen beiden Objekten (forward) nach hinten
function backward(cam, forward, speed, lookAt){
    if((cam.getEyeX()-forward[0] * speed) < 98 && 
    (cam.getEyeX()-forward[0] * speed) > -98){
        cam.setEyeX(cam.getEyeX()-forward[0] * speed);
        lookAt[0] -= forward[0] * speed;
    }
    if((cam.getEyeZ()-forward[2] * speed) < 70 &&
    (cam.getEyeZ()-forward[2] * speed > -71)){
        cam.setEyeZ(cam.getEyeZ()-forward[2] * speed);
        lookAt[2] -= forward[2] * speed;
    }
}

// bewegt, LookAt und Eye der Kamera im 90 Grad Winkel nach links
function goLeft(cam, right, speed, lookAt){
    if((cam.getEyeX()+right[0] * speed) < 98 &&
    (cam.getEyeX()+right[0] * speed) > -98){
        cam.setEyeX(cam.getEyeX()+right[0] * speed);
        lookAt[0] += right[0] * speed;
    }
    if((cam.getEyeZ()+right[2] * speed) < 70 &&
    (cam.getEyeZ()+right[2] * speed) > -71){
        cam.setEyeZ(cam.getEyeZ()+right[2] * speed);
        lookAt[2] += right[2] * speed;
    }
}

// bewegt, LookAt und Eye der Kamera im 90 Grad Winkel nach rechts
function goRight(cam, right, speed, lookAt){
    if((cam.getEyeX()-right[0] * speed) < 98 &&
    (cam.getEyeX()-right[0] * speed) > -98){
        cam.setEyeX(cam.getEyeX()-right[0] * speed);
        lookAt[0] -= right[0] * speed;
    }
    if((cam.getEyeZ()-right[2] * speed) < 70 &&
    (cam.getEyeZ()-right[2] * speed) > -71){
            cam.setEyeZ(cam.getEyeZ()-right[2] * speed)
            lookAt[2] -= right[2] * speed;
    };
}

// hört Tastatur und Kamera nach Events ab und reagiert entsprechend
export function moveEvent(cam) {
    let speed = 2;
    let yaw = 0; // Horizontalwinkel um Y-Achse
    let pitch = 0; // (optional: vertikaler Blickwinkel)
    
    // Für die Maussteuerung: Startwinkel aus Eye/LookAt berechnen
    const eyeInit = cam.getEye();
    const lookAtInit = cam.getLookAt();
    const dx = lookAtInit[0] - eyeInit[0];
    const dz = lookAtInit[2] - eyeInit[2];
    const radius = Math.sqrt(dx * dx + dz * dz);
    yaw = Math.atan2(dz, dx);

    let isMouseDown = false;
    
    // === MAUS-STEUERUNG ===
    window.addEventListener('mousedown', (e) => {
        isMouseDown = true;
    });
    
    window.addEventListener('mouseup', (e) => {
        isMouseDown = false;
    });
    
    window.addEventListener('mousemove', (e) => {
        if (!isMouseDown || !playmode) return;
        
        const sensitivity = 0.005;
        yaw += e.movementX * sensitivity;
        pitch -= e.movementY * sensitivity; // Invertiert für natürliches Look-Up/Down
        
        updateLookAt(cam, yaw, pitch, radius);
    });

    //TODO: onkeyUP und onkeyDown einbinden
    // === TASTEN-STEUERUNG ===
    window.onkeydown = function (event) {
        window.addEventListener("contextmenu", function (event) {
            event.preventDefault();
        });
        let key = event.key.toUpperCase();
        
        const forward = cam.getForwardVector();
        const right = cam.getRightVector();
        
        let lookAt = cam.getLookAt();
        
        if (key === 'W' && playmode) {
            moveForward(cam, forward, speed, lookAt);
        }
        if (key === 'W' && key === 'D' && playmode) {
            moveForward(cam, forward, speed, lookAt);
            goRight(cam, right, speed, lookAt);
        }

        if (key === 'W' && key === 'A' && playmode) {
            moveForward(cam, forward, speed, lookAt);
            goLeft(cam, right, speed, lookAt);
        }
        if (key === 'S' && playmode) {
            backward(cam, forward, speed, lookAt);
        }
        if (key === 'S' && key === 'A'&& playmode) {
            backward(cam, forward, speed, lookAt);
            goLeft(cam, right, speed, lookAt);
        }
        if (key === 'S' && key === 'D'&& playmode) {
            backward(cam, forward, speed, lookAt);
            goRight(cam, right, speed, lookAt);
        }
        if (key === 'A' && playmode) {
            goLeft(cam, right, speed, lookAt);
        }
        if (key === 'D' && playmode) {
            goRight(cam, right, speed, lookAt);
        }

        if (event.ctrlKey) {
            if(crouch==false){
                cam.setEyeY(20);
                cam.setLookAtY(cam.getLookAtY());
                crouch=true;
                speed=0.02;
            }else{
                cam.setEyeY(40);
                cam.setLookAtY(cam.getLookAtY());
                crouch=false;
                speed=2;
            }
        }

        cam.setEye([cam.getEyeX(), cam.getEyeY(), cam.getEyeZ()]);
        cam.setLookAt(lookAt);
    };
}

// Hilfsfunktion: Aktualisiert LookAt basierend auf Yaw
function updateLookAt(cam, yaw, pitch, radius) {

    // Begrenze den Pitch, damit die Kamera nicht über Kopf rotiert
    const maxPitch = Math.PI / 2 - 0.01;
    const minPitch = -Math.PI / 2 + 0.01;
    pitch = Math.max(minPitch, Math.min(maxPitch, pitch));

    cam.setLookAtX(cam.getEyeX() + radius * Math.cos(pitch) * Math.cos(yaw));
    cam.setLookAtY(cam.getEyeY() + radius * Math.sin(pitch));
    cam.setLookAtZ(cam.getEyeZ() + radius * Math.cos(pitch) * Math.sin(yaw))

    cam.setLookAt([cam.getLookAtX(), cam.getLookAtY(), cam.getLookAtZ()]);
}


// Diese Methode wechselt den Zustand von Playmode von true zu false oder andersherum
export async function switchMode(){
    window.onkeyup = function(event) {
        let key = event.key.toUpperCase();
        if ( key == 'P' ) {
            const menu = document.getElementById("sideMenu");
            playmode = !playmode;

            if (playmode) {
                menu.classList.remove("active");
            } else {
                menu.classList.add("active");
            }
        }
    }
    return playmode;
}


/**
 * Mit dieser Methode prüft main.js ob die Canvas.Größe verändert wurde
 * wenn ja, wird das Canvas neu geladen um die Kamera dran anzupassen
 * @returns 
 */
export function getCanvasBool(){
    return canvasSizeSwitched;
}

export function switchCanvasBool(){
    if(canvasSizeSwitched==true){
        canvasSizeSwitched=false;
    }else{
        canvasSizeSwitched=true;
    }
    console.log(canvasSizeSwitched);
}

// Getter für tvProgramSwitched
export function getTvProgramBool() {
    return tvProgramSwitched;
}

// Umschalter für tvProgramSwitched
export function switchTvProgramBool() {
    tvProgramSwitched = !tvProgramSwitched;
}

/**
 * Attach handlers for all sliders in the settings menu.
 *
 * Besides the camera parameters this function also exposes the
 * `lightIntensity` uniform of the shader so the user can dim or
 * brighten the lamps during runtime. The element with id
 * `camLightIntensity` is expected to provide values from 0-100.
 */
export function setupSliders(cam, gl, lightLoc) {
    document.getElementById("camFovy").addEventListener("input", (e) => {
        cam.setFovy(parseFloat(e.target.value));
        cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()));
        gl.uniformMatrix4fv(cam.getUniPerspectiveLocation(), false, cam.getPerspectiveMat());

        // Anzeige des aktuellen Wertes neben dem Slider
        document.getElementById("valLabelFovy").innerHTML=cam.getFovy();
    });

    // === Near-Plane der Projektion ===
    document.getElementById("camNearPlane").addEventListener("input",(e) => {
        cam.setNear(parseFloat(e.target.value));
        cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()));
        gl.uniformMatrix4fv(cam.getUniPerspectiveLocation(), false, cam.getPerspectiveMat());

        document.getElementById("valLabelNear").innerHTML=cam.getNear();
    });

    // === Far-Plane der Projektion ===
    document.getElementById("camFarPlane").addEventListener("input",(e) => {
        cam.setFar(parseFloat(e.target.value));
        cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()));
        gl.uniformMatrix4fv(cam.getUniPerspectiveLocation(), false, cam.getPerspectiveMat());

        document.getElementById("valLableFar").innerHTML=cam.getFar();


    });

    // update light intensity while the slider is dragged
    document.getElementById("camLightIntensity").addEventListener("input", (e) => {
        // convert range 0-100 of the slider to 0.0-1.0 expected by the shader
        let val = parseFloat(e.target.value) / 100.0;
        gl.uniform1f(lightLoc, val);
        // display the current value next to the slider
        document.getElementById("valLabelLightIntens").innerHTML = val.toFixed(2);
    });

    // update audio value while the slider is dragged
    document.getElementById("audioSlider").addEventListener("input", (e) => {
        // convert range 0-100 of the slider to 0.0-1.0 expected by the shader
        let val = parseFloat(e.target.value) / 100.0;
        // display the current value next to the slider
        document.getElementById("audioSliderLabel").innerHTML = val.toFixed(2);
        volumeValue = val.toFixed(2);
        setVolume();

    });

    let choosenWidth = 1280;
    let choosenHeight = 720;
    let textSize = "95px";
    document.getElementById("res").addEventListener("input", (e) => {
        console.log("choose");
        const dropdown = document.getElementById("res");

        const value = dropdown.value;

        if(value=="240p"){
            document.getElementById("cg1-canvas").width=426;
            document.getElementById("cg1-canvas").height=240;
            textSize = "32px";
        }
        if(value=="360p"){
            document.getElementById("cg1-canvas").width=640;
            document.getElementById("cg1-canvas").height=360;
            textSize = "47px";
        }
        if(value=="480p"){
            document.getElementById("cg1-canvas").width=854;
            document.getElementById("cg1-canvas").height=480;
            textSize = "65px";
        }
        if(value=="720p"){
            document.getElementById("cg1-canvas").width=1280;
            document.getElementById("cg1-canvas").height=720;
            textSize = "95px";
        }
        if(value=="1080p"){
            document.getElementById("cg1-canvas").width=1920;
            document.getElementById("cg1-canvas").height=1080;
            textSize = "130px"
        }
        document.getElementById("vertical-text").style.fontSize = textSize;
        choosenWidth = document.getElementById("cg1-canvas").width;
        choosenHeight = document.getElementById("cg1-canvas").height;

        canvasSizeSwitched = true;

    });

    document.getElementById("tv_program").addEventListener("input", (e) => {
        console.log("choose");
        const dropdown = document.getElementById("tv_program");

        const value = dropdown.value;

        if(value=="number"){
            tvState = "number_vid";
        }
        if(value=="hills"){
            tvState = "hills_vid";
        }
        if(value=="trooper"){
            tvState = "trooper_vid";
        }
        if(value=="aces"){
            tvState = "aces_vid";
        }
        if(value=="cat"){
            tvState = "cat_vid";
        }
        if(value=="off"){
            tvState = "off";
        }

        tvProgramSwitched = true;

    });

    document.getElementById("check").addEventListener("input", (e) => {

        const checkbox = document.getElementById("check");

        if(checkbox.checked){
            document.getElementById("cg1-canvas").width=window.innerWidth;
            document.getElementById("cg1-canvas").height=window.innerHeight;
            cam.setAspect(window.innerWidth/window.innerHeight);
            document.getElementById("vertical-text").style.fontSize = "0px";
            document.getElementById("res").disabled = true;
            document.getElementById("programFull").disabled = true;
        }else{
            document.getElementById("cg1-canvas").width=choosenWidth;
            document.getElementById("cg1-canvas").height=choosenHeight;
            cam.setAspect(choosenWidth/choosenHeight);
            document.getElementById("vertical-text").style.fontSize = textSize;
            document.getElementById("res").disabled = false;
            document.getElementById("programFull").disabled = false;
        }
        canvasSizeSwitched = true;
    });
    
    document.getElementById("programFull").addEventListener("input", (e) => {
        const checkbox = document.getElementById("programFull");
        if(checkbox.checked){
            enterFullscreen(document.documentElement); 
        }else{
            exitFullscreen();
        }
    });

}

// blendet die Taskleiste aus
function enterFullscreen(element) {
  if(element.requestFullscreen) {
    element.requestFullscreen();
  } else if(element.msRequestFullscreen) {    
    element.msRequestFullscreen();
  } else if(element.webkitRequestFullscreen) {
    element.webkitRequestFullscreen();
  }
}

// blendet die Taskleiste ein
function exitFullscreen() {
  if(document.exitFullscreen) {
    document.exitFullscreen();
  } else if(document.webkitExitFullscreen) {
    document.webkitExitFullscreen();
  }
}


let playing = false;

export function getPlaying(){
    return playing;
}

let setSong;

export function getSong(){
    return setSong;
}

export async function switchTV(context, objList, program){
    if(tvProgramSwitched)
    {
        let indexOfTv;
        for(let i=0; i<objList.length; i++){
            if(objList[i].getName()=="videoPanel"){
                indexOfTv = i;
                break;
            }
        }
        if(tvState=="number_vid"){
            setSong="number_vid"
            
            await loadVideoTexture(context, objList[indexOfTv], context.TEXTURE30, 30, "number_vid",true);
            document.getElementById("number_vid").currentTime = 0;
            document.getElementById("number_vid").play();
            document.getElementById("number_vid").volume = volumeValue;
            

            document.getElementById("hills_vid").pause();
            document.getElementById("trooper_vid").pause();
            document.getElementById("aces_vid").pause();
            document.getElementById("cat_vid").pause();


            playing=true;
        }else if(tvState=="hills_vid"){
            setSong="hills_vid"
            await loadVideoTexture(context, objList[indexOfTv], context.TEXTURE30, 30, "hills_vid",true);
            document.getElementById("hills_vid").currentTime = 0;
            document.getElementById("hills_vid").play();
            document.getElementById("hills_vid").volume = volumeValue;
;

            document.getElementById("number_vid").pause();
            document.getElementById("trooper_vid").pause();
            document.getElementById("aces_vid").pause();
            document.getElementById("cat_vid").pause();
            playing=true;
        }else if(tvState=="trooper_vid"){
            setSong="trooper_vid"
            await loadVideoTexture(context, objList[indexOfTv], context.TEXTURE30, 30, "trooper_vid",true);
            document.getElementById("trooper_vid").currentTime = 0;
            document.getElementById("trooper_vid").play();
            document.getElementById("trooper_vid").volume = volumeValue;

            document.getElementById("hills_vid").pause();
            document.getElementById("number_vid").pause();
            document.getElementById("aces_vid").pause();
            document.getElementById("cat_vid").pause();
            playing=true;
            
        }else if(tvState=="aces_vid"){
            setSong="aces_vid"
            await loadVideoTexture(context, objList[indexOfTv], context.TEXTURE30, 30, "aces_vid",true);
            document.getElementById("aces_vid").currentTime = 0;
            document.getElementById("aces_vid").play();
            document.getElementById("aces_vid").volume = volumeValue;

            document.getElementById("trooper_vid").pause();
            document.getElementById("hills_vid").pause();
            document.getElementById("number_vid").pause();
            document.getElementById("cat_vid").pause();
            playing=true;
        }else if(tvState=="cat_vid"){
            setSong="cat_vid"
            await loadVideoTexture(context, objList[indexOfTv], context.TEXTURE30, 30, "cat_vid",true);
            document.getElementById("cat_vid").currentTime = 0;
            document.getElementById("cat_vid").play();
            document.getElementById("cat_vid").volume = volumeValue;

            document.getElementById("hills_vid").pause();
            document.getElementById("number_vid").pause();
            document.getElementById("trooper_vid").pause();
            playing=true;
        }else if(tvState=="off"){
            await loadTexture(context, objList[indexOfTv], context.TEXTURE8, 8, "screen");
            
            document.getElementById("number_vid").pause();
            document.getElementById("hills_vid").pause();
            document.getElementById("trooper_vid").pause();
            document.getElementById("aces_vid").pause();
            document.getElementById("cat_vid").pause();
            playing=false;
        }
        tvProgramSwitched=false;
    }
}

function setVolume(){
    document.getElementById("number_vid").volume = volumeValue;
    document.getElementById("hills_vid").volume = volumeValue;
    document.getElementById("trooper_vid").volume = volumeValue;
    document.getElementById("aces_vid").volume = volumeValue;
    document.getElementById("cat_vid").volume = volumeValue;
}
