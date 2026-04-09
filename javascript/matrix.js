"use strict";

import GraphicObj from "./graphicObj.js";

/**
 * Creates an identity matrix represented as an array.
 * @param {float[16]} out       overwrites the given float array with another one representing an identity matrix
 * @returns {float[16]}         returns an identity matrix
 */
export function identity(out){
    out = [
        1.0, 0.0, 0.0, 0.0,
        0.0, 1.0, 0.0, 0.0,
        0.0, 0.0, 1.0, 0.0,
        0.0, 0.0, 0.0, 1.0,
    ];
    return out;
}

/**
 * Translates the given matrix input by v.
 * Internally a new matrix is created as in place calculation isn't possible.
 * @param {float[16]} input     float array in column major order representation of the matrix
 * @param {float[3]} v          float array representing a translation vector
 * @returns {float[16]}         float array in column major order representation of the matrix
 */
export function translate(input, v){
    
    let xTrans = v[0];
    let yTrans = v[1];
    let zTrans = v[2];

    let bufferMat = new Float32Array(16);

    // Buffer-Matrix, weil Inplace-Verarbeitung nicht möglich
    bufferMat[0] = input[0];
    bufferMat[1] = input[1];
    bufferMat[2] = input[2];
    bufferMat[3] = input[3];
    bufferMat[4] = input[4];
    bufferMat[5] = input[5];
    bufferMat[6] = input[6];
    bufferMat[7] = input[7];
    bufferMat[8] = input[8];
    bufferMat[9] = input[9];
    bufferMat[10] = input[10];
    bufferMat[11] = input[11];
    bufferMat[12] = input[12];
    bufferMat[13] = input[13];
    bufferMat[14] = input[14];
    bufferMat[15] = input[15];

    bufferMat[12] = xTrans;
    bufferMat[13] = yTrans;
    bufferMat[14] = zTrans;

    let out = bufferMat;

    return out;
}

/**
 * Scales the given matrix input by v.
 * Internally a new matrix is created as in place calculation isn't possible.
 * @param {float[16]} input     float array in column major order representation of the matrix
 * @param {float[3]} v          float array representing the different scale values
 * @returns {float[16]}         float array in column major order representation of the matrix
 */
export function scale(input, v){
    
    let xScale = v[0];
    let yScale = v[1];
    let zScale = v[2];

    let bufferMat = new Float32Array(16);

    // Buffer-Matrix, weil Inplace-Verarbeitung nicht möglich
    bufferMat[0] = input[0];
    bufferMat[1] = input[1];
    bufferMat[2] = input[2];
    bufferMat[3] = input[3];
    bufferMat[4] = input[4];
    bufferMat[5] = input[5];
    bufferMat[6] = input[6];
    bufferMat[7] = input[7];
    bufferMat[8] = input[8];
    bufferMat[9] = input[9];
    bufferMat[10] = input[10];
    bufferMat[11] = input[11];
    bufferMat[12] = input[12];
    bufferMat[13] = input[13];
    bufferMat[14] = input[14];
    bufferMat[15] = input[15];

    bufferMat[0] = xScale*input[0];
    bufferMat[5] = yScale*input[5];
    bufferMat[10] = zScale*input[10];

    let out = bufferMat;

    return out;
}

/**
 * Helper function that converts degrees to radians.
 * @param {float} input     the degrees to be converted
 * @returns {float}         the degrees as radians      
 */
function degreeToRad(input){
    input = input*(Math.PI/180);
    return input;
}

/**
 * Rotates the given matrix input around the x axis by v.
 * Internally a new matrix is created as in place calculation isn't possible.
 * @param {float[16]} input     float array in column major order representation of the matrix
 * @param {float} v             float for degrees to rotate by
 * @returns {float[16]}         float array in column major order representation of the matrix
 */
