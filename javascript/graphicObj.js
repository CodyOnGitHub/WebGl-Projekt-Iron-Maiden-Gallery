"use strict";

/**
 * This class represents a Graphic Object in WebGl.
 * It contains various fields for BufferObjects for UV values, Vertices and Normals.
 * It contains its position, scale and rotation in world space, also as matrices.
 * Every field has getters and setters for it.
 */
export default class GraphicObj {
  #mName;
  #mUVBO;
  #mVertBO;
  #mNormalBO;
  
  #mPosAttribLocation;
  #mNormAttribLocation;
  #mUVAttribLocation;

  #mColor = [0.8, 0.8, 0.8];
  #mUniColorLocation;
  

  #mVertecies;
  #mVertexTextures;
  #mVertexNormals;
  #mUVPosition;
  #mSample;

  #mPosX = 0;
  #mPosY = 0;
  #mPosZ = 0;

  #mScaleX = 1;
  #mScaleY = 1;
  #mScaleZ = 1;

  #mRotateX = 0;
  #mRotateY = 0;
  #mRotateZ = 0;


  #mMoveMatrix;
  #mScaleMatrix;
  #mRotateXMatrix;
  #mRotateYMatrix;
  #mRotateZMatrix;


  #mUniTranslateLocation;
  #mUniScaleLocation;
  #mUniRotateXLocation;
  #mUniRotateYLocation;
  #mUniRotateZLocation;

  #mTexture
  #mSamplerNumber
  #mUVTexture
  #mUVTextureNR
  #mCreateText
  
  /**
   * Creates a new GraphicObj.
   * @param {String} name the name of the GraphicObj
   */
  constructor(name) {
    this.setName(name);
    this.setColor([0.8, 0.8, 0.8]);
  }

  /**
   * Name setter
   * @param {String} name 
   */
  setName(name) {
    this.#mName = name;
  }
  /**
   * Name getter
   * @returns {String}
   */
  getName() {
    return this.#mName;
  }

  /**
   * Vertex array setter
   * @param {float[]} vertArray 
   */
  setVertecies(vertArray) {
    this.#mVertecies = vertArray;
  }
  /**
   * Verex array getter
   * @returns {float[]}
   */
  getVertecies() {
    return this.#mVertecies;
  }

  /**
   * Texture array setter
   * @param {float[]} textureArray 
   */
  setVertexTextures(textureArray) {
    this.#mVertexTextures = textureArray;
  }
  /**
   * Texture array getter
   * @returns {float[]}
   */
  getVertexTextures() {
    return this.#mVertexTextures;
  }

  /**
   * Normals array setter
   * @param {float[]} normalArray 
   */
  setVertexNormals(normalArray){
    this.#mVertexNormals = normalArray;
  }

  /**
   * Normals array getter
   * @returns {float[]}
   */
  getVertexNormals(){
    return this.#mVertexNormals;
  }

  /**
   * Setter for x
   * @param {float} x 
   */

  setUVPosition(position){
    this.#mUVPosition = position;
  }
  getUVPosition(){
    return this.#mUVPosition;
  }

  getSample(){
    return this.#mSample;
  }

  setSample(position){
    this.#mSample = position;
  }


  setPosX(x) {
    this.#mPosX = x;
  }
  /**
   * Getter for x
   * @returns float
   */
  getPosX() {
    return this.#mPosX;
  }
  
  /**
   * Setter for y
   * @param {float} y 
   */
  setPosY(y) {
    this.#mPosY = y;
  }
  /**
   * Getter for y
   * @returns float
   */
  getPosY() {
    return this.#mPosY;
  }
  
  /**
   * Setter for z
   * @param {float} z
   */
  setPosZ(z) {
    this.#mPosZ = z;
  }
  /**
   * Getter for z
   * @returns float
   */
  getPosZ() {
    return this.#mPosZ;
  }
  
  /**
   * Setter for x scale
   * @param {float} x 
   */
  setScaleX(x) {
    this.#mScaleX = x;
  }
  /**
   * Getter for x scale
   * @returns float
   */
  getScaleX() {
    return this.#mScaleX;
  }
  
  /**
   * Setter for y scale
   * @param {float} y 
   */
  setScaleY(y) {
    this.#mScaleY = y;
  }
  /**
   * Getter for y scale
   * @returns float
   */
  getScaleY() {
    return this.#mScaleY;
  }
  
