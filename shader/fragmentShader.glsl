precision mediump float;
varying vec3 vNormal;
varying vec3 vPos;
uniform vec3 lightPositions[3];
uniform float lightIntensity;
uniform vec3 objectColor;


uniform sampler2D sample;
varying vec2 uvVarying;


// void main(){
//     // Kleiner Umgebungsanteil, damit die Objekte nie komplett schwarz werden
//     vec3 normal = normalize(vNormal);
//     vec3 color = objectColor * 0.00000000000000000000000000001;


//     // Berechnung des diffusen Anteils für jede der drei Lampen
//     for(int i = 0; i < 3; i++){
//         // Richtung vom Fragment zur jeweiligen Lichtquelle
//         vec3 lightDir = normalize(lightPositions[i] - vPos);
//         // Diffuser Anteil nach dem Lambert-Kosinus-Gesetz
//         float diff = max(dot(normal, lightDir), 0.0);
//         color += diff * lightIntensity * objectColor;
//     }

//     color = clamp(color, 0.0, 1.0);
//     gl_FragColor = vec4(color, 1.0);
// }

void main(){
    vec4 baseCol = vec4(0,0,0,0);
    baseCol = texture2D(sample, uvVarying);

    // Kleiner Umgebungsanteil, damit die Objekte nie komplett schwarz werden
    vec3 normal = normalize(vNormal);
    vec3 color = objectColor * 0.00000000000000000000000000001;


    // Berechnung des diffusen Anteils für jede der drei Lampen
    for(int i = 0; i < 3; i++){
        // Richtung vom Fragment zur jeweiligen Lichtquelle
        vec3 lightDir = normalize(lightPositions[i] - vPos);
        // Diffuser Anteil nach dem Lambert-Kosinus-Gesetz
        float diff = max(dot(normal, lightDir), 0.0);
        color += diff * lightIntensity * objectColor;
    }

    color = clamp(color, 0.0, 1.0);
    vec4 colTest = baseCol*vec4(color, 1.0);
    gl_FragColor = colTest;
}