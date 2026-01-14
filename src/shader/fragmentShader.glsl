uniform vec3 uColor;
uniform vec3 uLightDirection;
uniform float uShininess;

varying vec3 vNormal;
varying vec3 vPosition;
varying float vDisplacement;

void main() {
    vec3 normal = normalize(vNormal);
    vec3 lightDir = normalize(uLightDirection);
    float diffuse = max(dot(normal, lightDir), 0.0);
    vec3 viewDir = normalize(-vPosition); 
    vec3 reflectDir = reflect(-lightDir, normal);
    float spec = pow(max(dot(viewDir, reflectDir), 0.0), uShininess);

    
    vec3 color =
        uColor * (0.2 + diffuse) +   // diffuse + ambient
        vec3(1.0) * spec * 0.5;      // bialy błysk (specular)

    gl_FragColor = vec4(color, 1.0);
}
