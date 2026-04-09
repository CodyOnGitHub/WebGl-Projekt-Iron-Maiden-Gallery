"use strict";
/**
 * This class represents a camera object in WebGL.
 * It contains its position (eye), the point it is looking at (lookAt) as well as its up vector.
 * Each field has appropriate geter and setter methods.
 */
export default class Camera{

    #mName;
    #mEye;
    #mLookAt;
    #mUp;
    #mLookAtMat;

    #mFovy  // Höhenwinkel vom Sichtfeld
    #mAspect // Breite durch Höhe vom Canvas
    #mNear
    #mFar
    #mPerspectiveMat;

    #mEyeX = -1;
    #mEyeY = 40.0;
    #mEyeZ = 30.0;

    #mLookAtX = 5.0;
    #mLookAtY = 40.0;
    #mLookAtZ = 0.0;

    #mUniLookAtLocation;
    #mUniPerspectiveLocation;

    /**
     * Constructor for a camera.
     * @param {String} name         Camera name
     * @param {float[3]} up         Up Vector
     * @param {float} fovy          vertical field of view
     * @param {float} aspect        aspect ratio
     * @param {float} near          near plane
     * @param {float} far           far plane
     */
    constructor(name, up, fovy, aspect, near, far){
        this.setName(name);
        this.setEye([this.getEyeX(), this.getEyeY(), this.getEyeZ()]);
        this.setLookAt([this.getLookAtX(), this.getLookAtY(), this.getLookAtZ()]);
        this.setUp(up);

        this.setFovy(fovy);
        this.setAspect(aspect);
        this.setNear(near);
        this.setFar(far);
    }

    /**
     * Returns the normalized vector of the forward component of the camera's movement.
     * No vertical movement is allowed, thus the y component of the vector is always zero.
     * @returns {float[3]}
     */
    getForwardVector() {
    let eye = this.getEye();
    let center = this.getLookAt();
        return this.normalize([
            center[0] - eye[0],
            0, // Nur horizontale Bewegung
            center[2] - eye[2]
        ]);
    }

    /**
     * Returns the normalized vector of the horizontal component of the camera's movement.
     * No vertical movement is allowed, thus the y component of the vector is always zero.
     * @returns {float[3]}
     */
    getRightVector() {
        let forward = this.getForwardVector();
        return this.normalize([
            forward[2], // right = cross(up, forward)
            0,
            -forward[0]
        ]);
    }

    /**
     * Helper function to normalize a vector to length 1 so it can function as a direction vector.
     * @param {float[3]} vec            a float array representing the vector to be normalized 
     * @returns {float[3]}              a float array containing the normalized vector
     */
    normalize(vec) {
        let length = Math.hypot(vec[0], vec[1], vec[2]);
        return [vec[0]/length, vec[1]/length, vec[2]/length];
    }

    /**
     * Setter for the name
     * @param {String} name 
     */
    setName(name){
        this.#mName = name;
    }
    /**
     * Getter for the name
     * @returns {String}
     */
    getName(){
        return this.#mName;
    }

    /**
     * Setter for the eye vector
     * @param {float[3]} eye 
     */
    setEye(eye){
        this.#mEye = eye;
    }
    /**
     * Getter for the eye vector
     * @returns {float[3]}
     */
    getEye(){
        return this.#mEye;
    }

    /**
     * Setter for the lookAt vector
     * @param {float[3]} lookAt 
     */
    setLookAt(lookAt){
        this.#mLookAt = lookAt;
    }
    /**
     * Getter for the lookAt vector
     * @returns {float[3]}
     */
    getLookAt(){
        return this.#mLookAt;
    }

    /**
     * Setter for the up vector
     * @param {float[3]} up 
     */
    setUp(up){
        this.#mUp = up;
    }
    /**
     * Getter for the up vector
     * @returns {float[3]}
     */
    getUp(){
        return this.#mUp;
    }
    
