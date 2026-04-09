'use strict';

import {
    createCanvas, 
    getWebGLContext, 
    getShaderText, 
    createShaderFromText,
    createProgramFromShader,
    moveEvent,
    switchMode,
    bindBuffersForObj,
    setupSliders,
    getCanvasBool,
    switchTV,
    getPlaying,
    getSong, 
    getTvState
} from "./utilities.js";

import {
    lookAt,
    perspective,
    setUniformsToShader,
    matrixMultiplikation,
    mat4Inverse, setPositionVector
} from "./matrix.js";
import Camera from "./camera.js";
import ShaderObj from "./shaderObj.js";
import Skybox from "./skybox.js";

import { loadPaintings, loadRoom, loadSofa, loadSpitfire, loadUnionJack, loadTV, rotateAroundOwnAxis
 // loadTVScreen 
} from "./objectLoader.js";

let rotate=0;

async function init(){
  document.getElementById("number_vid").pause();
  document.getElementById("hills_vid").pause();
  document.getElementById("trooper_vid").pause();
  document.getElementById("cat_vid").pause();
  document.getElementById("aces_vid").pause();
  document.getElementById("vertical-text").style.visibility = "hidden";

  // Sobald die Seite geladen wurde, verstecken wir den Pausen-Hinweis
  // und ermitteln die Größe des Canvas. Diese Werte benötigen wir,
  // um das Seitenverhältnis der Kamera korrekt zu berechnen.
  document.getElementById("pauseText").style.visibility = "hidden";
  let canvasWidth = document.getElementById("cg1-canvas").width;
  let canvasHeight = document.getElementById("cg1-canvas").height;
  let objList = [];
  
  
  // Erzeugt das Canvas-Element und holt den WebGL‑Kontext ab,
  // welcher für alle weiteren Zeichenoperationen benötigt wird.
  let canvas = createCanvas();
  let gl = getWebGLContext(canvas);
  
  let cam = new Camera("camera", [0.0, 1.0, 0.0], 45, (canvasWidth / canvasHeight), 0.1, 300.0);
  cam.setLookAtMat(lookAt(cam.getEye(), cam.getLookAt(), cam.getUp()));
  cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()))
  
    //---------------------------------------------------------------------------------------------------------------------------------------------------


    // create shader programs
    let defaultShaders = new ShaderObj("default_shader");
    let skyBoxShaders = new ShaderObj("skybox_shaders");
    
    

    defaultShaders.setVertexText(await getShaderText(`./shader/vertexShader.glsl`));
    defaultShaders.setFragmentText(await getShaderText(`./shader/fragmentShader.glsl`));
    
    skyBoxShaders.setVertexText(await getShaderText(`./shader/skyboxVertexShader.glsl`));
    skyBoxShaders.setFragmentText(await getShaderText(`./shader/skyboxFragmentShader.glsl`));


    defaultShaders.setVerTexShader(createShaderFromText(gl, gl.VERTEX_SHADER, defaultShaders.getVertexText()));
    defaultShaders.setFragmentShader(createShaderFromText(gl, gl.FRAGMENT_SHADER, defaultShaders.getFragmentText()));
    
    skyBoxShaders.setVerTexShader(createShaderFromText(gl, gl.VERTEX_SHADER, skyBoxShaders.getVertexText()));
    skyBoxShaders.setFragmentShader(createShaderFromText(gl, gl.FRAGMENT_SHADER, skyBoxShaders.getFragmentText()));

  
    let program = createProgramFromShader(gl, defaultShaders.getVertexShader(), defaultShaders.getFragmentShader());

    let skyboxProgram = createProgramFromShader(gl, skyBoxShaders.getVertexShader(), skyBoxShaders.getFragmentShader());


    gl.useProgram(skyboxProgram);

    let skyboxObj = new Skybox("skybox");

    skyboxObj.setUniPosLocation(gl.getAttribLocation(skyboxProgram, "a_position"));
    skyboxObj.setUniSkyboxLocation(gl.getUniformLocation(skyboxProgram, "u_skybox"));
    
    
    // Create a buffer for positions
    skyboxObj.setPosBO(gl.createBuffer());
    // Bind it to ARRAY_BUFFER (think of it as ARRAY_BUFFER = positionBuffer)
    gl.bindBuffer(gl.ARRAY_BUFFER, skyboxObj.getPosBO());
    skyboxObj.setGeometryPos(new Float32Array(
      [
        -1, -1,
         1, -1,
        -1,  1,
        -1,  1,
         1, -1,
         1,  1,
      ]));
    // Put the positions in the buffer
    gl.bufferData(gl.ARRAY_BUFFER, skyboxObj.getGeometryPos(), gl.STATIC_DRAW);
    // Create a texture.
    let c = gl.createTexture(); 
    skyboxObj.setTexture(c);
    
   
    // var texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_CUBE_MAP, skyboxObj.getTexture());

    skyboxObj.setFaceInfos([
      {
        target: gl.TEXTURE_CUBE_MAP_POSITIVE_X,
        url: './skybox/right.jpg',
        
      },
      {
        target: gl.TEXTURE_CUBE_MAP_NEGATIVE_X,
        url: './skybox/left.jpg',
      },
      {
        target: gl.TEXTURE_CUBE_MAP_POSITIVE_Y,
        url: './skybox/top.jpg',
      },
      {
        target: gl.TEXTURE_CUBE_MAP_NEGATIVE_Y,
        url: './skybox/bottom.jpg',
      },
      {
        target: gl.TEXTURE_CUBE_MAP_POSITIVE_Z,
        url: './skybox/back.jpg',
      },
      {
        target: gl.TEXTURE_CUBE_MAP_NEGATIVE_Z,
        url: './skybox/front.jpg',
      },
    ]);

    skyboxObj.setLevel(0);
    skyboxObj.setInternalFormat(gl.RGBA);
    skyboxObj.setWidth(2048);
    skyboxObj.setHeight(2048);
    skyboxObj.setFormat(gl.RGBA);
    skyboxObj.setType(gl.UNSIGNED_BYTE);


    skyboxObj.getFaceInfos().forEach((faceInfo) => {
      const {target, url} = faceInfo;

      // setup each face so it's immediately renderable
      gl.texImage2D(target, skyboxObj.getLevel(), skyboxObj.getInternalFormat(), skyboxObj.getWidth(), skyboxObj.getHeight(), 0, skyboxObj.getFormat(), skyboxObj.getType(), null);

      // Asynchronously load an image
      const image = new Image();
      image.src = url;
      image.addEventListener('load', function() {
        // Now that the image has loaded make copy it to the texture.
        gl.bindTexture(gl.TEXTURE_CUBE_MAP, skyboxObj.getTexture());
        gl.texImage2D(target, skyboxObj.getLevel(), skyboxObj.getInternalFormat(), skyboxObj.getFormat(), skyboxObj.getType(), image);
        gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
      });
    });
    gl.generateMipmap(gl.TEXTURE_CUBE_MAP);
    gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    

    gl.useProgram(program);

    //Lichter
    let lightPosLoc = gl.getUniformLocation(program, 'lightPositions');
    let lightIntLoc = gl.getUniformLocation(program, 'lightIntensity');

    // Positionen der drei Punktlichter
    gl.uniform3fv(lightPosLoc, new Float32Array([
        3.0, 59.0, 0.0, // linkes Licht
        -65.0, 59.0, 0.0,  // mittleres Licht
        65.0, 59.0, 0.0     // rechtes Licht
    ]));

    // Standardlichtintensität
    gl.uniform1f(lightIntLoc, 0.34);

    //UI Slider
    setupSliders(cam, gl, lightIntLoc);

    //loading Objects
    await loadRoom(objList, gl, program);
    await loadSpitfire(objList, gl, program);
    await loadSofa(objList, gl, program);
    await loadUnionJack(objList, gl, program);
    await loadPaintings(objList, gl, program);
    await loadTV(objList, gl, program);

    gl.useProgram(program);

    cam.setUniLookAtLocation(gl.getUniformLocation(program, 'lookAt'));
    cam.setUniPerspectiveLocation(gl.getUniformLocation(program, 'perspective'));
    
    // sets the color of the background, 
    // it specifies the color values before calling gl.clear()
    gl.clearColor(0.75, 0.85, 0.8, 1.0);
    
    gl.uniformMatrix4fv(cam.getUniPerspectiveLocation(), false, cam.getPerspectiveMat());
    gl.enable(gl.DEPTH_TEST);
    
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    document.getElementById("loading").outerHTML="";
    document.getElementById("vertical-text").style.visibility = "visible"; 

    let flagId;
    let lanceId;

    let hullId;
    let blade1Id;
    let blade2Id;
    let blade3Id;
    let ex1Id;
    let ex2Id;
    let ex3Id;
    let ex4Id;
    let ex5Id;
    let ex6Id;




    for(let i=0; i <objList.length; i++){
      if(objList[i].getName()=="flag"){
        flagId=i;
      }
      if(objList[i].getName()=="lance"){
        lanceId=i;
      }

      if(objList[i].getName()=="hull"){
        hullId=i;
      }
      if(objList[i].getName()=="blade1"){
        blade1Id=i;
      }
      if(objList[i].getName()=="blade2"){
        blade2Id=i;
      }
      if(objList[i].getName()=="blade3"){
        blade3Id=i;
      }
      if(objList[i].getName()=="exhause1"){
        ex1Id=i;
      }
      if(objList[i].getName()=="exhause2"){
        ex2Id=i;
      }
      if(objList[i].getName()=="exhause3"){
        ex3Id=i;
      }
      if(objList[i].getName()=="exhause4"){
        ex4Id=i;
      }
      if(objList[i].getName()=="exhause5"){
        ex5Id=i;
      }
      if(objList[i].getName()=="exhause6"){
        ex6Id=i;
      }

    }

    async function loop(){
      gl.useProgram(program);
      
      
      cam.setLookAtMat(lookAt(cam.getEye(), cam.getLookAt(), cam.getUp()));
      cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()))
      
      gl.uniformMatrix4fv(cam.getUniLookAtLocation(), false, cam.getLookAtMat());
      
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      
      rotate+=1;
      
      for(let i=0; i<objList.length; i++){
        setUniformsToShader(objList[i], gl);
        bindBuffersForObj(gl, objList[i], program);

        //hier werden die Texturen gemacht
        if(objList[i].getName()=="videoPanel" && getPlaying()){
            gl.activeTexture(objList[i].getUVTexture());
            gl.bindTexture(gl.TEXTURE_2D, objList[i].getCreateTexture());
            gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, document.getElementById(getSong()));
            gl.uniform1i(objList[i].getSample(), objList[i].getUVTextureNR()); 
        }else{
            //hier werden die Texturen gemacht
            gl.activeTexture(objList[i].getUVTexture());
            gl.bindTexture(gl.TEXTURE_2D, objList[i].getCreateTexture());
            gl.uniform1i(objList[i].getSample(), objList[i].getUVTextureNR()); 
            gl.drawArrays(gl.TRIANGLES, 0, objList[i].getVertecies().length);
            //aufräumen
            gl.disableVertexAttribArray(objList[i].getPosAttribLocation());
            gl.disableVertexAttribArray(objList[i].getNormAttribLocation());
            gl.bindTexture(gl.TEXTURE_2D, null);
            gl.bindBuffer(gl.ARRAY_BUFFER, null);

        }

        gl.drawArrays(gl.TRIANGLES, 0, objList[i].getVertecies().length);
      }
      
      if(getTvState()=="trooper_vid"){
        rotateAroundOwnAxis(objList[flagId], 1);
        rotateAroundOwnAxis(objList[lanceId], 1);
      }else{
        setPositionVector(objList[flagId],  [1,1,1], [0,90,0], [-40,0,-90]);
        setPositionVector(objList[lanceId],  [1,1,1], [0,90,0], [-40,0,-90]);
      }


      if(getTvState()=="aces_vid"){
        rotateAroundOwnAxis(objList[hullId], 0.07);
        rotateAroundOwnAxis(objList[blade1Id], 0.07);
        rotateAroundOwnAxis(objList[blade2Id], 0.07);
        rotateAroundOwnAxis(objList[blade3Id], 0.07);
        rotateAroundOwnAxis(objList[ex1Id], 0.07);
        rotateAroundOwnAxis(objList[ex2Id], 0.07);
        rotateAroundOwnAxis(objList[ex3Id], 0.07);
        rotateAroundOwnAxis(objList[ex4Id], 0.07);
        rotateAroundOwnAxis(objList[ex5Id], 0.07);
        rotateAroundOwnAxis(objList[ex6Id], 0.07);
      }else{
        setPositionVector(objList[hullId],  [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[blade1Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[blade2Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[blade3Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex1Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex2Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex3Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex4Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex5Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
        setPositionVector(objList[ex6Id], [0.65,0.65,0.65], [0,230,0], [-80,0,-135]);
      }

      
      gl.useProgram(skyboxProgram);
      
      gl.bindBuffer(gl.ARRAY_BUFFER, skyboxObj.getPosBO());
      gl.enableVertexAttribArray(skyboxObj.getUniPosLocation());
      gl.vertexAttribPointer(skyboxObj.getUniPosLocation(), 2, gl.FLOAT, false, 0, 0);
      
      let viewMat = cam.getLookAtMat();
      
      viewMat[12] = 0;
      viewMat[13] = 0;
      viewMat[14] = 0;
      
      let outMat = [];
      
      matrixMultiplikation(outMat, cam.getPerspectiveMat(), viewMat);
      mat4Inverse(outMat,outMat);
      
      gl.uniformMatrix4fv(gl.getUniformLocation(skyboxProgram, 'u_viewDirectionProjectionInverse'), false, new Float32Array(outMat));        
      
      // Uniforms setzen
      gl.uniform1i(skyboxObj.getUniSkyboxLocation(), 0);
      
      gl.depthFunc(gl.LEQUAL); // wichtig für Skybox!
      
      // Skybox zeichnen
      gl.drawArrays(gl.TRIANGLES, 0, 6);

      gl.useProgram(program);
      switchMode();
      moveEvent(cam, objList);
      await switchTV(gl, objList, program);

      if(getCanvasBool() == true){

        let canvasWidth = canvas.width;
        let canvasHeight = canvas.height;

        gl.viewport(0, 0, canvasWidth, canvasHeight);

        cam.setAspect(canvasWidth / canvasHeight);
        cam.setPerspectiveMat(perspective(cam.getFovy(), cam.getAspect(), cam.getNear(), cam.getFar()));

        cam.setLookAtMat(lookAt(cam.getEye(), cam.getLookAt(), cam.getUp()));

        gl.uniformMatrix4fv(cam.getUniPerspectiveLocation(), false, cam.getPerspectiveMat());
        gl.uniformMatrix4fv(cam.getUniLookAtLocation(), false, cam.getLookAtMat());

      }
  
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);
  }
window.onload = init;