export function rotateX(input, v){
    
    let rotateAngle = degreeToRad(v);

    let bufferMat = new Float32Array(16);

    // Buffer-Matrix, weil Inplace-Verarbeitung nicht möglich
    bufferMat[0] = input[0];
    bufferMat[1] = input[1];
    bufferMat[2] = input[2];
    bufferMat[3] = input[3];
    bufferMat[4] = input[4];
    bufferMat[5] = input[5];
    bufferMat[6] = input[6];
    bufferMat[7] = input[7];
    bufferMat[8] = input[8];
    bufferMat[9] = input[9];
    bufferMat[10] = input[10];
    bufferMat[11] = input[11];
    bufferMat[12] = input[12];
    bufferMat[13] = input[13];
    bufferMat[14] = input[14];
    bufferMat[15] = input[15];

    bufferMat[4] = (input[4] * Math.cos(rotateAngle)) + (input[8] * Math.sin(rotateAngle));
    bufferMat[5] = (input[5] * Math.cos(rotateAngle)) + (input[9]*Math.sin(rotateAngle));
    bufferMat[6] = (input[6] * Math.cos(rotateAngle)) + (input[10]*Math.sin(rotateAngle));
    bufferMat[8] = (input[4] * (-1)*Math.sin(rotateAngle)) + (input[8]*Math.cos(rotateAngle));
    bufferMat[9] = (input[5]*(-1)*Math.sin(rotateAngle)) + (input[9]*Math.cos(rotateAngle));
    bufferMat[10] = (input[6]*(-1)*Math.sin(rotateAngle)) + (input[10]*Math.cos(rotateAngle));

    return bufferMat;
}

/**
 * Rotates the given matrix input around the y axis by v.
 * Internally a new matrix is created as in place calculation isn't possible.
 * @param {float[16]} input     float array in column major order representation of the matrix
 * @param {float} v             float for degrees to rotate by
 * @returns {float[16]}         float array in column major order representation of the matrix
 */
export function rotateY(input, v){
    
    let rotateAngel = degreeToRad(v);

    let bufferMat = new Float32Array(16);

    // Buffer-Matrix, weil Inplace-Verarbeitung nicht möglich
    bufferMat[0] = input[0];
    bufferMat[1] = input[1];
    bufferMat[2] = input[2];
    bufferMat[3] = input[3];
    bufferMat[4] = input[4];
    bufferMat[5] = input[5];
    bufferMat[6] = input[6];
    bufferMat[7] = input[7];
    bufferMat[8] = input[8];
    bufferMat[9] = input[9];
    bufferMat[10] = input[10];
    bufferMat[11] = input[11];
    bufferMat[12] = input[12];
    bufferMat[13] = input[13];
    bufferMat[14] = input[14];
    bufferMat[15] = input[15];

    bufferMat[0] = (input[0]*Math.cos(rotateAngel))+(input[8]*(-1)*Math.sin(rotateAngel));
    bufferMat[1] = (input[1]*Math.cos(rotateAngel))+(input[9]*(-1)*Math.sin(rotateAngel));
    bufferMat[2] = (input[2]*Math.cos(rotateAngel))+(input[10]*(-1)*Math.sin(rotateAngel));
    bufferMat[8] = (input[0]*Math.sin(rotateAngel))+(input[8]*Math.cos(rotateAngel));
    bufferMat[9] = (input[1]*Math.sin(rotateAngel))+(input[9]*Math.cos(rotateAngel));
    bufferMat[10] = (input[2]*Math.sin(rotateAngel))+(input[10]*Math.cos(rotateAngel));
    

    return bufferMat;
}

/**
 * Rotates the given matrix input around the z axis by v.
 * Internally a new matrix is created as in place calculation isn't possible.
 * @param {float[16]} input     float array in column major order representation of the matrix
 * @param {float} v             float for degrees to rotate by
 * @returns {float[16]}         float array in column major order representation of the matrix
 */