    /**
     * Setter for the lookAt matrix
     * @param {float[16]} mat 
     */
    setLookAtMat(mat){
        this.#mLookAtMat = mat;
    }
    /**
     * Getter for the lookAt matrix
     * @returns {float[16]}
     */
    getLookAtMat(){
        return this.#mLookAtMat
    }
    
    /**
     * Setter for the vertical FOV
     * @param {float} fovy 
     */
    setFovy(fovy){
        this.#mFovy = fovy;
    }
    /**
     * Getter for the vertical FOV
     * @returns {float}
     */
    getFovy(){
        return this.#mFovy;
    }

    /**
     * Setter for the aspect ratio
     * @param {float} aspect 
     */
    setAspect(aspect){
        this.#mAspect = aspect;
    }
    /**
     * Getter for the aspect ratio
     * @returns {float}
     */
    getAspect(){
        return this.#mAspect;
    }

    /**
     * Setter for the near plane
     * @param {float} near 
     */
    setNear(near){
        this.#mNear = near;
    }
    /**
     * Getter for the near plane
     * @returns {float}
     */
    getNear(){
        return this.#mNear;
    }

    /**
     * Setter for the far plane
     * @param {float} far 
     */
    setFar(far){
        this.#mFar = far;
    }
    /**
     * Getter for the far plane
     * @returns {float}
     */
    getFar(){
        return this.#mFar;
    }
    
    /**
     * Setter for the perspective matrix
     * @param {float[16]} mat 
     */
    setPerspectiveMat(mat){
        this.#mPerspectiveMat = mat;
    }
    /**
     * Getter for the perspective matrix
     * @returns {float[16]}
     */
    getPerspectiveMat(){
        return this.#mPerspectiveMat;
    }

    /**
     * Setter for eye x
     * @param {float} x 
     */
    setEyeX(x){
        this.#mEyeX = x;
        
    }
    /**
     * Getter for eye x
     * @returns {float}
     */
    getEyeX(){
        return this.#mEyeX;
    }
    
    /**
     * Setter for eye y
     * @param {float} y 
     */
    setEyeY(y){
        this.#mEyeY = y;
    }
    /**
     * Getter for eye y
     * @returns {float}
     */
    getEyeY(){
        return this.#mEyeY;
    }
    
    /**
     * Setter for eye z
     * @param {float} z 
     */
    setEyeZ(z){
        this.#mEyeZ = z;
    }
    /**
     * Getter for eye z
     * @returns {float}
     */
    getEyeZ(){
        return this.#mEyeZ;
    }

    /**
     * Setter for lookAt x
     * @param {float} x 
     */
    setLookAtX(x){
        this.#mLookAtX = x;    
    }
    /**
     * Setter for lookAt x
     * @returns {float}
     */
    getLookAtX(){
        return this.#mLookAtX;
    }

    /**
     * Setter for lookAt y
     * @param {float} y 
     */
    setLookAtY(y){
        this.#mLookAtY = y;
    }
    /**
     * Setter for lookAt y
     * @returns {float}
     */
    getLookAtY(){
        return this.#mLookAtY;
    }

    /**
     * Setter for lookAt z
     * @param {float} z 
     */
    setLookAtZ(z){
        this.#mLookAtZ = z;
    }
    /**
     * Setter for lookAt z
     * @returns {float}
     */
    getLookAtZ(){
        return this.#mLookAtZ;
    }

    /**
     * Setter for uniform location for lookAt uniform
     * @param {*} lookAt        location of lookAt uniform 
     */
    setUniLookAtLocation(lookAt){
      this.#mUniLookAtLocation = lookAt;
    }
    /**
     * Getter for lookAt uniform location
     * @returns {*}
     */
    getUniLookAtLocation(){
        return this.#mUniLookAtLocation;
    }
    
    /**
     * Setter for uniform location of perspective uniform
     * @param {*} perspective 
     */
    setUniPerspectiveLocation(perspective){
        this.#mUniPerspectiveLocation = perspective;
    }
    /**
     * Getter for uniform location of perspective uniform
     * @returns 
     */
    getUniPerspectiveLocation(){
        return this.#mUniPerspectiveLocation;
    }

}