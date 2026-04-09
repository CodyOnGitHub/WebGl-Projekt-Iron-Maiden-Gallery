
precision mediump float;
attribute vec3 vertPosition;
attribute vec3 vertNormal;
varying vec3 vNormal;
varying vec3 vPos;
uniform mat4 translate;
uniform mat4 scale;
uniform mat4 rotateX;
uniform mat4 rotateY;
uniform mat4 rotateZ;
uniform mat4 lookAt;
uniform mat4 perspective;


attribute vec2 uvPosition;
varying vec2 uvVarying;

void main(){

    uvVarying = uvPosition;

    
    mat4 model = rotateX * rotateY * rotateZ * scale * translate;

    vPos = (model * vec4(vertPosition, 1.0)).xyz;
    vNormal = mat3(model) * vertNormal;

    gl_Position =  perspective * lookAt * vec4(vPos, 1.0);
}