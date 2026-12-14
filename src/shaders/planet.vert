varying vec3 localPoint;
varying vec3 worldPoint;
varying vec3 worldNormal;
void main() {
  localPoint = normalize(position);
  worldPoint = (modelMatrix * vec4(position, 1.0)).xyz;
  worldNormal = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * vec4(worldPoint, 1.0);
}
