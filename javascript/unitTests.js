'use strict';
import {
    identity,
    translate, 
    scale,
    rotateX,
    rotateY,
    rotateZ,
    multipleVectors,
    calculateCrossProduct,
    lookAt,
    perspective,
    normVector,
} from "./matrix.js";
//test werte für identity matrix
const matrix1 = [1,2,3,4,5,6,7,8,1,2,3,4,5,6,7,8];
const matrix2 =  [0]
const matrix3 =  [Math.sin];

//test werte für translate mit x,y,z coordinate & scale
const trans1 = [2,3,4];
const trans2 = [Math.sin,Math.cos,Math.sin];
const trans3 = ["Hello","I'm","testing"];
const empty = [];

//test werte für rotate
const degree1 = 30;
const degree0 = 0;
const degreeM = Math.sin;

//Tests:

//identity
console.log("Hier wird die Identity Matrix getestet:");
console.log("Identity Test normal: " + identity(matrix1));
console.log("Identity Test mit 0: " + identity(matrix2));
console.log("Identity Test mit sin: " + identity(matrix3));


//translate
console.log("Hier wird die Translate Methode getestet:");
console.log("Translate Test normal:") + console.table(translate(identity(),trans1));
console.log("Translate Test mit math funktionen: ") + console.table(translate(identity(),trans2));
console.log("Translate Test mit Strings: ") + console.table(translate(identity(),trans3));
console.log("Translate Test mit empty: ") + console.table(translate(identity(),empty));


//scale
console.log("Hier wird die Scale Methode getestet:");
console.log("Scale Test normal:") + console.table(scale(identity(),trans1));
console.log("Scale Test mit math Funkt.:") + console.table(scale(identity(),trans2));
console.log("Scale Test mit Strings:") + console.table(scale(identity(),trans3));
console.log("Scale Test mit nix:") + console.table(scale(identity(),empty));


//rotateX 
console.log("Hier wird die rotateX Methode getestet:");
console.log("rotateX Test normal: ") + console.table(rotateX(identity(),degree1));
console.log("rotateX Test mit 0: ") + console.table(rotateX(identity(),degree0));
console.log("rotateX Test mit math Funkt.: ") + console.table(rotateX(identity(),degreeM));


//rotateY
console.log("Hier wird die rotateY Methode getestet:");
console.log("rotateY Test normal: ") + console.table(rotateY(identity(),degree1));
console.log("rotateY Test mit 0: ") + console.table(rotateY(identity(),degree0));
console.log("rotateY Test mit math Funkt.: ") + console.table(rotateY(identity(),degreeM));


//rotateZ
console.log("Hier wird die rotateZ Methode getestet:");
console.log("rotateZ Test normal: ") + console.table(rotateZ(identity(),degree1));
console.log("rotateZ Test mit 0: ") + console.table(rotateZ(identity(),degree0));
console.log("rotateZ Test mit math Funkt.: ") + console.table(rotateZ(identity(),degreeM));


//test werte für lookat
const eins = [1,1,1];
const zwei = [1,0.5,1];
const drei = [0.5,0.5,0.5];

//multiply & cross Produkt Vektors & normVektor
console.log("Hier werden die multiply & cross Produkt Vektors & normVektor Methoden getestet:");
console.log("Multiply Vektors: ") + console.log(multipleVectors(eins,zwei));
console.log("Cross Produkt Vektors: ") + console.log(calculateCrossProduct(zwei,drei));
console.log("Norm Vektor: ") + console.log(normVector(zwei));


//lookAt
console.log("Hier wird die lookAt Methode getestet:");
console.log("lookAt Test normal: ") + console.table(lookAt(eins,zwei,drei));
console.log("lookAt Test mit <1 für eye: ") + console.table(lookAt(trans1,zwei,drei));
console.log("lookAt Test mit <1: für center ") + console.table(lookAt(eins,trans1,drei));
console.log("lookAt Test mit <1 für up: ") + console.table(lookAt(eins,zwei,trans1));

console.log("lookAt Test mit math: ") + console.table(lookAt(eins,zwei,trans2));
console.log("lookAt Test mit Strings: ") + console.table(lookAt(eins,zwei,trans3));
console.log("lookAt Test mit empty: ") + console.table(lookAt(eins,zwei,empty));


//perspective
console.log("Hier wird die perspective Methode getestet:");
console.log("Perspective normal: ") + console.table(perspective(30,800,2,4));
console.log("Perspective mit 0 Wert für fovy: ") + console.table(perspective(0,800,2,4));
console.log("Perspective mit 0 Wert für aspect: ") + console.table(perspective(30,0,2,4));
console.log("Perspective mit 0 Wert für near: ") + console.table(perspective(30,800,0,4));
console.log("Perspective mit 0 Wert für far: ") + console.table(perspective(30,800,2,0));
console.log("Perspective mit math Funkt.: ") + console.table(perspective(30,800,2,degreeM));