export function rotateZ(input, v){
    
    let rotateAngel = degreeToRad(v);

    let bufferMat = new Float32Array(16);

    // Buffer-Matrix, weil Inplace-Verarbeitung nicht möglich
    bufferMat[0] = input[0];
    bufferMat[1] = input[1];
    bufferMat[2] = input[2];
    bufferMat[3] = input[3];
    bufferMat[4] = input[4];
    bufferMat[5] = input[5];
    bufferMat[6] = input[6];
    bufferMat[7] = input[7];
    bufferMat[8] = input[8];
    bufferMat[9] = input[9];
    bufferMat[10] = input[10];
    bufferMat[11] = input[11];
    bufferMat[12] = input[12];
    bufferMat[13] = input[13];
    bufferMat[14] = input[14];
    bufferMat[15] = input[15];

    bufferMat[0] = (input[0]*Math.cos(rotateAngel))+(input[4]*Math.sin(rotateAngel));
    bufferMat[1] = (input[1]*Math.cos(rotateAngel))+(input[5]*Math.sin(rotateAngel));
    bufferMat[2] = (input[2]*Math.cos(rotateAngel))+(input[6]*Math.sin(rotateAngel));
    bufferMat[4] = (input[0]*Math.sin(rotateAngel)*(-1))+(input[4]*Math.cos(rotateAngel));
    bufferMat[5] = (input[1]*Math.sin(rotateAngel)*(-1))+(input[5]*Math.cos(rotateAngel));
    bufferMat[6] = (input[2]*Math.sin(rotateAngel)*(-1))+(input[6]*Math.cos(rotateAngel));

    return bufferMat;
}

/**
 * Multiplies two matrices A and B and writes the result in result
 * @param {float[16]} result    float array in column major order representation containing AxB
 * @param {float[16]} A         float array representing matrix A (left matrix)
 * @param {float[16]} B         float array representing matrix B (right matrix)
 */
export function matrixMultiplikation(result, A, B){
// if result is one of the arguments, modify copy instead of result directly
if (result == A || result == B) {
    let tempResult = [];
    mat4Multiply(tempResult, A, B);
    mat4Copy(tempResult, result);
    return;
}

// loops over cells of the result matrix
for (let i = 0; i < 16; i++) {
    let col = (i / 4) | 0;
    let row = i % 4;

    // initialise current cell with 0
    result[i] = 0;

    // loop over the row of A and column of B
    // continuously adding the multiplication of the two values to the result cell
    for (let j = 0; j < 4; j++) {
        result[i] += A[row + j * 4] * B[j + col * 4];
    }
}
}

/**
 * Makes the camera look at the center point.
 * @param {float[3]} eye        eye vector
 * @param {float[3]} center     center vector
 * @param {float[3]} up         up vector 
 * @returns {float[16]}         float array in column major order containing the look at matrix for the camera
 */
export function lookAt(eye, center, up){
    let n = [
        eye[0] - center[0],
        eye[1] - center[1],
        eye[2] - center[2]
    ]

    let u = calculateCrossProduct(up, n);
    let v = calculateCrossProduct(n, u);

    let norm_n = normVector(n);
    let norm_u = normVector(u);
    let norm_v = normVector(v);

    let t = [
        multipleVectors(norm_u, eye)*(-1),
        multipleVectors(norm_v, eye)*(-1),
        multipleVectors(norm_n, eye)*(-1)
    ];

    // console.log("t: ", t);
    
    let out = [];

    out[0] = norm_u[0];
    out[1] = norm_v[0];
    out[2] = norm_n[0];
    out[3] = 0;
    out[4] = norm_u[1];
    out[5] = norm_v[1];
    out[6] = norm_n[1];
    out[7] = 0;
    out[8] = norm_u[2];
    out[9] = norm_v[2];
    out[10] = norm_n[2];
    out[11] = 0;
    out[12] = t[0];
    out[13] = t[1];
    out[14] = t[2];
    out[15] = 1;

    return out;

}

