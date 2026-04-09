"use strict";

/**
 * This class represents the skybox object.
 * It contains attributes for its position as well as size and other things.
 */
export default class Skybox{
    #mName;

    //Positionen der Shaderwerte der Skybox im Skyboxprogramm
    #mUniPosLocation;
    #mUniSkyboxLocation;

    //der Buffer der Skybox
    #mPosBO;
    
    //Position der Skybox Positionen
    #mGeometryPos;
    
    //Texturdaten
    #mTexture;
    #mFaceInfos;


    //Variablen für das binden des Buffers
    #mLevel;
    #mInternalFormat;
    #mWidth;
    #mHeight;
    #mformat;
    #mType;

    /**
     * Creates a new Skybox object with its name.
     * @param {String} name 
     */
    constructor(name){
        this.setName(name);
    }

    /**
     * Setter for the Skybox object name.
     * @param {String} name 
     */
    setName(name){
        this.#mName = name;
    }
    /**
     * Getter for the skybox object name.
     * @returns {String}
     */
    getName(){
        return this.#mName;
    }

    /**
     * Seter for the uniform location of the position uniform.
     * @param {*} posLocation 
     */
    setUniPosLocation(posLocation){
        this.#mUniPosLocation = posLocation;
    }
    /**
     * Geter for the uniform location of the position uniform.
     * @returns {*}
     */
    getUniPosLocation(){
        return this.#mUniPosLocation;
    }

    /**
     * Setter for the uniform location of the skybox position.
     * @param {*} posLocation 
     */
    setUniSkyboxLocation(posLocation){
        this.#mUniSkyboxLocation = posLocation;
    }
    /**
     * Getter for the uniform location of the skybox position.
     * @returns {*}
     */
    getUniSkyboxLocation(){
        return this.#mUniSkyboxLocation
    }

    /**
     * Sets the position buffer object of the skybox bounds.
     * @param {*} posBO 
     */
    setPosBO(posBO) {
    this.#mPosBO = posBO;
    }    
    /**
     * Gets the position buffer object of the skybox bounds.
     * @returns {*}
     */
    getPosBO() {
        return this.#mPosBO;
    }
    
    /**
     * Sets the geometry position of the skybox object.
     * @param {float[]} geometryPos 
     */
    setGeometryPos(geometryPos) {
        this.#mGeometryPos = geometryPos;
    }
    /**
     * Gets the geometry positoin of the skybox object.
     * @returns {*}
     */
    getGeometryPos() {
        return this.#mGeometryPos;
    }
    
    /**
     * Sets the texture object of the skybox.
     * @param {*} texture 
     */
    setTexture(texture) {
        this.#mTexture = texture;
    }
    /**
     * Gets the texture object of the skybox.
     * @returns {*}
     */
    getTexture() {
        return this.#mTexture;
    }
    
    /**
     * Sets the face infos of the skybox object.
     * @param {*} faceInfos 
     */
    setFaceInfos(faceInfos) {
        this.#mFaceInfos = faceInfos;
    }
    /**
     * Gets the face infos of the skybox object.
     * @returns {*}
     */
    getFaceInfos() {
        return this.#mFaceInfos;
    }
    
    /**
     * Sets the mip-map reduction level of the skybox texture.
     * A level of 0 uses the full texture resolution.
     * Any level higher than 0 halves the side length f the texture per level.
     * @param {int} level 
     */
    setLevel(level) {
        this.#mLevel = level;
    }
    /**
     * Gets the mip-map reduction level of the skybox texture.
     * @returns {int}
     */
    getLevel() {
        return this.#mLevel;
    }
    
    /**
     * Sets the internal format of the texture.
     * The GLenum represents different values such as RGB or RGBA, depending on the wanted format.
     * @param {GLenum} internalFormat 
     */
    setInternalFormat(internalFormat) {
        this.#mInternalFormat = internalFormat;
    }
    /**
     * Gets the internal format of the texture.
     * @returns {GLenum}
     */
    getInternalFormat() {
        return this.#mInternalFormat;
    }
    
    /**
     * Setter for the width of the texture.
     * @param {int} width 
     */
    setWidth(width) {
        this.#mWidth = width;
    }
    /**
     * Getter for the width of the texture.
     * @returns {int}
     */
    getWidth() {
        return this.#mWidth;
    }
    
    /**
     * Setter for the height of the texture.
     * @param {int} height 
     */
    setHeight(height) {
        this.#mHeight = height;
    }
    /**
     * Getter for the height of the texture.
     * @returns {int}
     */
    getHeight() {
        return this.#mHeight;
    }
    
    /**
     * Sets the format of the texture.
     * In WebGL1 this format has to be the same as the internal format.
     * @param {GLenum} format 
     */
    setFormat(format) {
        this.#mformat = format;
    }
    /**
     * Gets the format of the texture.
     * @returns {GLenum}
     */
    getFormat() {
        return this.#mformat;
    }
    
    /**
     * Sets the datatype of the texel data.
     * Standard is gl.UNSIGNED_BYTE for 8 bits per channel of gl.RGBA.
     * @param {GLenum} type 
     */
    setType(type) {
        this.#mType = type;
    }
    /**
     * Gets the datatype of the texel data.
     * @returns {GLenum}
     */
    getType() {
        return this.#mType;
    }
    
}