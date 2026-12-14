varying vec3 localPoint;
varying vec3 worldPoint;
varying vec3 worldNormal;
uniform float strength;
uniform float inner;
void main() {
  vec3 viewDir = normalize(cameraPosition - worldPoint);
  vec3 normalWorld = normalize(worldNormal);
  float facing = abs(dot(viewDir, normalWorld));
  float glow = pow(1.-facing, mix(4.5, 6., inner));
  float lit = smoothstep(-.51,.61,dot(normalWorld,normalize(vec3(-.61,.54,.72))));
  vec3 color = mix(vec3(.035,.10,.33),vec3(.12,.57,1.),lit);
  gl_FragColor = vec4(color, glow * strength * (.34+.66*lit));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