/**
 * Helper function that calculates the dot product (scalar product) of 2 vectors.
 * @param {float[3]} vec1   float[] representing 3 dimensional vector
 * @param {float[3]} vec2   float[] representing 3 dimensional vector
 * @returns {float}         the dot or scalar product of vec1 and vec2                          
 */
export function multipleVectors(vec1, vec2){
    let out = (vec1[0]*vec2[0])+(vec1[1]*vec2[1])+(vec1[2]*vec2[2]);
    return out;
}

/**
 * Helper function that calculates the cross product of 2 vectors.
 * @param {float[3]} vec1   float[] representing 3 dimensional vector
 * @param {float[3]} vec2   float[] representing 3 dimensional vector
 * @returns {float}         cross product of vec 1 and vec 2
 */
export function calculateCrossProduct(vec1, vec2){

    let out = [
        (vec1[1]*vec2[2]) - (vec1[2]*vec2[1]),
        (vec1[2]*vec2[0]) - (vec1[0]*vec2[2]),
        (vec1[0]*vec2[1]) - (vec1[1]*vec2[0])
    ]
    return out;

}

/**
 * Helper function that normalizes a vector to length 1 and returns it.
 * @param {float[3]} gVec   float[] containing x, y, z of the vector
 * @returns {float[]3}      float[] containing x, y, z of the vector but normalized to length 1
 */
export function normVector(gVec){
    let normVec = [
        (1/(Math.sqrt((Math.pow(gVec[0], 2))+(Math.pow(gVec[1], 2))+(Math.pow(gVec[2], 2)))))*gVec[0],
        (1/(Math.sqrt((Math.pow(gVec[0], 2))+(Math.pow(gVec[1], 2))+(Math.pow(gVec[2], 2)))))*gVec[1],
        (1/(Math.sqrt((Math.pow(gVec[0], 2))+(Math.pow(gVec[1], 2))+(Math.pow(gVec[2], 2)))))*gVec[2]

    ]
    return normVec;
}

/**
 * Calculates the perspective matrix for the camera.
 * @param {float} fovy      fov for the camera          
 * @param {float} aspect    aspect ratio for the camera 
 * @param {float} near      near plane distance
 * @param {float} far       far plane distance
 * @returns 
 */
export function perspective(fovy, aspect, near, far){

    let t = Math.tan((1/2)*degreeToRad(fovy))*near; //top
    let b = (-1)*t;  //bottom
    let r = t*aspect; //right
    let l = (-1)*r; //left

    let out = [];
    out[0] = 2/(r-l);
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = 2/(t-b);
    out[6] = 0;
    out[7] = 0;
    out[8] = (1/near)*((r+l)/(r-l));
    out[9] = (1/near)*((t+b)/(t-b));
    out[10] = (-1/near)*((far+near)/(far-near));
    out[11] = -1/near;
    out[12] = 0;
    out[13] = 0;
    out[14] = ((-2*far)/(far-near));
    out[15] = 0;

    return out;

}

/**
 * Sets the position matrix of a graphic object to its coordinates in world space.
 * @param {GraphicObj} obj      the graphic object to be positioned
 */
export function setPositionOfObj(obj){
    // Postionen im Raum festgelegt
    obj.setMoveMatrix(identity());
    obj.setMoveMatrix(translate(obj.getMoveMatrix(), [obj.getPosX(), obj.getPosY(), obj.getPosZ()]));
    
}

/**
 * Passes the translate matrix, scale matrix, rotateX, rotateY and rotateZ matrix uniforms to the shader.
 * Also passes the color uniform to the shader.
 * The shader is the currently active shader in the active program of the WebGL context.
 * @param {GraphicObj} obj     Graphics object 
 * @param {Object} context     WebGL context   
 */
