/**
 * iQuanti Interactive Globe Block
 * WebGL Cobe Globe + GSAP ScrollTrigger Pinning + Location Transitions
 * Compatible with WP Block / ACF Block enqueue
 */
(function (window, document) {
    'use strict';

    // =========================================================================
    // 1. LOCATION DATA — iQuanti Global Footprint
    // =========================================================================
    var GLOBE_LOCATIONS = [
        { id: 'new-jersey', name: 'New Jersey',  country: 'United States', meta: 'Global Headquarters',                   lat: 40.5187, lon: -74.4121 },
        { id: 'london',     name: 'London',       country: 'United Kingdom',  meta: 'EMEA Regional Hub',                   lat: 51.5074, lon: -0.1278  },
        { id: 'bengaluru',  name: 'Bengaluru',    country: 'India',           meta: 'Technology & Delivery Centre',         lat: 12.9716, lon:  77.5946 },
        { id: 'singapore',  name: 'Singapore',    country: 'Singapore',       meta: 'APAC Regional Hub',                   lat:  1.3521, lon: 103.8198 },
        { id: 'toronto',    name: 'Toronto',      country: 'Canada',          meta: 'North America Enterprise Operations',  lat: 43.6532, lon: -79.3832 }
    ];

    // =========================================================================
    // 2. EMBEDDED COBE WEBGL ENGINE (from acerabde/PwZbwpB — shuding/cobe based)
    // =========================================================================
    //Source only — built/dist files will be added to GitHub Releases as soon as available.
//WIP — incomplete/experimental; 
//Based on shuding/cobe — https://github.com/shuding/cobe
var As = Object.defineProperty;var Cs = (o, t, e) => t in o ? As(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e }) : o[t] = e;var E = (o, t, e) => Cs(o, typeof t != "symbol" ? t + "" : t, e);(function () {const t = document.createElement("link").relList;if (t && t.supports && t.supports("modulepreload")) return;for (const r of document.querySelectorAll('link[rel="modulepreload"]')) i(r);new MutationObserver(r => {for (const s of r) if (s.type === "childList") for (const n of s.addedNodes) n.tagName === "LINK" && n.rel === "modulepreload" && i(n);}).observe(document, { childList: !0, subtree: !0 });function e(r) {const s = {};return r.integrity && (s.integrity = r.integrity), r.referrerPolicy && (s.referrerPolicy = r.referrerPolicy), r.crossOrigin === "use-credentials" ? s.credentials = "include" : r.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin", s;}function i(r) {if (r.ep) return;r.ep = !0;const s = e(r);fetch(r.href, s);}})();var Bi = ["x", "y", "z"],gt = function (o) {Object.assign(this, { uniforms: {}, geometry: { vertices: [{ x: 0, y: 0, z: 0 }] }, mode: 0, modifiers: {}, attributes: [], multiplier: 1, buffers: [] }), Object.assign(this, o), this.prepareProgram(), this.prepareUniforms(), this.prepareAttributes();};gt.prototype.compileShader = function (o, t) {var e = this.gl.createShader(o);return this.gl.shaderSource(e, t), this.gl.compileShader(e), e;}, gt.prototype.prepareProgram = function () {var o = this.gl,t = this.vertex,e = this.fragment,i = o.createProgram();o.attachShader(i, this.compileShader(35633, t)), o.attachShader(i, this.compileShader(35632, e)), o.linkProgram(i), o.useProgram(i), this.program = i;}, gt.prototype.prepareUniforms = function () {for (var o = Object.keys(this.uniforms), t = 0; t < o.length; t += 1) {var e = this.gl.getUniformLocation(this.program, o[t]);this.uniforms[o[t]].location = e;}}, gt.prototype.prepareAttributes = function () {this.geometry.vertices !== void 0 && this.attributes.push({ name: "aPosition", size: 3 }), this.geometry.normal !== void 0 && this.attributes.push({ name: "aNormal", size: 3 }), this.attributeKeys = [];for (var o = 0; o < this.attributes.length; o += 1) this.attributeKeys.push(this.attributes[o].name), this.prepareAttribute(this.attributes[o]);}, gt.prototype.prepareAttribute = function (o) {for (var t = this.geometry, e = this.multiplier, i = t.vertices, r = t.normal, s = new Float32Array(e * i.length * o.size), n = 0; n < e; n += 1) for (var a = o.data && o.data(n, e), l = n * i.length * o.size, h = 0; h < i.length; h += 1) for (var c = 0; c < o.size; c += 1) {var u = this.modifiers[o.name];s[l] = u !== void 0 ? u(a, h, c, this) : o.name === "aPosition" ? i[h][Bi[c]] : o.name === "aNormal" ? r[h][Bi[c]] : a[c], l += 1;}this.attributes[this.attributeKeys.indexOf(o.name)].data = s, this.prepareBuffer(this.attributes[this.attributeKeys.indexOf(o.name)]);}, gt.prototype.prepareBuffer = function (o) {var t = o.data,e = o.name,i = o.size,r = this.gl.createBuffer();this.gl.bindBuffer(34962, r), this.gl.bufferData(34962, t, 35044);var s = this.gl.getAttribLocation(this.program, e);this.gl.enableVertexAttribArray(s), this.gl.vertexAttribPointer(s, i, 5126, !1, 0, 0), this.buffers[this.attributeKeys.indexOf(o.name)] = { buffer: r, location: s, size: i };}, gt.prototype.render = function (o) {var t = this,e = this.uniforms,i = this.multiplier,r = this.gl;r.useProgram(this.program);for (var s = 0; s < this.buffers.length; s += 1) {var n = this.buffers[s],a = n.location,l = n.buffer,h = n.size;r.enableVertexAttribArray(a), r.bindBuffer(34962, l), r.vertexAttribPointer(a, h, 5126, !1, 0, 0);}Object.keys(o).forEach(function (c) {e[c].value = o[c].value;}), Object.keys(e).forEach(function (c) {var u = e[c];t.uniformMap[u.type](u.location, u.value);}), r.drawArrays(this.mode, 0, i * this.geometry.vertices.length), this.onRender && this.onRender(this);}, gt.prototype.destroy = function () {for (var o = 0; o < this.buffers.length; o += 1) this.gl.deleteBuffer(this.buffers[o].buffer);this.gl.deleteProgram(this.program), this.gl = null;};var Ft = function (o) {var t = this,e = o || {},i = e.canvas;i === void 0 && (i = document.querySelector("canvas"));var r = e.context;r === void 0 && (r = {});var s = e.contextType;s === void 0 && (s = "experimental-webgl");var n = e.settings;n === void 0 && (n = {});var a = i.getContext(s, Object.assign({ alpha: !1, antialias: !1 }, r));Object.assign(this, { gl: a, canvas: i, uniforms: {}, instances: new Map(), shouldRender: !0 }), Object.assign(this, { devicePixelRatio: 1, clearColor: [1, 1, 1, 1], position: { x: 0, y: 0, z: 2 }, clip: [.001, 100] }), Object.assign(this, n), this.uniformMap = { float: function (l, h) {return a.uniform1f(l, h);}, vec2: function (l, h) {return a.uniform2fv(l, h);}, vec3: function (l, h) {return a.uniform3fv(l, h);}, vec4: function (l, h) {return a.uniform4fv(l, h);}, mat2: function (l, h) {return a.uniformMatrix2fv(l, !1, h);}, mat3: function (l, h) {return a.uniformMatrix3fv(l, !1, h);}, mat4: function (l, h) {return a.uniformMatrix4fv(l, !1, h);} }, a.enable(a.DEPTH_TEST), a.depthFunc(a.LEQUAL), a.getContextAttributes().alpha === !1 && (a.clearColor.apply(a, this.clearColor), a.clearDepth(1)), this.onSetup && this.onSetup(a), window.addEventListener("resize", function () {return t.resize();}), this.resize(), this.render();};Ft.prototype.resize = function () {var o = this.gl,t = this.canvas,e = this.devicePixelRatio,i = this.position;t.width = t.clientWidth * e, t.height = t.clientHeight * e;var r = o.drawingBufferWidth,s = o.drawingBufferHeight,n = r / s;o.viewport(0, 0, r, s);var a = Math.tan(Math.PI / 180 * 22.5),l = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, i.x, i.y, (n < 1 ? 1 : n) * -i.z, 1];this.uniforms.uProjectionMatrix = { type: "mat4", value: [.5 / a, 0, 0, 0, 0, n / a * .5, 0, 0, 0, 0, -(this.clip[1] + this.clip[0]) / (this.clip[1] - this.clip[0]), -1, 0, 0, -2 * this.clip[1] * (this.clip[0] / (this.clip[1] - this.clip[0])), 0] }, this.uniforms.uViewMatrix = { type: "mat4", value: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1] }, this.uniforms.uModelMatrix = { type: "mat4", value: l };}, Ft.prototype.toggle = function (o) {o !== this.shouldRender && (this.shouldRender = o !== void 0 ? o : !this.shouldRender, this.shouldRender && this.render());}, Ft.prototype.render = function () {var o = this;this.gl.clear(16640), this.instances.forEach(function (t) {t.render(o.uniforms);}), this.onRender && this.onRender(this), this.shouldRender && requestAnimationFrame(function () {return o.render();});}, Ft.prototype.add = function (o, t) {t === void 0 && (t = { uniforms: {} }), t.uniforms === void 0 && (t.uniforms = {}), Object.assign(t.uniforms, JSON.parse(JSON.stringify(this.uniforms))), Object.assign(t, { gl: this.gl, uniformMap: this.uniformMap });var e = new gt(t);return this.instances.set(o, e), e;}, Ft.prototype.remove = function (o) {var t = this.instances.get(o);t !== void 0 && (t.destroy(), this.instances.delete(o));}, Ft.prototype.destroy = function () {var o = this;this.instances.forEach(function (t, e) {t.destroy(), o.instances.delete(e);}), this.toggle(!1);};var mr = "phi",gr = "theta",It = "mapSamples",vr = "mapBrightness",yr = "baseColor",xr = "markerColor",wr = "glowColor",Dt = "markers",Sr = "diffuse",Ui = "devicePixelRatio",br = "dark",Tr = "offset",Mr = "scale",Er = "opacity",Pr = "mapBaseBrightness",Yi = { [mr]: "z", [gr]: "A", [It]: "k", [vr]: "D", [yr]: "S", [xr]: "T", [wr]: "y", [Sr]: "E", [br]: "F", [Tr]: "x", [Mr]: "B", [Er]: "U", [Pr]: "G" },{ PI: fe, sin: ti, cos: ei, sqrt: Xi, atan2: ks, floor: Gt, max: Rs, pow: Ds, log2: zs } = Math,Wi = 2.23606797749979,Vi = 1.618033988749895,Ls = .7202100452062783,Ye = 6.283185307179586,Hi = 3.8832220774509327,Xe = .618033988749895,Fs = (o, t) => {let e = [o[0], o[2], o[1]],i = 1 / t,r = Rs(2, Gt(zs(Wi * t * fe * (1 - e[2] * e[2])) * Ls)),s = Ds(Vi, r) / Wi,n = [Gt(s + .5), Gt(s * Vi + .5)],a = [(n[0] + 1) * Xe % 1 * Ye - Hi, (n[1] + 1) * Xe % 1 * Ye - Hi],l = [-2 * n[0], -2 * n[1]],h = [ks(e[1], e[0]), e[2] - 1],c = a[0] * l[1] - l[0] * a[1],u = [Gt((l[1] * h[0] - a[1] * (h[1] * t + 1)) / c), Gt((-l[0] * h[0] + a[0] * (h[1] * t + 1)) / c)],d = fe,p = [0, 0, 0];for (let _ = 0; _ < 4; _++) {let f = n[0] * (u[0] + _ % 2) + n[1] * (u[1] + Gt(_ * .5));if (f > t) continue;let m = f * Xe % 1 * Ye,v = 1 - 2 * f * i,g = Xi(1 - v * v),y = [ei(m) * g, ti(m) * g, v],w = Xi((e[0] - y[0]) ** 2 + (e[1] - y[1]) ** 2 + (e[2] - y[2]) ** 2);w < d && (d = w, p = y);}return [p[0], p[2], p[1]];},We = (o, t) => [].concat(...o.map(e => {let [i, r] = e.location;i = i * fe / 180, r = r * fe / 180 - fe;let s = ei(i),n = [-s * ei(r), ti(i), s * ti(r)];return [...Fs(n, t), e.size, ...(e.color ? [...e.color, 1] : [0, 0, 0, 0])];}), [0, 0, 0, 0, 0, 0, 0, 0]),Is = (o, t) => {let e = (s, n, a) => ({ type: s, value: typeof t[n] > "u" ? a : t[n] }),i = o.getContext("webgl2") ? "webgl2" : o.getContext("webgl") ? "webgl" : "experimental-webgl",r = new Ft({ canvas: o, contextType: i, context: { alpha: !0, stencil: !1, antialias: !0, depth: !1, preserveDrawingBuffer: !1, ...t.context }, settings: { [Ui]: t[Ui] || 1, onSetup: s => {let n = s.RGB,a = s.UNSIGNED_BYTE,l = s.TEXTURE_2D,h = s.createTexture();s.bindTexture(l, h), s.texImage2D(l, 0, n, 1, 1, 0, n, a, new Uint8Array([0, 0, 0, 0]));let c = new Image();c.onload = () => {s.bindTexture(l, h), s.texImage2D(l, 0, n, n, a, c), s.generateMipmap(l);let u = s.getParameter(s.CURRENT_PROGRAM),d = s.getUniformLocation(u, "H");s.texParameteri(l, s.TEXTURE_MIN_FILTER, s.NEAREST), s.texParameteri(l, s.TEXTURE_MAG_FILTER, s.NEAREST), s.uniform1i(d, 0);}, c.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAAAXNSR0IArs4c6QAABA5JREFUeNrV179uHEUAx/Hf3JpbF+E2VASBsmVKTBcpKJs3SMEDcDwBiVJAAewYEBUivIHT0uUBIt0YCovKD0CRjUC4QfHYh8hYXu+P25vZ2Zm9c66gMd/GJ/tz82d3bk8GN4SrByYF2366FNTACIAkivVAAazQdnf3MvAlbNUQfOPAdQDvSAimMWhwy4I2g4SU+Kp04ISLpPBAKLxPyic3O/CCi+Y7rUJbiodcpDOFY7CgxCEXmdYD2EYK2s5lApOx5pEDDYCUwM1XdJUwBV11QQMg59kePSCaPAASQMEL2hwo6TJFgxpg+TgC2ymXPbuvc40awr3D1QCFfbH9kcoqAOkZozpQo0aqAGQRKCog/+tjkgbNFEtg2FffBvBGlSxHoAaAa1u6X4PBAwDiR8FFsrQgeUhfJTSALaB9jy5NCybJPn1SVFiWk7ywN+KzhH1aKAuydhGkbEF4lWohLXDXavlyFgHY7LBnLRdlAP6BS5Cc8RfVDXbkwN/oIvmY+6obbNeBP0JwTuMGu9gTzy1Q4RS/cWpfzszeYwd+CAFrtBW/Hur0gLbJGlD+/OjVwe/drfBxkbbg63dndEDfiEBlAd7ac0BPe1D6Jd8dfbLH+RI0OzseFB5s01/M+gMdAeluLOCAuaUA9Lezo/vSgXoCX9rtEiXnp7Q1W/CNyWcd8DXoS6jH/YZ5vAJEWY2dXFQe2TUgaFaNejCzJ98g6HnlVrsE58sDcYqg+9XY75fPqdoh/kRQWiXKg8MWlJQxUFMPjqnyujhFBE7UxIMjyszk0QwQlFsezImsyvUYYYVED2pk6m0Tg8T04Fwjk2kdAwSACqlM6gRRt3vQYAFGX0Ah7Ebx1H+MDRI5ui0QldH4j7FGcm90XdxD2Jg1AOEAVAKhEFXSn4cKUELurIAKwJ3MArypPscQaLhJFICJ0ohjDySAdH8AhDtCiTuMycH8CXzhH9jUACAO5uMhoAwA5i+T6WAKmmAqnLy80wxHqIPFYpqCwxGaYLt4Dyievg5kEoVEUAhs6pqKgFtDQYOuaXypaWKQfIuwwoGSZgfLsu/XAtI8cGN+h7Cc1A5oLOMhwlIPXuhu48AIvsSBkvtV9wsJRKCyYLfq5lTrQMFd1a262oqBck9K1V0YjQg0iEYYgpS1A9GlXQV5cykwm4A7BzVsxQqo7E+zCegO7Ma7yKgsuOcfKbMBwLC8wvVNYDsANYalEpOAa6zpWjTeMKGwEwC1CiQewJc5EKfgy7GmRAZA4vUVGwE2dPM/g0xuAInE/yG5aZ8ISxWGfYigUVbdyBElTHh2uCwGdfCkOLGgQVBh3Ewp+/QK4CDlR5Ws/Zf7yhCf8pH7vinWAvoVCQ6zz0NX5V/6GkAVV+2/5qsJ/gU8bsxpM8IeAQAAAABJRU5ErkJggg==";} } });return r.add("", { vertex: "attribute vec3 aPosition;uniform mat4 uProjectionMatrix;uniform mat4 uModelMatrix;uniform mat4 uViewMatrix;void main(){gl_Position=uProjectionMatrix*uModelMatrix*uViewMatrix*vec4(aPosition,1.);}", fragment: "precision highp float;uniform vec2 w,x;uniform vec3 S,T,y;uniform vec4 u[64*2];uniform float z,A,k,B,C,D,E,F,U,G;uniform sampler2D H;float I=1./k;mat3 J(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0.,c,e,f,d*-e,d*c);}vec3 K(vec3 c,out float v){c=c.xzy;float p=max(2.,floor(log2(2.236068*k*3.141593*(1.-c.z*c.z))*.72021));vec2 g=floor(pow(1.618034,p)/2.236068*vec2(1,1.618034)+.5),d=fract((g+1.)*.618034)*6.283185-3.883222,e=-2.*g,f=vec2(atan(c.y,c.x),c.z-1.),q=floor(vec2(e.y*f.x-d.y*(f.y*k+1.),-e.x*f.x+d.x*(f.y*k+1.))/(d.x*e.y-e.x*d.y));float n=3.141593;vec3 r;for(float h=0.;h<4.;h+=1.){vec2 s=vec2(mod(h,2.),floor(h*.5));float j=dot(g,q+s);if(j>k)continue;float a=j,b=0.;if(a>=524288.)a-=524288.,b+=.803894;if(a>=262144.)a-=262144.,b+=.901947;if(a>=131072.)a-=131072.,b+=.950973;if(a>=65536.)a-=65536.,b+=.475487;if(a>=32768.)a-=32768.,b+=.737743;if(a>=16384.)a-=16384.,b+=.868872;if(a>=8192.)a-=8192.,b+=.934436;if(a>=4096.)a-=4096.,b+=.467218;if(a>=2048.)a-=2048.,b+=.733609;if(a>=1024.)a-=1024.,b+=.866804;if(a>=512.)a-=512.,b+=.433402;if(a>=256.)a-=256.,b+=.216701;if(a>=128.)a-=128.,b+=.108351;if(a>=64.)a-=64.,b+=.554175;if(a>=32.)a-=32.,b+=.777088;if(a>=16.)a-=16.,b+=.888544;if(a>=8.)a-=8.,b+=.944272;if(a>=4.)a-=4.,b+=.472136;if(a>=2.)a-=2.,b+=.236068;if(a>=1.)a-=1.,b+=.618034;float l=fract(b)*6.283185,i=1.-2.*j*I,m=sqrt(1.-i*i);vec3 o=vec3(cos(l)*m,sin(l)*m,i);float t=length(c-o);if(t<n)n=t,r=o;}v=n;return r.xzy;}void main(){vec2 f=1./w,a=(gl_FragCoord.xy*f*2.-1.)/B-x*vec2(1,-1)*f;a.x*=w.x*f.y;float c=dot(a,a);vec4 t=vec4(0);float j=0.;int V=int(C);if(c<=.64){float b;vec4 e=vec4(0);vec3 v=vec3(0,0,1),l=normalize(vec3(a,sqrt(.64-c)));mat3 L=J(A,z);float g=dot(l,v);vec3 m=l*L,h=K(m,b);float n=asin(h.y),i=acos(-h.x/cos(n));i=h.z<0.?-i:i;float M=max(texture2D(H,vec2(i*.5/3.141593,-(n/3.141593+.5))).x,G),N=smoothstep(8e-3,0.,b),o=pow(g,E)*D,p=M*N*o,W=mix((1.-p)*pow(g,.4),p,F)+.1;e+=vec4(S*W,1.);float X=0.;for(int d=0;d<128;d+=2){if(d>=V)break;vec4 q=u[d],O=u[d+1];vec3 P=q.xyz;float r=q.w;vec3 Y=P-m;b=length(Y);if(b<r){float Q=r*.5,s=smoothstep(Q,0.,b);X+=s,e.xyz=O.w>.5?mix(e.xyz,O.xyz,s*o):mix(e.xyz,T,s*o);}}e.xyz+=pow(1.-g,4.)*y,t+=e*(1.+U)*.5,j=pow(dot(normalize(vec3(-a,sqrt(1.-c))),vec3(0,0,1)),4.)*smoothstep(0.,1.,.2/(c-.64));}else{float R=sqrt(.2/(c-.64));j=smoothstep(.5,1.,R/(R+1.));}gl_FragColor=t+vec4(j*y,j);}", uniforms: { w: { type: "vec2", value: [t.width, t.height] }, z: e("float", mr), A: e("float", gr), k: e("float", It), D: e("float", vr), G: e("float", Pr), S: e("vec3", yr), T: e("vec3", xr), E: e("float", Sr), y: e("vec3", wr), F: e("float", br), u: { type: "vec4", value: We(t[Dt], t[It]) }, C: { type: "float", value: t[Dt].length * 2 }, x: e("vec2", Tr, [0, 0]), B: e("float", Mr, 1), U: e("float", Er, 1) }, mode: 4, geometry: { vertices: [{ x: -100, y: 100, z: 0 }, { x: -100, y: -100, z: 0 }, { x: 100, y: 100, z: 0 }, { x: 100, y: -100, z: 0 }, { x: -100, y: -100, z: 0 }, { x: 100, y: 100, z: 0 }] }, onRender: ({ uniforms: s }) => {let n = {};if (t.onRender) {n = t.onRender(n) || n;for (let a in Yi) n[a] !== void 0 && (s[Yi[a]].value = n[a]);if (n[Dt] !== void 0) {let a = n[It] !== void 0 ? n[It] : s.k.value;s.u.value = We(n[Dt], a), s.C.value = n[Dt].length;}n.width && n.height && (s.w.value = [n.width, n.height]), n[It] !== void 0 && (s.u.value = We(n[Dt] || t[Dt], n[It]));}} }), r;};class Ns {constructor() {this.cachedCountryPaths = null, this.maskTexture = null;}async ensureCountryPaths(t, e) {if (this.cachedCountryPaths && this.cachedCountryPaths._sizeW === t && this.cachedCountryPaths._sizeH === e) return this.cachedCountryPaths;const i = "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson";try {const n = (await (await fetch(i)).json()).features.map(a => {const l = a.properties.ISO_A3 || a.properties.ADMIN || "",h = new Path2D(),c = u => {u.forEach((d, p) => {const [_, f] = d,m = (_ + 180) / 360,v = (90 - f) / 180,g = Math.round(m * t),y = Math.round(v * e);p === 0 ? h.moveTo(g, y) : h.lineTo(g, y);}), h.closePath();};return a.geometry.type === "MultiPolygon" ? a.geometry.coordinates.forEach(u => u.forEach(c)) : a.geometry.type === "Polygon" && a.geometry.coordinates.forEach(c), { id: l, path: h, feature: a };});return n._sizeW = t, n._sizeH = e, this.cachedCountryPaths = n, n;} catch (r) {return console.error("Failed to load country data:", r), [];}}latLonToEquirectXY(t, e, i, r) {const s = (e + 180) / 360,n = (90 - t) / 180;return [s * i, n * r];}findCountryAtLatLon(t, e) {if (!this.cachedCountryPaths) return null;const [i, r] = this.latLonToEquirectXY(t, e, this.cachedCountryPaths._sizeW, this.cachedCountryPaths._sizeH),n = document.createElement("canvas").getContext("2d");for (const a of this.cachedCountryPaths) if (n.isPointInPath(a.path, i, r)) return a.feature.properties.ISO_A3 || a.feature.properties.ADMIN;return null;}initOrUpdateMaskTexture(t, e) {this.maskTexture || (this.maskTexture = t.createTexture()), t.bindTexture(t.TEXTURE_2D, this.maskTexture), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST), t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST), t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, e);}async createSelectedCountriesMask(t, e, ...i) {const r = document.createElement("canvas");r.width = t, r.height = e;const s = r.getContext("2d"),n = await this.ensureCountryPaths(t, e);s.clearRect(0, 0, t, e), s.fillStyle = "rgba(70,70,70,1)";for (const a of n) s.fill(a.path);if (i && i.length) {s.save(), s.fillStyle = "rgba(255,255,255,1)", s.strokeStyle = "rgba(255,255,255,1)";const a = i.map(l => l.toLowerCase());for (const l of n) {const h = (l.feature.properties.ADMIN || "").toLowerCase(),c = (l.feature.properties.ISO_A3 || "").toLowerCase();(a.includes(h) || a.includes(c)) && (s.fill(l.path), s.stroke(l.path));}s.restore();}return r;}async updateMaskForOptions(t, e, i, ...r) {if (!r || r.length === 0) {const l = document.createElement("canvas");l.width = 2, l.height = 2, this.initOrUpdateMaskTexture(t, l);return;}const s = Math.max(256, Math.floor(e / 2)),n = Math.max(128, Math.floor(i / 2)),a = await this.createSelectedCountriesMask(s, n, ...r);this.initOrUpdateMaskTexture(t, a);}}const Bs = { sqrt5: 2.23606797749979, kPhi: 1.618033988749895, byLogPhiPlusOne: .7202100452062783, kTau: 6.283185307179586, twoPiOnPhi: 3.8832220774509327, phiMinusOne: .618033988749895 };function ii(o, t, e) {const [i, r, s] = o,n = Math.cos(t),a = Math.sin(t),l = n * i + a * s,h = -a * i + n * s,c = Math.cos(e),u = Math.sin(e),d = c * r - u * h,p = u * r + c * h;return [l, d, p];}function Us(o, t, e, i = .3) {const [r, s, n] = o;return { x: (.5 + .5 * r) * t, y: (.5 - .5 * s) * e, visible: n > i };}function Ys(o, t, e) {const i = -e - .3;return i + o * (e - i) / t;}function Xs(o, t) {return [Math.PI - (t * Math.PI / 180 - Math.PI / 2), o * Math.PI / 180];}const { sqrt5: qi, kPhi: Gi, byLogPhiPlusOne: Ws, kTau: Ve, twoPiOnPhi: ji, phiMinusOne: He } = Bs,{ PI: de, sin: ri, cos: si, sqrt: Qi, atan2: Vs, floor: jt, max: Hs, pow: qs, log2: Gs } = Math;function js(o, t) {const e = [o[0], o[2], o[1]],i = 1 / t,r = Hs(2, jt(Gs(qi * t * de * (1 - e[2] * e[2])) * Ws)),s = qs(Gi, r) / qi,n = [jt(s + .5), jt(s * Gi + .5)],a = [(n[0] + 1) * He % 1 * Ve - ji, (n[1] + 1) * He % 1 * Ve - ji],l = [-2 * n[0], -2 * n[1]],h = [Vs(e[1], e[0]), e[2] - 1],c = a[0] * l[1] - l[0] * a[1],u = [jt((l[1] * h[0] - a[1] * (h[1] * t + 1)) / c), jt((-l[0] * h[0] + a[0] * (h[1] * t + 1)) / c)];let d = de,p = [0, 0, 0];for (let _ = 0; _ < 4; _++) {const f = n[0] * (u[0] + _ % 2) + n[1] * (u[1] + jt(_ * .5));if (f > t) continue;const m = f * He % 1 * Ve,v = 1 - 2 * f * i,g = Qi(1 - v * v),y = [si(m) * g, ri(m) * g, v],w = Qi((e[0] - y[0]) ** 2 + (e[1] - y[1]) ** 2 + (e[2] - y[2]) ** 2);w < d && (d = w, p = y);}return [p[0], p[2], p[1]];}function Qs(o, t) {return [].concat(...o.map(e => {let [i, r] = e.location;i = i * de / 180, r = r * de / 180 - de;const s = si(i),n = [-s * si(r), ri(i), s * ri(r)];return [...js(n, t)];}), [0, 0, 0]);}

    // createGlobe exposed as Is() — alias it for readability
    var createGlobe = Is;

    // =========================================================================
    // 3. CANVAS OVERLAY — Pulsing Beacon + Leader Line + Location Tooltip
    // =========================================================================
    function OverlayRenderer(canvas) {
        this.canvas  = canvas;
        this.ctx     = canvas.getContext('2d');
        this.activeIndex = 3; // Default: Singapore
        this._lastNow = 0;
    }

    OverlayRenderer.prototype.setActiveIndex = function (idx) {
        this.activeIndex = idx;
    };

    OverlayRenderer.prototype._roundRect = function (x, y, w, h, r) {
        var ctx = this.ctx;
        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
    };

    OverlayRenderer.prototype.draw = function (phi, theta, scale, offset) {
        var ctx    = this.ctx;
        var cw     = this.canvas.width;
        var ch     = this.canvas.height;
        var cx     = cw * 0.5;
        var cy     = ch * 0.5;
        var now    = Date.now() / 1000;
        var pulse  = (Math.sin(now * 3.5) + 1) * 0.5;

        ctx.clearRect(0, 0, cw, ch);

        // Helper: convert lat/lon to globe surface Cartesian point
        function getSpherePoint(lat, lon) {
            var PI  = Math.PI;
            var iRad = lat * PI / 180;
            var rRad = lon * PI / 180 - PI;
            var sinI = Math.sin(iRad);
            return [-sinI * Math.sin(rRad), Math.cos(iRad), sinI * Math.cos(rRad)];
        }

        // Project a surface point to 2D screen coordinates using cobe's ii() & Us()
        function projectPoint(spherePt) {
            var rotated = ii(spherePt, phi, theta);
            var screen  = Us(rotated, cw, ch, 0.07);
            if (!screen.visible) return null;
            return {
                x: (screen.x - cx) * scale + cx + (offset[0] || 0),
                y: (screen.y - cy) * scale + cy + (offset[1] || 0)
            };
        }

        // Draw subtle dots for non-active locations on the visible hemisphere
        for (var i = 0; i < GLOBE_LOCATIONS.length; i++) {
            if (i === this.activeIndex) continue;
            var loc  = GLOBE_LOCATIONS[i];
            var proj = projectPoint(getSpherePoint(loc.lat, loc.lon));
            if (!proj) continue;
            ctx.beginPath();
            ctx.arc(proj.x, proj.y, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(100, 180, 255, 0.4)';
            ctx.fill();
        }

        // Active location
        var active     = GLOBE_LOCATIONS[this.activeIndex];
        if (!active) return;
        var activePt   = getSpherePoint(active.lat, active.lon);
        var activeProj = projectPoint(activePt);
        if (!activeProj) return;

        var ox = activeProj.x;
        var oy = activeProj.y;

        // 1. Glowing aura
        ctx.beginPath();
        ctx.arc(ox, oy, 12 + pulse * 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(236, 96, 0, ' + (0.25 + pulse * 0.25) + ')';
        ctx.fill();

        // 2. Solid orange beacon core
        ctx.beginPath();
        ctx.arc(ox, oy, 6.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FF8500';
        ctx.shadowColor = '#FF8500';
        ctx.shadowBlur  = 14;
        ctx.fill();
        ctx.shadowBlur = 0;

        // 3. White hot centre
        ctx.beginPath();
        ctx.arc(ox, oy, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // 4. Leader line
        var lx = ox + 40;
        var ly = oy - 36;
        ctx.beginPath();
        ctx.moveTo(ox, oy);
        ctx.lineTo(ox + 16, oy - 18);
        ctx.lineTo(lx, ly);
        ctx.strokeStyle = 'rgba(255,255,255,0.80)';
        ctx.lineWidth   = 1.5;
        ctx.stroke();

        // Connector dot
        ctx.beginPath();
        ctx.arc(lx, ly, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        // 5. Dark glass tooltip
        var text     = active.name;
        var fontSize = Math.max(13, Math.round(cw * 0.015));
        ctx.font = '600 ' + fontSize + 'px "Segoe UI", Inter, -apple-system, sans-serif';
        var tw   = ctx.measureText(text).width;
        var padX = 14, padY = 8;
        var bw   = tw + padX * 2;
        var bh   = fontSize + padY * 2;
        var bx   = lx + 6;
        var by   = ly - bh / 2;

        this._roundRect(bx, by, bw, bh, 8);
        ctx.fillStyle   = 'rgba(6,16,36,0.88)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.32)';
        ctx.lineWidth   = 1;
        ctx.stroke();

        ctx.fillStyle   = '#FFFFFF';
        ctx.textBaseline = 'middle';
        ctx.textAlign   = 'left';
        ctx.fillText(text, bx + padX, by + bh / 2);
    };

    // =========================================================================
    // 4. MAIN GLOBE BLOCK CONTROLLER
    // =========================================================================
    function GlobeBlock() {
        this.section        = document.querySelector('.iq-interactive-globe-section');
        if (!this.section) return;

        this.canvas         = document.getElementById('iqGlobeCanvas');
        this.overlay        = document.getElementById('iqGlobeOverlay');
        this.canvasWrap     = document.getElementById('globeCanvasWrap');
        this.stage          = this.section.querySelector('.globe-stage');
        this.initialHeader  = this.section.querySelector('.globe-initial-header');
        this.cityTitle      = document.getElementById('globeActiveCity');
        this.metaText       = document.getElementById('globeActiveMeta');
        this.navItems       = this.section.querySelectorAll('.globe-nav-item');

        if (!this.canvas || !this.overlay || !this.canvasWrap) return;

        this.DPR            = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
        this.phi            = 0;
        this.theta          = 0.3;
        this.targetPhi      = 0;
        this.targetTheta    = 0.3;
        this.scale          = 1;
        this.targetScale    = 1;
        this.offset         = [0, 0];
        this.targetOffset   = [0, 0];
        this.activeIdx      = 3;   // Singapore default
        this.isSplit        = false;
        this.isDragging     = false;
        this.lastX          = 0;
        this.lastY          = 0;
        this.globe          = null;

        this._init();
    }

    GlobeBlock.prototype._init = function () {
        this.renderer = new OverlayRenderer(this.overlay);
        this._resize();
        this._createGlobe();
        this._bindDrag();
        this._bindNav();
        this._bindScroll();
        this._focusLocation(3, false);   // Start on Singapore

        var self = this;
        window.addEventListener('resize', function () { self._resize(); });
    };

    GlobeBlock.prototype._resize = function () {
        var rect = this.canvasWrap.getBoundingClientRect();
        var w    = Math.max(2, Math.floor(rect.width  * this.DPR));
        var h    = Math.max(2, Math.floor(rect.height * this.DPR));
        this.canvas.width  = w;
        this.canvas.height = h;
        this.overlay.width = w;
        this.overlay.height= h;
    };

    GlobeBlock.prototype._createGlobe = function () {
        var self = this;
        var markers = GLOBE_LOCATIONS.map(function (loc) {
            return { location: [loc.lat, loc.lon], size: 0.035, color: [1.0, 0.45, 0.0] };
        });

        this.globe = createGlobe(this.canvas, {
            devicePixelRatio: this.DPR,
            width:            this.canvas.width,
            height:           this.canvas.height,
            phi:              this.phi,
            theta:            this.theta,
            dark:             1,
            diffuse:          1.3,
            scale:            1,
            mapSamples:       18000,
            mapBrightness:    5.5,
            baseColor:        [0.25, 0.55, 1.0],
            glowColor:        [0.0,  0.44, 0.95],
            markerColor:      [1.0,  0.45, 0.0],
            markers:          markers,
            onRender: function (state) {
                // Smooth easing toward targets
                if (!self.isDragging) {
                    self.phi   += (self.targetPhi   - self.phi)   * 0.06;
                    self.theta += (self.targetTheta - self.theta) * 0.06;
                }
                self.scale      += (self.targetScale      - self.scale)      * 0.08;
                self.offset[0]  += (self.targetOffset[0]  - self.offset[0])  * 0.08;
                self.offset[1]  += (self.targetOffset[1]  - self.offset[1])  * 0.08;

                state.phi    = self.phi;
                state.theta  = self.theta;
                state.scale  = self.scale;
                state.offset = self.offset;
                state.width  = self.canvas.width;
                state.height = self.canvas.height;

                // Draw the 2D overlay (beacon, leader line, tooltip)
                self.renderer.draw(self.phi, self.theta, self.scale, self.offset);

                return state;
            }
        });
    };

    GlobeBlock.prototype._focusLocation = function (idx, smooth) {
        if (idx < 0 || idx >= GLOBE_LOCATIONS.length) return;
        this.activeIdx = idx;
        this.renderer.setActiveIndex(idx);

        var loc    = GLOBE_LOCATIONS[idx];
        var angles = Xs(loc.lat, loc.lon); // [phi, theta]
        this.targetPhi   =  angles[0];
        this.targetTheta = -angles[1];

        if (!smooth) {
            this.phi   = angles[0];
            this.theta = -angles[1];
        }

        // Update DOM labels
        var self = this;
        this.navItems.forEach(function (btn, i) {
            btn.classList.toggle('active', i === idx);
        });

        if (this.cityTitle && this.cityTitle.textContent !== loc.name) {
            this.cityTitle.classList.add('animating');
            setTimeout(function () {
                self.cityTitle.textContent = loc.name;
                if (self.metaText) self.metaText.textContent = loc.meta;
                self.cityTitle.classList.remove('animating');
            }, 180);
        }
    };

    GlobeBlock.prototype._bindDrag = function () {
        var self = this;
        this.canvas.addEventListener('mousedown', function (e) {
            self.isDragging = true;
            self.lastX = e.clientX;
            self.lastY = e.clientY;
            self.canvas.style.cursor = 'grabbing';
        });
        window.addEventListener('mousemove', function (e) {
            if (!self.isDragging) return;
            var dx = e.clientX - self.lastX;
            var dy = e.clientY - self.lastY;
            self.lastX = e.clientX;
            self.lastY = e.clientY;
            self.phi   += dx * 0.005;
            self.theta  = Math.max(-0.8, Math.min(0.8, self.theta - dy * 0.005));
            self.targetPhi   = self.phi;
            self.targetTheta = self.theta;
        });
        window.addEventListener('mouseup', function () {
            self.isDragging = false;
            self.canvas.style.cursor = 'grab';
        });
        // Touch support
        this.canvas.addEventListener('touchstart', function (e) {
            self.isDragging = true;
            self.lastX = e.touches[0].clientX;
            self.lastY = e.touches[0].clientY;
        }, { passive: true });
        window.addEventListener('touchmove', function (e) {
            if (!self.isDragging) return;
            var dx = e.touches[0].clientX - self.lastX;
            var dy = e.touches[0].clientY - self.lastY;
            self.lastX = e.touches[0].clientX;
            self.lastY = e.touches[0].clientY;
            self.phi   += dx * 0.005;
            self.theta  = Math.max(-0.8, Math.min(0.8, self.theta - dy * 0.005));
            self.targetPhi   = self.phi;
            self.targetTheta = self.theta;
        }, { passive: true });
        window.addEventListener('touchend', function () {
            self.isDragging = false;
        });
    };

    GlobeBlock.prototype._bindNav = function () {
        var self = this;
        this.navItems.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var idx = parseInt(btn.dataset.index, 10);
                self._focusLocation(idx, true);
            });
        });
    };

    // =========================================================================
    // 5. SCROLL TRIGGER LOGIC (GSAP if available, plain scroll fallback)
    // =========================================================================
    GlobeBlock.prototype._bindScroll = function () {
        var self = this;

        function initScrollTrigger() {
            if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
                self._fallbackScroll();
                return;
            }
            gsap.registerPlugin(ScrollTrigger);

            var stickyEl = self.section.querySelector('.globe-sticky-container');

            ScrollTrigger.create({
                trigger:   self.section,
                start:     'top top',
                end:       '+=2400',
                pin:       stickyEl,
                pinSpacing: true,
                scrub:     0.6,
                onUpdate: function (st) {
                    self._handleProgress(st.progress);
                }
            });
        }

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initScrollTrigger);
        } else {
            initScrollTrigger();
        }
    };

    GlobeBlock.prototype._handleProgress = function (progress) {
        var PHASE_SPLIT = 0.14;   // 0-14% = centred title, 14-100% = split view + locations

        if (progress < PHASE_SPLIT) {
            // Show initial header, fade as we approach transition
            if (this.isSplit) {
                this.isSplit = false;
                this.stage.classList.remove('split-view');
                this.section.classList.remove('is-split-view');
                this.initialHeader.classList.remove('is-hidden');
            }
            var headerOpacity = 1 - (progress / PHASE_SPLIT);
            this.initialHeader.style.opacity   = Math.max(0, headerOpacity).toFixed(3);
            this.initialHeader.style.transform = 'translateY(' + (-progress * 150) + 'px)';
        } else {
            // Split view — locations progress
            if (!this.isSplit) {
                this.isSplit = true;
                this.stage.classList.add('split-view');
                this.section.classList.add('is-split-view');
                this.initialHeader.classList.add('is-hidden');
                this.initialHeader.style.opacity = '0';
            }
            var norm        = Math.max(0, Math.min(0.9999, (progress - PHASE_SPLIT) / (1 - PHASE_SPLIT)));
            var targetIdx   = Math.floor(norm * GLOBE_LOCATIONS.length);
            if (targetIdx !== this.activeIdx && !this.isDragging) {
                this._focusLocation(targetIdx, true);
            }
        }
    };

    GlobeBlock.prototype._fallbackScroll = function () {
        var self = this;
        window.addEventListener('scroll', function () {
            var rect   = self.section.getBoundingClientRect();
            var total  = self.section.offsetHeight;
            var winH   = window.innerHeight;
            if (rect.top <= 0 && rect.bottom >= winH) {
                var scrolled = -rect.top;
                var maxScroll = Math.max(1, total - winH);
                self._handleProgress(scrolled / maxScroll);
            }
        }, { passive: true });
    };

    // =========================================================================
    // 6. BOOT
    // =========================================================================
    function boot() {
        new GlobeBlock();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }

}(window, document));
