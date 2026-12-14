varying vec3 localPoint;
varying vec3 worldPoint;
varying vec3 worldNormal;
uniform float cloudTime;
uniform vec3 lowColor;
uniform vec3 midColor;
uniform vec3 highColor;
uniform float cloudCover;
uniform float craterDensity;

float hash(vec3 p) {
  p = fract(p * .3183099 + vec3(.13,.43,.73));
  p *= 17.;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}
float noise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(
    mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
}
float fbm(vec3 p) {
  return .57*noise(p) + .25*noise(2.07*p+8.) + .12*noise(4.17*p-4.) + .06*noise(8.27*p+13.);
}
float craters(vec3 p) {
  vec3 grid = floor(p);
  vec3 cell = fract(p);
  float nearCrater = 1.;
  // Crater centers stay inside their cells and their rims cannot reach across
  // the farther face on any axis. Only the eight nearest cells can contribute.
  vec3 adjacent = mix(vec3(-1.), vec3(1.), step(vec3(.5),cell));
  for(int x=0;x<2;x++) for(int y=0;y<2;y++) for(int z=0;z<2;z++) {
    vec3 n = adjacent * vec3(float(x),float(y),float(z));
    vec3 seed = grid+n;
    vec3 center = n+.18+.64*vec3(hash(seed),hash(seed+9.),hash(seed-17.));
    nearCrater = min(nearCrater, length(center-cell) / (.27 + .22*hash(seed+27.)));
  }
  return -.21*(1.-smoothstep(.25,.89,nearCrater))+.075*(1.-smoothstep(.06,.22,abs(nearCrater-.86)));
}
void main() {
  vec3 p = normalize(localPoint);
  vec3 warp = vec3(noise(p*4.+11.), noise(p*4.-3.), noise(p*4.+7.));
  float continent = fbm(p * 4. + warp*2.1);
  float ridges = 1.-abs(2.*fbm(p*21.+warp*4.)-1.);
  float ridged = pow(ridges, 4.) * smoothstep(.44,.67,continent);
  float fine = noise(p*112.);
  float crater = craters(p*craterDensity);
  float height = continent + .15*ridged + .045*fine + crater;
  vec3 albedo = mix(lowColor,midColor,smoothstep(.34,.63,height));
  albedo = mix(albedo,highColor,smoothstep(.56,.86,height)*.84);
  albedo *= .80+.36*fine+.25*ridged;
  vec3 n = normalize(worldNormal);
  vec3 light = normalize(vec3(-.61,.54,.72));
  vec3 dp1 = dFdx(worldPoint);
  vec3 dp2 = dFdy(worldPoint);
  vec3 r1 = cross(dp2,n);
  vec3 r2 = cross(n,dp1);
  float determinant = dot(dp1,r1);
  vec3 perturb = normalize(max(abs(determinant),.0000001)*n-sign(determinant)*(dFdx(height)*r1+dFdy(height)*r2)*.13);
  float daylight = max(dot(mix(n,perturb,.65),light),0.);
  float terminator = dot(n,light);
  float cloud = fbm(p*vec3(8.,13.,8.)+vec3(cloudTime,0.,0.)+warp*3.3);
  cloud = smoothstep(.48,.73,cloud) * cloudCover;
  albedo = mix(albedo, vec3(.47,.64,.75), cloud*.72);
  vec3 viewDir = normalize(cameraPosition-worldPoint);
  float limb = pow(1.-max(dot(n,viewDir),0.),3.5);
  float deposits = smoothstep(.77,.89,noise(p*41.))*smoothstep(.44,.66,continent);
  vec3 color = albedo*(.09+daylight*1.45) + vec3(.023,.09,.17)*limb*smoothstep(-.45,.42,terminator);
  color += vec3(.075,.23,.32)*deposits*(1.-smoothstep(-.21,.18,terminator))*cloudCover;
  gl_FragColor = vec4(color,1.);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