export function setUniformsToShader(obj, context){
    context.uniformMatrix4fv(obj.getUniTranslateLocation(), false, obj.getMoveMatrix());
    context.uniformMatrix4fv(obj.getUniScaleLocation(), false, obj.getScaleMatrix());
    context.uniformMatrix4fv(obj.getUniRotateXLocation(), false, obj.getRotateXMatrix());
    context.uniformMatrix4fv(obj.getUniRotateYLocation(), false, obj.getRotateYMatrix());
    context.uniformMatrix4fv(obj.getUniRotateZLocation(), false, obj.getRotateZMatrix());
    context.uniform3fv(obj.getUniColorLocation(), obj.getColor());
}

/**
 * Sets the scale matrix of a graphic object to its scale in world space.
 * @param {GraphicObj} obj      the graphic object to be scaled
 */
export function setScaleOfObj(obj){
    //Skalierung im Raum
    obj.setScaleMatrix(identity());
    obj.setScaleMatrix(scale(obj.getScaleMatrix(), [obj.getScaleX(), obj.getScaleY(), obj.getScaleZ()]));
}

/**
 * Sets the 3 rotation matrices of a graphic object to its rotation in world space.
 * @param {GraphicObj} obj      the graphic object to be rotated
 */
export function rotateObj(obj){

    obj.setRotateXMatrix(identity());
    obj.setRotateXMatrix(rotateX(obj.getRotateXMatrix(), obj.getRotateX()));
    
    obj.setRotateYMatrix(identity());
    obj.setRotateYMatrix(rotateY(obj.getRotateYMatrix(), obj.getRotateY()));
    
    obj.setRotateZMatrix(identity());
    obj.setRotateZMatrix(rotateZ(obj.getRotateZMatrix(), obj.getRotateZ()));
    
}

export function setPositionVector(obj, scaleVector,rotateVector, posVector){
    obj.setScaleX(scaleVector[0]);
    obj.setScaleY(scaleVector[1]);
    obj.setScaleZ(scaleVector[2]);

    obj.setRotateX(rotateVector[0]);
    obj.setRotateY(rotateVector[1]);
    obj.setRotateZ(rotateVector[2]);

    obj.setPosX(posVector[0]);
    obj.setPosY(posVector[1]);
    obj.setPosZ(posVector[2]);

    setPositionOfObj(obj);
    setScaleOfObj(obj);
    rotateObj(obj);
}

/**
 * Calculates the inverse of a 4x4 matrix represented by a float[]
 * @param {float[16]} out       float array in column major order representation containing the output matrix
 * @param {float[16]} m         float array in column major order representation containing the matrix to be inverted
 */