  /**
   * Setter for z scale
   * @param {float} z 
   */
  setScaleZ(z) {
    this.#mScaleZ = z;
  }
  /**
   * Getter for z scale
   * @returns float
   */
  getScaleZ() {
    return this.#mScaleZ;
  }
  
  /**
   * Setter for x rotation
   * @param {float} x 
   */
  setRotateX(rotX) {
    this.#mRotateX = rotX;
  }
  /**
   * Getter for x rotation
   * @returns float
   */
  getRotateX() {
    return this.#mRotateX;
  }
  
  /**
   * Setter for y rotation
   * @param {float} y 
   */
  setRotateY(rotY) {
    this.#mRotateY = rotY;
  }
  /**
   * Getter for y rotation
   * @returns float
   */
  getRotateY() {
    return this.#mRotateY;
  }
  
  /**
   * Setter for x rotation
   * @param {float} x 
   */
  setRotateZ(rotZ) {
    this.#mRotateZ = rotZ;
  }
  /**
   * Getter for z rotation
   * @returns float
   */
  getRotateZ() {
    return this.#mRotateZ;
  }
  
  /**
   * Setter for the UV Buffer Object
   * @param {*} uvBufferValue 
   */
  setUVBuffer(uvBufferValue) {
    this.#mUVBO = uvBufferValue;
  }
  /**
   * Getter for the UV Buffer Object
   * @returns 
   */
  getUVBuffer() {
    return this.#mUVBO;
  }

  /**
   * Setter for VertexBufferObject
   * @param {*} VBO 
   */
  setVertBo(VBO) {
    this.#mVertBO = VBO;
  }
  /**
   * Getter for VertexBufferObject
   * @returns 
   */
  getVertBo() {
    return this.#mVertBO;
  }

  /**
   * Setter for NormalBufferObject
   * @param {*} NBO 
   */
  setNormalBo(NBO){
    this.#mNormalBO = NBO;
  }
  /**
   * Getter for Normal Buffer Object
   * @returns 
   */
  getNormalBo(){
    return this.#mNormalBO;
  }

  /**
   * Sets the location of the position attribute in the shader.
   * @param {*} PAL 
   */
  setPosAttribLocation(PAL) {
    this.#mPosAttribLocation = PAL;
  }
  /**
   * Gets the location of the position attribute in the shader.
   * @returns {*} 
   */
  getPosAttribLocation() {
    return this.#mPosAttribLocation;
  }

  /**
   * Sets the location of the normal attribute in the shader.
   * @param {*} NAL 
   */
  setNormAttribLocation(NAL) {
    this.#mNormAttribLocation = NAL;
  }
  /**
   * Gets the normal attribute location from the shader.
   * @returns 
   */
  getNormAttribLocation() {
    return this.#mNormAttribLocation;
  }

  /**
   * Sets the translation matrix of the Graphic Object
   * @param {float[16]} MOV     float array in column major order representation
   */
  setMoveMatrix(MOV) {
    this.#mMoveMatrix = MOV;
  }

  /**
   * Gets the translation matrix of the Graphic Object
   * @returns {float[16]}
   */
  getMoveMatrix() {
    return this.#mMoveMatrix;
  }

  /**
   * Sets the scale matrix of the Graphic Object
   * @param {float[16]} SCALE         float array in column major order representation
   */
  setScaleMatrix(SCALE) {
    this.#mScaleMatrix = SCALE;
  }
  /**
   * Gets the scale matrix of the Graphic Object
   * @returns {float[16]}
   */
  getScaleMatrix() {
    return this.#mScaleMatrix;
  }

  /**
   * Sets the rotateX matrix of the Graphic Object
   * @param {float[16]} ROTATE      float array in column major order representation
   */
  setRotateXMatrix(ROTATE) {
    this.#mRotateXMatrix = ROTATE;
  }
  /**
   * Gets the rotateX matrix of the Graphic Object
   * @returns {float[16]}
   */
  getRotateXMatrix() {
    return this.#mRotateXMatrix;
  }
  
  /**
   * Sets the rotateY matrix of the Graphic Object
   * @param {float[16]} ROTATE      float array in column major order representation
   */
  setRotateYMatrix(ROTATE) {
    this.#mRotateYMatrix = ROTATE;
  }
  /**
   * Gets the rotateY matrix of the Graphic Object
   * @returns {float[16]}
   */
  getRotateYMatrix() {
    return this.#mRotateYMatrix;
  }