export function mat4Inverse(out, m) {
	let inv = [];
	let det;
	let i;

	inv[0] = m[5]  * m[10] * m[15] - 
	         m[5]  * m[11] * m[14] - 
	         m[9]  * m[6]  * m[15] + 
	         m[9]  * m[7]  * m[14] +
	         m[13] * m[6]  * m[11] - 
	         m[13] * m[7]  * m[10];

	inv[4] = -m[4]  * m[10] * m[15] + 
	          m[4]  * m[11] * m[14] + 
	          m[8]  * m[6]  * m[15] - 
	          m[8]  * m[7]  * m[14] - 
	          m[12] * m[6]  * m[11] + 
	          m[12] * m[7]  * m[10];

	inv[8] = m[4]  * m[9] * m[15] - 
	         m[4]  * m[11] * m[13] - 
	         m[8]  * m[5] * m[15] + 
	         m[8]  * m[7] * m[13] + 
	         m[12] * m[5] * m[11] - 
	         m[12] * m[7] * m[9];

	inv[12] = -m[4]  * m[9] * m[14] + 
	           m[4]  * m[10] * m[13] +
	           m[8]  * m[5] * m[14] - 
	           m[8]  * m[6] * m[13] - 
	           m[12] * m[5] * m[10] + 
	           m[12] * m[6] * m[9];

	inv[1] = -m[1]  * m[10] * m[15] + 
	          m[1]  * m[11] * m[14] + 
	          m[9]  * m[2] * m[15] - 
	          m[9]  * m[3] * m[14] - 
	          m[13] * m[2] * m[11] + 
	          m[13] * m[3] * m[10];

	inv[5] = m[0]  * m[10] * m[15] - 
	         m[0]  * m[11] * m[14] - 
	         m[8]  * m[2] * m[15] + 
	         m[8]  * m[3] * m[14] + 
	         m[12] * m[2] * m[11] - 
	         m[12] * m[3] * m[10];

	inv[9] = -m[0]  * m[9] * m[15] + 
	          m[0]  * m[11] * m[13] + 
	          m[8]  * m[1] * m[15] - 
	          m[8]  * m[3] * m[13] - 
	          m[12] * m[1] * m[11] + 
	          m[12] * m[3] * m[9];

	inv[13] = m[0]  * m[9] * m[14] - 
	          m[0]  * m[10] * m[13] - 
	          m[8]  * m[1] * m[14] + 
	          m[8]  * m[2] * m[13] + 
	          m[12] * m[1] * m[10] - 
	          m[12] * m[2] * m[9];

	inv[2] = m[1]  * m[6] * m[15] - 
	         m[1]  * m[7] * m[14] - 
	         m[5]  * m[2] * m[15] + 
	         m[5]  * m[3] * m[14] + 
	         m[13] * m[2] * m[7] - 
	         m[13] * m[3] * m[6];

	inv[6] = -m[0]  * m[6] * m[15] + 
	          m[0]  * m[7] * m[14] + 
	          m[4]  * m[2] * m[15] - 
	          m[4]  * m[3] * m[14] - 
	          m[12] * m[2] * m[7] + 
	          m[12] * m[3] * m[6];

	inv[10] = m[0]  * m[5] * m[15] - 
	          m[0]  * m[7] * m[13] - 
	          m[4]  * m[1] * m[15] + 
	          m[4]  * m[3] * m[13] + 
	          m[12] * m[1] * m[7] - 
	          m[12] * m[3] * m[5];

	inv[14] = -m[0]  * m[5] * m[14] + 
	           m[0]  * m[6] * m[13] + 
	           m[4]  * m[1] * m[14] - 
	           m[4]  * m[2] * m[13] - 
	           m[12] * m[1] * m[6] + 
	           m[12] * m[2] * m[5];

	inv[3] = -m[1] * m[6] * m[11] + 
	          m[1] * m[7] * m[10] + 
	          m[5] * m[2] * m[11] - 
	          m[5] * m[3] * m[10] - 
	          m[9] * m[2] * m[7] + 
	          m[9] * m[3] * m[6];

	inv[7] = m[0] * m[6] * m[11] - 
	         m[0] * m[7] * m[10] - 
	         m[4] * m[2] * m[11] + 
	         m[4] * m[3] * m[10] + 
	         m[8] * m[2] * m[7] - 
	         m[8] * m[3] * m[6];

	inv[11] = -m[0] * m[5] * m[11] + 
	           m[0] * m[7] * m[9] + 
	           m[4] * m[1] * m[11] - 
	           m[4] * m[3] * m[9] - 
	           m[8] * m[1] * m[7] + 
	           m[8] * m[3] * m[5];

	inv[15] = m[0] * m[5] * m[10] - 
	          m[0] * m[6] * m[9] - 
	          m[4] * m[1] * m[10] + 
	          m[4] * m[2] * m[9] + 
	          m[8] * m[1] * m[6] - 
	          m[8] * m[2] * m[5];

	det = m[0] * inv[0] + m[1] * inv[4] + m[2] * inv[8] + m[3] * inv[12];

	if (det == 0) {
		mat4Copy(m, out); // singular matrix, can't invert
		return;
	}

	det = 1.0 / det;

	for (i = 0; i < 16; i++)
		out[i] = inv[i] * det;

	return;
}