  /**
   * Sets the rotateZ matrix of the Graphic Object
   * @param {float[16]} ROTATE      float array in column major order representation
   */
  setRotateZMatrix(ROTATE) {
    this.#mRotateZMatrix = ROTATE;
  }
  /**
   * Gets the rotateZ matrix of the Graphic Object
   * @returns {float[16]}
   */
  getRotateZMatrix() {
    return this.#mRotateZMatrix;
  }

  /**
   * Sets the uniform location of the translate uniform
   * @param {*} translate 
   */
  setUniTranslateLocation(translate){
      this.#mUniTranslateLocation = translate;
  }
  /**
   * Gets the uniform location of the translate uniform
   * @returns 
   */
  getUniTranslateLocation(){
      return this.#mUniTranslateLocation;
  }

  /**
   * Sets the uniform location of the scale uniform
   * @param {*} translate 
   */
  setUniScaleLocation(scale){
      this.#mUniScaleLocation = scale;
  }
  /**
   * Gets the uniform location of the scale uniform
   * @returns 
   */
  getUniScaleLocation(){
      return this.#mUniScaleLocation;
  }
  
  /**
   * Sets the uniform location of the rotateX uniform
   * @param {*} translate 
   */
  setUniRotateXLocation(rotateX){
      this.#mUniRotateXLocation = rotateX;
  }
  /**
   * Gets the uniform location of the rotateX uniform
   * @returns 
   */
  getUniRotateXLocation(){
      return this.#mUniRotateXLocation;
  }

  /**
   * Sets the uniform location of the rotateY uniform
   * @param {*} translate 
   */
  setUniRotateYLocation(rotateY){
      this.#mUniRotateYLocation = rotateY;
  }
  /**
   * Gets the uniform location of the rotateY uniform
   * @returns 
   */
  getUniRotateYLocation(){
      return this.#mUniRotateYLocation;
  }

  /**
   * Sets the uniform location of the rotateZ uniform
   * @param {*} translate 
   */
  setUniRotateZLocation(rotateZ){
      this.#mUniRotateZLocation = rotateZ;
  }
  /**
   * Gets the uniform location of the rotateZ uniform
   * @returns 
   */
  getUniRotateZLocation(){
      return this.#mUniRotateZLocation;
  }

  /**
   * Sets the color of the Graphic Object
   * @param {float[3]} color    float array containing RGB values for the color 
   */
  setColor(color){
      this.#mColor = color;
  }
  /**
   * Gets the color of the Graphic Object
   * @returns {float[3]}
   */
  getColor(){
      return this.#mColor;
  }

  /**
   * Sets the uniform location of the color uniform
   * @param {*} loc 
   */
  setUniColorLocation(loc){
      this.#mUniColorLocation = loc;
  }
  /**
   * Gets the color uniform location
   * @returns 
   */
  getUniColorLocation(){
      return this.#mUniColorLocation;
  }
  
  /**
   * Sets the texture object of the Graphics Object
   * @param {WebGLTexture} texture  the texture object
   */
  setTexture(texture) {
    this.#mTexture = texture;
  }
  /**
   * Gets the WebGLTexture object of the Graphics Object
   * @returns {WebGLTexture}
   */
  getTexture() {
      return this.#mTexture;
  }

  setUVTexture(texture) {
    this.#mUVTexture = texture;
  }

  getUVTexture() {
      return this.#mUVTexture;
  }

  setUVTextureNR(texture) {
    this.#mUVTextureNR = texture;
  }

  getUVTextureNR() {
      return this.#mUVTextureNR;
  }

  setCreateTexture(texture) {
    this.#mCreateText = texture;
  }

  getCreateTexture() {
     return this.#mCreateText;
  }
   

  setSamplerNumber(number) {
      this.#mSamplerNumber = number;
  }

  getSamplerNumber() {
      return this.#mSamplerNumber;
  }

  /**
   * Sets the attribute location of the UV attribute
   * @param {*} UVAL 
   */
  setUVAttribLocation(UVAL) {
    this.#mUVAttribLocation = UVAL;
  }
  /**
   * Gets the attribute location of the UV attribute
   * @returns 
   */
  getUVAttribLocation() {
    return this.#mUVAttribLocation;
  }
}


