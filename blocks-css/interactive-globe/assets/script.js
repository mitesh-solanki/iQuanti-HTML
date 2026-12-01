//Source only — built/dist files will be added to GitHub Releases as soon as available.
//WIP — incomplete/experimental;
//Based on shuding/cobe — https://github.com/shuding/cobe
var As = Object.defineProperty;
var Cs = (o, t, e) =>
  t in o
    ? As(o, t, { enumerable: !0, configurable: !0, writable: !0, value: e })
    : (o[t] = e);
var E = (o, t, e) => Cs(o, typeof t != "symbol" ? t + "" : t, e);
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const r of document.querySelectorAll('link[rel="modulepreload"]')) i(r);
  new MutationObserver((r) => {
    for (const s of r)
      if (s.type === "childList")
        for (const n of s.addedNodes)
          n.tagName === "LINK" && n.rel === "modulepreload" && i(n);
  }).observe(document, { childList: !0, subtree: !0 });
  function e(r) {
    const s = {};
    return (
      r.integrity && (s.integrity = r.integrity),
      r.referrerPolicy && (s.referrerPolicy = r.referrerPolicy),
      r.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : r.crossOrigin === "anonymous"
        ? (s.credentials = "omit")
        : (s.credentials = "same-origin"),
      s
    );
  }
  function i(r) {
    if (r.ep) return;
    r.ep = !0;
    const s = e(r);
    fetch(r.href, s);
  }
})();
var Bi = ["x", "y", "z"],
  gt = function (o) {
    Object.assign(this, {
      uniforms: {},
      geometry: { vertices: [{ x: 0, y: 0, z: 0 }] },
      mode: 0,
      modifiers: {},
      attributes: [],
      multiplier: 1,
      buffers: []
    }),
      Object.assign(this, o),
      this.prepareProgram(),
      this.prepareUniforms(),
      this.prepareAttributes();
  };
(gt.prototype.compileShader = function (o, t) {
  var e = this.gl.createShader(o);
  return this.gl.shaderSource(e, t), this.gl.compileShader(e), e;
}),
  (gt.prototype.prepareProgram = function () {
    var o = this.gl,
      t = this.vertex,
      e = this.fragment,
      i = o.createProgram();
    o.attachShader(i, this.compileShader(35633, t)),
      o.attachShader(i, this.compileShader(35632, e)),
      o.linkProgram(i),
      o.useProgram(i),
      (this.program = i);
  }),
  (gt.prototype.prepareUniforms = function () {
    for (var o = Object.keys(this.uniforms), t = 0; t < o.length; t += 1) {
      var e = this.gl.getUniformLocation(this.program, o[t]);
      this.uniforms[o[t]].location = e;
    }
  }),
  (gt.prototype.prepareAttributes = function () {
    this.geometry.vertices !== void 0 &&
      this.attributes.push({ name: "aPosition", size: 3 }),
      this.geometry.normal !== void 0 &&
        this.attributes.push({ name: "aNormal", size: 3 }),
      (this.attributeKeys = []);
    for (var o = 0; o < this.attributes.length; o += 1)
      this.attributeKeys.push(this.attributes[o].name),
        this.prepareAttribute(this.attributes[o]);
  }),
  (gt.prototype.prepareAttribute = function (o) {
    for (
      var t = this.geometry,
        e = this.multiplier,
        i = t.vertices,
        r = t.normal,
        s = new Float32Array(e * i.length * o.size),
        n = 0;
      n < e;
      n += 1
    )
      for (
        var a = o.data && o.data(n, e), l = n * i.length * o.size, h = 0;
        h < i.length;
        h += 1
      )
        for (var c = 0; c < o.size; c += 1) {
          var u = this.modifiers[o.name];
          (s[l] =
            u !== void 0
              ? u(a, h, c, this)
              : o.name === "aPosition"
              ? i[h][Bi[c]]
              : o.name === "aNormal"
              ? r[h][Bi[c]]
              : a[c]),
            (l += 1);
        }
    (this.attributes[this.attributeKeys.indexOf(o.name)].data = s),
      this.prepareBuffer(this.attributes[this.attributeKeys.indexOf(o.name)]);
  }),
  (gt.prototype.prepareBuffer = function (o) {
    var t = o.data,
      e = o.name,
      i = o.size,
      r = this.gl.createBuffer();
    this.gl.bindBuffer(34962, r), this.gl.bufferData(34962, t, 35044);
    var s = this.gl.getAttribLocation(this.program, e);
    this.gl.enableVertexAttribArray(s),
      this.gl.vertexAttribPointer(s, i, 5126, !1, 0, 0),
      (this.buffers[this.attributeKeys.indexOf(o.name)] = {
        buffer: r,
        location: s,
        size: i
      });
  }),
  (gt.prototype.render = function (o) {
    var t = this,
      e = this.uniforms,
      i = this.multiplier,
      r = this.gl;
    r.useProgram(this.program);
    for (var s = 0; s < this.buffers.length; s += 1) {
      var n = this.buffers[s],
        a = n.location,
        l = n.buffer,
        h = n.size;
      r.enableVertexAttribArray(a),
        r.bindBuffer(34962, l),
        r.vertexAttribPointer(a, h, 5126, !1, 0, 0);
    }
    Object.keys(o).forEach(function (c) {
      e[c].value = o[c].value;
    }),
      Object.keys(e).forEach(function (c) {
        var u = e[c];
        t.uniformMap[u.type](u.location, u.value);
      }),
      r.drawArrays(this.mode, 0, i * this.geometry.vertices.length),
      this.onRender && this.onRender(this);
  }),
  (gt.prototype.destroy = function () {
    for (var o = 0; o < this.buffers.length; o += 1)
      this.gl.deleteBuffer(this.buffers[o].buffer);
    this.gl.deleteProgram(this.program), (this.gl = null);
  });
var Ft = function (o) {
  var t = this,
    e = o || {},
    i = e.canvas;
  i === void 0 && (i = document.querySelector("canvas"));
  var r = e.context;
  r === void 0 && (r = {});
  var s = e.contextType;
  s === void 0 && (s = "experimental-webgl");
  var n = e.settings;
  n === void 0 && (n = {});
  var a = i.getContext(s, Object.assign({ alpha: !1, antialias: !1 }, r));
  Object.assign(this, {
    gl: a,
    canvas: i,
    uniforms: {},
    instances: new Map(),
    shouldRender: !0
  }),
    Object.assign(this, {
      devicePixelRatio: 1,
      clearColor: [1, 1, 1, 1],
      position: { x: 0, y: 0, z: 2 },
      clip: [0.001, 100]
    }),
    Object.assign(this, n),
    (this.uniformMap = {
      float: function (l, h) {
        return a.uniform1f(l, h);
      },
      vec2: function (l, h) {
        return a.uniform2fv(l, h);
      },
      vec3: function (l, h) {
        return a.uniform3fv(l, h);
      },
      vec4: function (l, h) {
        return a.uniform4fv(l, h);
      },
      mat2: function (l, h) {
        return a.uniformMatrix2fv(l, !1, h);
      },
      mat3: function (l, h) {
        return a.uniformMatrix3fv(l, !1, h);
      },
      mat4: function (l, h) {
        return a.uniformMatrix4fv(l, !1, h);
      }
    }),
    a.enable(a.DEPTH_TEST),
    a.depthFunc(a.LEQUAL),
    a.getContextAttributes().alpha === !1 &&
      (a.clearColor.apply(a, this.clearColor), a.clearDepth(1)),
    this.onSetup && this.onSetup(a),
    window.addEventListener("resize", function () {
      return t.resize();
    }),
    this.resize(),
    this.render();
};
(Ft.prototype.resize = function () {
  var o = this.gl,
    t = this.canvas,
    e = this.devicePixelRatio,
    i = this.position;
  (t.width = t.clientWidth * e), (t.height = t.clientHeight * e);
  var r = o.drawingBufferWidth,
    s = o.drawingBufferHeight,
    n = r / s;
  o.viewport(0, 0, r, s);
  var a = Math.tan((Math.PI / 180) * 22.5),
    l = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      i.x,
      i.y,
      (n < 1 ? 1 : n) * -i.z,
      1
    ];
  (this.uniforms.uProjectionMatrix = {
    type: "mat4",
    value: [
      0.5 / a,
      0,
      0,
      0,
      0,
      (n / a) * 0.5,
      0,
      0,
      0,
      0,
      -(this.clip[1] + this.clip[0]) / (this.clip[1] - this.clip[0]),
      -1,
      0,
      0,
      -2 * this.clip[1] * (this.clip[0] / (this.clip[1] - this.clip[0])),
      0
    ]
  }),
    (this.uniforms.uViewMatrix = {
      type: "mat4",
      value: [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]
    }),
    (this.uniforms.uModelMatrix = { type: "mat4", value: l });
}),
  (Ft.prototype.toggle = function (o) {
    o !== this.shouldRender &&
      ((this.shouldRender = o !== void 0 ? o : !this.shouldRender),
      this.shouldRender && this.render());
  }),
  (Ft.prototype.render = function () {
    var o = this;
    this.gl.clear(16640),
      this.instances.forEach(function (t) {
        t.render(o.uniforms);
      }),
      this.onRender && this.onRender(this),
      this.shouldRender &&
        requestAnimationFrame(function () {
          return o.render();
        });
  }),
  (Ft.prototype.add = function (o, t) {
    t === void 0 && (t = { uniforms: {} }),
      t.uniforms === void 0 && (t.uniforms = {}),
      Object.assign(t.uniforms, JSON.parse(JSON.stringify(this.uniforms))),
      Object.assign(t, { gl: this.gl, uniformMap: this.uniformMap });
    var e = new gt(t);
    return this.instances.set(o, e), e;
  }),
  (Ft.prototype.remove = function (o) {
    var t = this.instances.get(o);
    t !== void 0 && (t.destroy(), this.instances.delete(o));
  }),
  (Ft.prototype.destroy = function () {
    var o = this;
    this.instances.forEach(function (t, e) {
      t.destroy(), o.instances.delete(e);
    }),
      this.toggle(!1);
  });
var mr = "phi",
  gr = "theta",
  It = "mapSamples",
  vr = "mapBrightness",
  yr = "baseColor",
  xr = "markerColor",
  wr = "glowColor",
  Dt = "markers",
  Sr = "diffuse",
  Ui = "devicePixelRatio",
  br = "dark",
  Tr = "offset",
  Mr = "scale",
  Er = "opacity",
  Pr = "mapBaseBrightness",
  Yi = {
    [mr]: "z",
    [gr]: "A",
    [It]: "k",
    [vr]: "D",
    [yr]: "S",
    [xr]: "T",
    [wr]: "y",
    [Sr]: "E",
    [br]: "F",
    [Tr]: "x",
    [Mr]: "B",
    [Er]: "U",
    [Pr]: "G"
  },
  {
    PI: fe,
    sin: ti,
    cos: ei,
    sqrt: Xi,
    atan2: ks,
    floor: Gt,
    max: Rs,
    pow: Ds,
    log2: zs
  } = Math,
  Wi = 2.23606797749979,
  Vi = 1.618033988749895,
  Ls = 0.7202100452062783,
  Ye = 6.283185307179586,
  Hi = 3.8832220774509327,
  Xe = 0.618033988749895,
  Fs = (o, t) => {
    let e = [o[0], o[2], o[1]],
      i = 1 / t,
      r = Rs(2, Gt(zs(Wi * t * fe * (1 - e[2] * e[2])) * Ls)),
      s = Ds(Vi, r) / Wi,
      n = [Gt(s + 0.5), Gt(s * Vi + 0.5)],
      a = [
        (((n[0] + 1) * Xe) % 1) * Ye - Hi,
        (((n[1] + 1) * Xe) % 1) * Ye - Hi
      ],
      l = [-2 * n[0], -2 * n[1]],
      h = [ks(e[1], e[0]), e[2] - 1],
      c = a[0] * l[1] - l[0] * a[1],
      u = [
        Gt((l[1] * h[0] - a[1] * (h[1] * t + 1)) / c),
        Gt((-l[0] * h[0] + a[0] * (h[1] * t + 1)) / c)
      ],
      d = fe,
      p = [0, 0, 0];
    for (let _ = 0; _ < 4; _++) {
      let f = n[0] * (u[0] + (_ % 2)) + n[1] * (u[1] + Gt(_ * 0.5));
      if (f > t) continue;
      let m = ((f * Xe) % 1) * Ye,
        v = 1 - 2 * f * i,
        g = Xi(1 - v * v),
        y = [ei(m) * g, ti(m) * g, v],
        w = Xi((e[0] - y[0]) ** 2 + (e[1] - y[1]) ** 2 + (e[2] - y[2]) ** 2);
      w < d && ((d = w), (p = y));
    }
    return [p[0], p[2], p[1]];
  },
  We = (o, t) =>
    [].concat(
      ...o.map((e) => {
        let [i, r] = e.location;
        (i = (i * fe) / 180), (r = (r * fe) / 180 - fe);
        let s = ei(i),
          n = [-s * ei(r), ti(i), s * ti(r)];
        return [
          ...Fs(n, t),
          e.size,
          ...(e.color ? [...e.color, 1] : [0, 0, 0, 0])
        ];
      }),
      [0, 0, 0, 0, 0, 0, 0, 0]
    ),
  Is = (o, t) => {
    let e = (s, n, a) => ({ type: s, value: typeof t[n] > "u" ? a : t[n] }),
      i = o.getContext("webgl2")
        ? "webgl2"
        : o.getContext("webgl")
        ? "webgl"
        : "experimental-webgl",
      r = new Ft({
        canvas: o,
        contextType: i,
        context: {
          alpha: !0,
          stencil: !1,
          antialias: !0,
          depth: !1,
          preserveDrawingBuffer: !1,
          ...t.context
        },
        settings: {
          [Ui]: t[Ui] || 1,
          onSetup: (s) => {
            let n = s.RGB,
              a = s.UNSIGNED_BYTE,
              l = s.TEXTURE_2D,
              h = s.createTexture();
            s.bindTexture(l, h),
              s.texImage2D(
                l,
                0,
                n,
                1,
                1,
                0,
                n,
                a,
                new Uint8Array([0, 0, 0, 0])
              );
            let c = new Image();
            (c.onload = () => {
              s.bindTexture(l, h),
                s.texImage2D(l, 0, n, n, a, c),
                s.generateMipmap(l);
              let u = s.getParameter(s.CURRENT_PROGRAM),
                d = s.getUniformLocation(u, "H");
              s.texParameteri(l, s.TEXTURE_MIN_FILTER, s.NEAREST),
                s.texParameteri(l, s.TEXTURE_MAG_FILTER, s.NEAREST),
                s.uniform1i(d, 0);
            }),
              (c.src =
                "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAACAAQAAAADMzoqnAAAAAXNSR0IArs4c6QAABA5JREFUeNrV179uHEUAx/Hf3JpbF+E2VASBsmVKTBcpKJs3SMEDcDwBiVJAAewYEBUivIHT0uUBIt0YCovKD0CRjUC4QfHYh8hYXu+P25vZ2Zm9c66gMd/GJ/tz82d3bk8GN4SrByYF2366FNTACIAkivVAAazQdnf3MvAlbNUQfOPAdQDvSAimMWhwy4I2g4SU+Kp04ISLpPBAKLxPyic3O/CCi+Y7rUJbiodcpDOFY7CgxCEXmdYD2EYK2s5lApOx5pEDDYCUwM1XdJUwBV11QQMg59kePSCaPAASQMEL2hwo6TJFgxpg+TgC2ymXPbuvc40awr3D1QCFfbH9kcoqAOkZozpQo0aqAGQRKCog/+tjkgbNFEtg2FffBvBGlSxHoAaAa1u6X4PBAwDiR8FFsrQgeUhfJTSALaB9jy5NCybJPn1SVFiWk7ywN+KzhH1aKAuydhGkbEF4lWohLXDXavlyFgHY7LBnLRdlAP6BS5Cc8RfVDXbkwN/oIvmY+6obbNeBP0JwTuMGu9gTzy1Q4RS/cWpfzszeYwd+CAFrtBW/Hur0gLbJGlD+/OjVwe/drfBxkbbg63dndEDfiEBlAd7ac0BPe1D6Jd8dfbLH+RI0OzseFB5s01/M+gMdAeluLOCAuaUA9Lezo/vSgXoCX9rtEiXnp7Q1W/CNyWcd8DXoS6jH/YZ5vAJEWY2dXFQe2TUgaFaNejCzJ98g6HnlVrsE58sDcYqg+9XY75fPqdoh/kRQWiXKg8MWlJQxUFMPjqnyujhFBE7UxIMjyszk0QwQlFsezImsyvUYYYVED2pk6m0Tg8T04Fwjk2kdAwSACqlM6gRRt3vQYAFGX0Ah7Ebx1H+MDRI5ui0QldH4j7FGcm90XdxD2Jg1AOEAVAKhEFXSn4cKUELurIAKwJ3MArypPscQaLhJFICJ0ohjDySAdH8AhDtCiTuMycH8CXzhH9jUACAO5uMhoAwA5i+T6WAKmmAqnLy80wxHqIPFYpqCwxGaYLt4Dyievg5kEoVEUAhs6pqKgFtDQYOuaXypaWKQfIuwwoGSZgfLsu/XAtI8cGN+h7Cc1A5oLOMhwlIPXuhu48AIvsSBkvtV9wsJRKCyYLfq5lTrQMFd1a262oqBck9K1V0YjQg0iEYYgpS1A9GlXQV5cykwm4A7BzVsxQqo7E+zCegO7Ma7yKgsuOcfKbMBwLC8wvVNYDsANYalEpOAa6zpWjTeMKGwEwC1CiQewJc5EKfgy7GmRAZA4vUVGwE2dPM/g0xuAInE/yG5aZ8ISxWGfYigUVbdyBElTHh2uCwGdfCkOLGgQVBh3Ewp+/QK4CDlR5Ws/Zf7yhCf8pH7vinWAvoVCQ6zz0NX5V/6GkAVV+2/5qsJ/gU8bsxpM8IeAQAAAABJRU5ErkJggg==");
          }
        }
      });
    return (
      r.add("", {
        vertex:
          "attribute vec3 aPosition;uniform mat4 uProjectionMatrix;uniform mat4 uModelMatrix;uniform mat4 uViewMatrix;void main(){gl_Position=uProjectionMatrix*uModelMatrix*uViewMatrix*vec4(aPosition,1.);}",
        fragment:
          "precision highp float;uniform vec2 w,x;uniform vec3 S,T,y;uniform vec4 u[64*2];uniform float z,A,k,B,C,D,E,F,U,G;uniform sampler2D H;float I=1./k;mat3 J(float a,float b){float c=cos(a),d=cos(b),e=sin(a),f=sin(b);return mat3(d,f*e,-f*c,0.,c,e,f,d*-e,d*c);}vec3 K(vec3 c,out float v){c=c.xzy;float p=max(2.,floor(log2(2.236068*k*3.141593*(1.-c.z*c.z))*.72021));vec2 g=floor(pow(1.618034,p)/2.236068*vec2(1,1.618034)+.5),d=fract((g+1.)*.618034)*6.283185-3.883222,e=-2.*g,f=vec2(atan(c.y,c.x),c.z-1.),q=floor(vec2(e.y*f.x-d.y*(f.y*k+1.),-e.x*f.x+d.x*(f.y*k+1.))/(d.x*e.y-e.x*d.y));float n=3.141593;vec3 r;for(float h=0.;h<4.;h+=1.){vec2 s=vec2(mod(h,2.),floor(h*.5));float j=dot(g,q+s);if(j>k)continue;float a=j,b=0.;if(a>=524288.)a-=524288.,b+=.803894;if(a>=262144.)a-=262144.,b+=.901947;if(a>=131072.)a-=131072.,b+=.950973;if(a>=65536.)a-=65536.,b+=.475487;if(a>=32768.)a-=32768.,b+=.737743;if(a>=16384.)a-=16384.,b+=.868872;if(a>=8192.)a-=8192.,b+=.934436;if(a>=4096.)a-=4096.,b+=.467218;if(a>=2048.)a-=2048.,b+=.733609;if(a>=1024.)a-=1024.,b+=.866804;if(a>=512.)a-=512.,b+=.433402;if(a>=256.)a-=256.,b+=.216701;if(a>=128.)a-=128.,b+=.108351;if(a>=64.)a-=64.,b+=.554175;if(a>=32.)a-=32.,b+=.777088;if(a>=16.)a-=16.,b+=.888544;if(a>=8.)a-=8.,b+=.944272;if(a>=4.)a-=4.,b+=.472136;if(a>=2.)a-=2.,b+=.236068;if(a>=1.)a-=1.,b+=.618034;float l=fract(b)*6.283185,i=1.-2.*j*I,m=sqrt(1.-i*i);vec3 o=vec3(cos(l)*m,sin(l)*m,i);float t=length(c-o);if(t<n)n=t,r=o;}v=n;return r.xzy;}void main(){vec2 f=1./w,a=(gl_FragCoord.xy*f*2.-1.)/B-x*vec2(1,-1)*f;a.x*=w.x*f.y;float c=dot(a,a);vec4 t=vec4(0);float j=0.;int V=int(C);if(c<=.64){float b;vec4 e=vec4(0);vec3 v=vec3(0,0,1),l=normalize(vec3(a,sqrt(.64-c)));mat3 L=J(A,z);float g=dot(l,v);vec3 m=l*L,h=K(m,b);float n=asin(h.y),i=acos(-h.x/cos(n));i=h.z<0.?-i:i;float M=max(texture2D(H,vec2(i*.5/3.141593,-(n/3.141593+.5))).x,G),N=smoothstep(8e-3,0.,b),o=pow(g,E)*D,p=M*N*o,W=mix((1.-p)*pow(g,.4),p,F)+.1;e+=vec4(S*W,1.);float X=0.;for(int d=0;d<128;d+=2){if(d>=V)break;vec4 q=u[d],O=u[d+1];vec3 P=q.xyz;float r=q.w;vec3 Y=P-m;b=length(Y);if(b<r){float Q=r*.5,s=smoothstep(Q,0.,b);X+=s,e.xyz=O.w>.5?mix(e.xyz,O.xyz,s*o):mix(e.xyz,T,s*o);}}e.xyz+=pow(1.-g,4.)*y,t+=e*(1.+U)*.5,j=pow(dot(normalize(vec3(-a,sqrt(1.-c))),vec3(0,0,1)),4.)*smoothstep(0.,1.,.2/(c-.64));}else{float R=sqrt(.2/(c-.64));j=smoothstep(.5,1.,R/(R+1.));}gl_FragColor=t+vec4(j*y,j);}",
        uniforms: {
          w: { type: "vec2", value: [t.width, t.height] },
          z: e("float", mr),
          A: e("float", gr),
          k: e("float", It),
          D: e("float", vr),
          G: e("float", Pr),
          S: e("vec3", yr),
          T: e("vec3", xr),
          E: e("float", Sr),
          y: e("vec3", wr),
          F: e("float", br),
          u: { type: "vec4", value: We(t[Dt], t[It]) },
          C: { type: "float", value: t[Dt].length * 2 },
          x: e("vec2", Tr, [0, 0]),
          B: e("float", Mr, 1),
          U: e("float", Er, 1)
        },
        mode: 4,
        geometry: {
          vertices: [
            { x: -100, y: 100, z: 0 },
            { x: -100, y: -100, z: 0 },
            { x: 100, y: 100, z: 0 },
            { x: 100, y: -100, z: 0 },
            { x: -100, y: -100, z: 0 },
            { x: 100, y: 100, z: 0 }
          ]
        },
        onRender: ({ uniforms: s }) => {
          let n = {};
          if (t.onRender) {
            n = t.onRender(n) || n;
            for (let a in Yi) n[a] !== void 0 && (s[Yi[a]].value = n[a]);
            if (n[Dt] !== void 0) {
              let a = n[It] !== void 0 ? n[It] : s.k.value;
              (s.u.value = We(n[Dt], a)), (s.C.value = n[Dt].length);
            }
            n.width && n.height && (s.w.value = [n.width, n.height]),
              n[It] !== void 0 && (s.u.value = We(n[Dt] || t[Dt], n[It]));
          }
        }
      }),
      r
    );
  };
class Ns {
  constructor() {
    (this.cachedCountryPaths = null), (this.maskTexture = null);
  }
  async ensureCountryPaths(t, e) {
    if (
      this.cachedCountryPaths &&
      this.cachedCountryPaths._sizeW === t &&
      this.cachedCountryPaths._sizeH === e
    )
      return this.cachedCountryPaths;
    const i =
      "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_110m_admin_0_countries.geojson";
    try {
      const n = (await (await fetch(i)).json()).features.map((a) => {
        const l = a.properties.ISO_A3 || a.properties.ADMIN || "",
          h = new Path2D(),
          c = (u) => {
            u.forEach((d, p) => {
              const [_, f] = d,
                m = (_ + 180) / 360,
                v = (90 - f) / 180,
                g = Math.round(m * t),
                y = Math.round(v * e);
              p === 0 ? h.moveTo(g, y) : h.lineTo(g, y);
            }),
              h.closePath();
          };
        return (
          a.geometry.type === "MultiPolygon"
            ? a.geometry.coordinates.forEach((u) => u.forEach(c))
            : a.geometry.type === "Polygon" &&
              a.geometry.coordinates.forEach(c),
          { id: l, path: h, feature: a }
        );
      });
      return (n._sizeW = t), (n._sizeH = e), (this.cachedCountryPaths = n), n;
    } catch (r) {
      return console.error("Failed to load country data:", r), [];
    }
  }
  latLonToEquirectXY(t, e, i, r) {
    const s = (e + 180) / 360,
      n = (90 - t) / 180;
    return [s * i, n * r];
  }
  findCountryAtLatLon(t, e) {
    if (!this.cachedCountryPaths) return null;
    const [i, r] = this.latLonToEquirectXY(
        t,
        e,
        this.cachedCountryPaths._sizeW,
        this.cachedCountryPaths._sizeH
      ),
      n = document.createElement("canvas").getContext("2d");
    for (const a of this.cachedCountryPaths)
      if (n.isPointInPath(a.path, i, r))
        return a.feature.properties.ISO_A3 || a.feature.properties.ADMIN;
    return null;
  }
  initOrUpdateMaskTexture(t, e) {
    this.maskTexture || (this.maskTexture = t.createTexture()),
      t.bindTexture(t.TEXTURE_2D, this.maskTexture),
      t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MIN_FILTER, t.NEAREST),
      t.texParameteri(t.TEXTURE_2D, t.TEXTURE_MAG_FILTER, t.NEAREST),
      t.texImage2D(t.TEXTURE_2D, 0, t.RGBA, t.RGBA, t.UNSIGNED_BYTE, e);
  }
  async createSelectedCountriesMask(t, e, ...i) {
    const r = document.createElement("canvas");
    (r.width = t), (r.height = e);
    const s = r.getContext("2d"),
      n = await this.ensureCountryPaths(t, e);
    s.clearRect(0, 0, t, e), (s.fillStyle = "rgba(70,70,70,1)");
    for (const a of n) s.fill(a.path);
    if (i && i.length) {
      s.save(),
        (s.fillStyle = "rgba(255,255,255,1)"),
        (s.strokeStyle = "rgba(255,255,255,1)");
      const a = i.map((l) => l.toLowerCase());
      for (const l of n) {
        const h = (l.feature.properties.ADMIN || "").toLowerCase(),
          c = (l.feature.properties.ISO_A3 || "").toLowerCase();
        (a.includes(h) || a.includes(c)) && (s.fill(l.path), s.stroke(l.path));
      }
      s.restore();
    }
    return r;
  }
  async updateMaskForOptions(t, e, i, ...r) {
    if (!r || r.length === 0) {
      const l = document.createElement("canvas");
      (l.width = 2), (l.height = 2), this.initOrUpdateMaskTexture(t, l);
      return;
    }
    const s = Math.max(256, Math.floor(e / 2)),
      n = Math.max(128, Math.floor(i / 2)),
      a = await this.createSelectedCountriesMask(s, n, ...r);
    this.initOrUpdateMaskTexture(t, a);
  }
}
const Bs = {
  sqrt5: 2.23606797749979,
  kPhi: 1.618033988749895,
  byLogPhiPlusOne: 0.7202100452062783,
  kTau: 6.283185307179586,
  twoPiOnPhi: 3.8832220774509327,
  phiMinusOne: 0.618033988749895
};
function ii(o, t, e) {
  const [i, r, s] = o,
    n = Math.cos(t),
    a = Math.sin(t),
    l = n * i + a * s,
    h = -a * i + n * s,
    c = Math.cos(e),
    u = Math.sin(e),
    d = c * r - u * h,
    p = u * r + c * h;
  return [l, d, p];
}
function Us(o, t, e, i = 0.3) {
  const [r, s, n] = o;
  return { x: (0.5 + 0.5 * r) * t, y: (0.5 - 0.5 * s) * e, visible: n > i };
}
function Ys(o, t, e) {
  const i = -e - 0.3;
  return i + (o * (e - i)) / t;
}
function Xs(o, t) {
  return [Math.PI - ((t * Math.PI) / 180 - Math.PI / 2), (o * Math.PI) / 180];
}
const {
    sqrt5: qi,
    kPhi: Gi,
    byLogPhiPlusOne: Ws,
    kTau: Ve,
    twoPiOnPhi: ji,
    phiMinusOne: He
  } = Bs,
  {
    PI: de,
    sin: ri,
    cos: si,
    sqrt: Qi,
    atan2: Vs,
    floor: jt,
    max: Hs,
    pow: qs,
    log2: Gs
  } = Math;
function js(o, t) {
  const e = [o[0], o[2], o[1]],
    i = 1 / t,
    r = Hs(2, jt(Gs(qi * t * de * (1 - e[2] * e[2])) * Ws)),
    s = qs(Gi, r) / qi,
    n = [jt(s + 0.5), jt(s * Gi + 0.5)],
    a = [(((n[0] + 1) * He) % 1) * Ve - ji, (((n[1] + 1) * He) % 1) * Ve - ji],
    l = [-2 * n[0], -2 * n[1]],
    h = [Vs(e[1], e[0]), e[2] - 1],
    c = a[0] * l[1] - l[0] * a[1],
    u = [
      jt((l[1] * h[0] - a[1] * (h[1] * t + 1)) / c),
      jt((-l[0] * h[0] + a[0] * (h[1] * t + 1)) / c)
    ];
  let d = de,
    p = [0, 0, 0];
  for (let _ = 0; _ < 4; _++) {
    const f = n[0] * (u[0] + (_ % 2)) + n[1] * (u[1] + jt(_ * 0.5));
    if (f > t) continue;
    const m = ((f * He) % 1) * Ve,
      v = 1 - 2 * f * i,
      g = Qi(1 - v * v),
      y = [si(m) * g, ri(m) * g, v],
      w = Qi((e[0] - y[0]) ** 2 + (e[1] - y[1]) ** 2 + (e[2] - y[2]) ** 2);
    w < d && ((d = w), (p = y));
  }
  return [p[0], p[2], p[1]];
}
function Qs(o, t) {
  return [].concat(
    ...o.map((e) => {
      let [i, r] = e.location;
      (i = (i * de) / 180), (r = (r * de) / 180 - de);
      const s = si(i),
        n = [-s * si(r), ri(i), s * ri(r)];
      return [...js(n, t)];
    }),
    [0, 0, 0]
  );
}
const Ce = [
  { lat: 37.78, lon: -122.412, text: "USA: San Francisco", iso: "USA" },
  { lat: 52.52, lon: 13.405, text: "Berlin", iso: "DEU" },
  { lat: 35.676, lon: 139.65, text: "Tokyo", iso: "JPN" },
  { lat: -34.6, lon: -58.38, text: "Buenos Aires", iso: "ARG" }
];
class Ks {
  constructor(t, e) {
    (this.canvas = t),
      (this.ctx = t.getContext("2d")),
      (this.findCountryAtLatLon = e),
      (this.markers = Ce),
      (this.hoveredCountry = null);
  }
  setHoveredCountry(t) {
    this.hoveredCountry = t;
  }
  drawExtrudedLabel(t, e, i, r, s, n = {}) {
    const a = {
        markerSize: 0.042,
        markerExtrude: 12,
        length: 0.12,
        minPx: 0,
        maxPx: 0,
        tipRadius: Math.max(0, this.canvas.width * 0.005),
        lineWidth: Math.max(1, this.canvas.width * 0.0015),
        textOffsetX: 30,
        textOffsetY: 0,
        fontScale: 0.012,
        visibility: 0.3,
        lineColor: "rgba(200,200,255,0.95)",
        tipColor: "rgba(64,112,255,0.9)",
        labelBg: "rgba(0,0,0,0.9)",
        labelColor: "#fff",
        textAlign: "left",
        ...n
      },
      l = {
        location: [t, e],
        size: a.markerSize * this.canvas.width,
        color: null
      },
      h = Math.max(10, Math.round(this.canvas.width * 10)),
      c = Qs([l], h);
    if (!c || c.length < 3) return;
    const u = [c[0], c[1], c[2]],
      d = ii(u, r, s),
      p = a.markerSize * a.markerExtrude,
      _ = [d[0] * p, d[1] * p, d[2] * p],
      f = Us(_, this.canvas.width, this.canvas.height, a.visibility);
    if (!f.visible) return;
    const m = this.canvas.width * 0.5,
      v = this.canvas.height * 0.5,
      g = f.x - m,
      y = f.y - v,
      w = Math.sqrt(g * g + y * y) || 1,
      x =
        a.lengthPx !== void 0
          ? Math.max(a.minPx, Math.min(a.maxPx, a.lengthPx))
          : Math.max(
              a.minPx,
              Math.min(a.maxPx, Math.round(this.canvas.width * a.length))
            ),
      b = { x: f.x + (g / w) * x, y: f.y + (y / w) * x };
    (this.ctx.strokeStyle = a.lineColor),
      (this.ctx.lineWidth = a.lineWidth),
      this.ctx.beginPath(),
      this.ctx.moveTo(f.x, f.y),
      this.ctx.lineTo(b.x, b.y),
      this.ctx.stroke(),
      (this.ctx.fillStyle = a.tipColor),
      this.ctx.beginPath(),
      this.ctx.arc(b.x, b.y, a.tipRadius, 0, Math.PI * 2),
      this.ctx.fill(),
      (this.ctx.font = `${Math.max(
        10,
        Math.round(this.canvas.width * a.fontScale)
      )}px sans-serif`),
      (this.ctx.textBaseline = "middle"),
      (this.ctx.textAlign = a.textAlign);
    const T = 6,
      M = b.x + a.textOffsetX,
      S = b.y + a.textOffsetY,
      k = this.ctx.measureText(i).width;
    (this.ctx.fillStyle = a.labelBg),
      this.ctx.fillRect(M - T, S - 20, k + T * 2, 40),
      (this.ctx.fillStyle = a.labelColor),
      this.ctx.fillText(i, M, S);
  }
  drawAllLabels(t, e) {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height),
      this.hoveredCountry
        ? this.markers.forEach((i) => {
            const r = this.findCountryAtLatLon(i.lat, i.lon);
            r &&
              r.toLowerCase() === this.hoveredCountry.toLowerCase() &&
              this.drawExtrudedLabel(i.lat, i.lon, i.text, t, e, {
                lineColor: "rgba(255,255,0,0.95)",
                tipColor: "red",
                labelBg: "rgba(0,0,0,0.8)",
                labelColor: "yellow"
              });
          })
        : this.markers.forEach((i) => {
            this.drawExtrudedLabel(i.lat, i.lon, i.text, t, e);
          });
  }
}
class Js {
  constructor(t, e, i, r) {
    (this.canvas = t),
      (this.overlay = e),
      (this.countryManager = i),
      (this.markerRenderer = r),
      (this.currentPhi = 0),
      (this.currentTheta = 0.3),
      (this.focus = { phi: 0, theta: 0 }),
      (this.pointerDown = !1),
      (this.startX = 0),
      (this.currentRotation = 0),
      (this.targetRotation = 0),
      (this.mouseY = 0),
      (this.isMouseOver = !1),
      (this.onDrag = !1),
      (this.hoveredCountry = null),
      (this.isScrollMode = !1),
      this.setupEventListeners();
  }
  setScrollMode(t) {
    (this.isScrollMode = t),
      t
        ? ((this.canvas.style.cursor = "default"),
          (this.overlay.style.pointerEvents = "none"))
        : ((this.canvas.style.cursor = "grab"),
          (this.overlay.style.pointerEvents = "auto"));
  }
  setupEventListeners() {
    this.overlay.addEventListener("mousemove", (t) => this.handleMouseMove(t)),
      this.overlay.addEventListener("pointerdown", (t) =>
        this.handlePointerDown(t)
      ),
      window.addEventListener("pointerup", () => this.handlePointerUp()),
      window.addEventListener("pointermove", (t) => this.handlePointerMove(t)),
      this.overlay.addEventListener("touchstart", (t) =>
        this.handleTouchStart(t)
      ),
      this.overlay.addEventListener("touchend", () => this.handleTouchEnd()),
      this.overlay.addEventListener("touchmove", (t) =>
        this.handleTouchMove(t)
      ),
      this.overlay.addEventListener("mouseenter", () =>
        this.handleMouseEnter()
      ),
      this.overlay.addEventListener("mouseleave", () =>
        this.handleMouseLeave()
      );
  }
  async handleMouseMove(t) {
    var l, h;
    if (this.isScrollMode) return;
    const e = this.canvas.getBoundingClientRect(),
      i = t.clientX - e.left,
      r = t.clientY - e.top;
    this.mouseY = t.clientY;
    const s = (i / e.width) * 2 - 1,
      n = (r / e.height) * -2 + 1,
      a = s * s + n * n;
    if (a <= 1) {
      const c = Math.sqrt(1 - a);
      let u = [s, n, c];
      (u = ii(u, 0, this.currentTheta)), (u = ii(u, -this.currentRotation, 0));
      const d = (Math.asin(u[1]) * 180) / Math.PI;
      let p = (Math.atan2(u[2], u[0]) * -180) / Math.PI;
      p < -180 && (p += 360), p > 180 && (p -= 360);
      const _ = this.countryManager.findCountryAtLatLon(d, p);
      if (
        _ &&
        (!this.hoveredCountry || _.toLowerCase() !== this.hoveredCountry)
      ) {
        (this.hoveredCountry = _.toLowerCase()),
          this.markerRenderer.setHoveredCountry(this.hoveredCountry);
        const f = (l = this.globe) == null ? void 0 : l.gl;
        f &&
          this.countryManager &&
          (await this.countryManager.updateMaskForOptions(
            f,
            this.canvas.width,
            this.canvas.height,
            this.hoveredCountry
          ));
      }
    } else if (this.hoveredCountry) {
      (this.hoveredCountry = null), this.markerRenderer.setHoveredCountry(null);
      const c = (h = this.globe) == null ? void 0 : h.gl;
      c &&
        this.countryManager &&
        (await this.countryManager.updateMaskForOptions(
          c,
          this.canvas.width,
          this.canvas.height
        ));
    }
  }
  handlePointerDown(t) {
    this.isScrollMode ||
      ((this.pointerDown = !0),
      (this.startX = t.clientX - this.targetRotation * 200),
      (this.overlay.style.cursor = "grabbing"),
      (this.onDrag = !0));
  }
  handlePointerUp() {
    this.isScrollMode ||
      ((this.pointerDown = !1),
      (this.canvas.style.cursor = "grab"),
      (this.onDrag = !1));
  }
  handlePointerMove(t) {
    if (!this.isScrollMode && this.pointerDown) {
      const e = t.clientX - this.startX;
      (this.targetRotation = e / 200), (this.onDrag = !0);
    }
  }
  handleTouchStart(t) {
    this.isScrollMode ||
      (t.touches[0] &&
        ((this.pointerDown = !0),
        (this.startX = t.touches[0].clientX - this.targetRotation * 200),
        (this.onDrag = !0)));
  }
  handleTouchEnd() {
    this.isScrollMode || ((this.pointerDown = !1), (this.onDrag = !1));
  }
  handleTouchMove(t) {
    if (!this.isScrollMode && this.pointerDown && t.touches[0]) {
      const e = t.touches[0].clientX - this.startX;
      (this.targetRotation = e / 200), (this.onDrag = !0);
    }
  }
  handleMouseEnter() {
    this.isScrollMode || (this.isMouseOver = !0);
  }
  handleMouseLeave() {
    this.isScrollMode ||
      ((this.isMouseOver = !1),
      (this.mouseY = 0),
      (this.hoveredCountry = null),
      this.markerRenderer.setHoveredCountry(null));
  }
  setGlobeFocus(t, e) {
    const [i, r] = Xs(t, e);
    (this.focus.phi = i), (this.focus.theta = r), (this.targetRotation = i);
  }
  updateGlobeState(t, e) {
    (t.width = this.canvas.width),
      (t.height = this.canvas.height),
      this.focus.phi;
    let i = this.onDrag ? 0 : -this.focus.theta;
    if (this.isMouseOver && !this.isScrollMode) {
      const r = Ys(this.mouseY, e, 0.9);
      r < 0
        ? (this.currentTheta += (r - this.currentTheta) * 0.15)
        : r > 0 && (this.currentTheta += (r - this.currentTheta) * 0.15);
    } else this.currentTheta = this.currentTheta * 0.92 + i * 0.1;
    return (
      (this.currentRotation +=
        (this.targetRotation - this.currentRotation) * 0.1),
      (t.phi = this.currentRotation),
      (t.theta = -this.currentTheta),
      t
    );
  }
  setGlobe(t) {
    this.globe = t;
  }
}
var $s = "1.3.11";
function Or(o, t, e) {
  return Math.max(o, Math.min(t, e));
}
function Zs(o, t, e) {
  return (1 - e) * o + e * t;
}
function tn(o, t, e, i) {
  return Zs(o, t, 1 - Math.exp(-e * i));
}
function en(o, t) {
  return ((o % t) + t) % t;
}
var rn = class {
  constructor() {
    E(this, "isRunning", !1);
    E(this, "value", 0);
    E(this, "from", 0);
    E(this, "to", 0);
    E(this, "currentTime", 0);
    E(this, "lerp");
    E(this, "duration");
    E(this, "easing");
    E(this, "onUpdate");
  }
  advance(o) {
    var e;
    if (!this.isRunning) return;
    let t = !1;
    if (this.duration && this.easing) {
      this.currentTime += o;
      const i = Or(0, this.currentTime / this.duration, 1);
      t = i >= 1;
      const r = t ? 1 : this.easing(i);
      this.value = this.from + (this.to - this.from) * r;
    } else
      this.lerp
        ? ((this.value = tn(this.value, this.to, this.lerp * 60, o)),
          Math.round(this.value) === this.to &&
            ((this.value = this.to), (t = !0)))
        : ((this.value = this.to), (t = !0));
    t && this.stop(),
      (e = this.onUpdate) == null || e.call(this, this.value, t);
  }
  stop() {
    this.isRunning = !1;
  }
  fromTo(o, t, { lerp: e, duration: i, easing: r, onStart: s, onUpdate: n }) {
    (this.from = this.value = o),
      (this.to = t),
      (this.lerp = e),
      (this.duration = i),
      (this.easing = r),
      (this.currentTime = 0),
      (this.isRunning = !0),
      s == null || s(),
      (this.onUpdate = n);
  }
};
function sn(o, t) {
  let e;
  return function (...i) {
    let r = this;
    clearTimeout(e),
      (e = setTimeout(() => {
        (e = void 0), o.apply(r, i);
      }, t));
  };
}
var nn = class {
    constructor(o, t, { autoResize: e = !0, debounce: i = 250 } = {}) {
      E(this, "width", 0);
      E(this, "height", 0);
      E(this, "scrollHeight", 0);
      E(this, "scrollWidth", 0);
      E(this, "debouncedResize");
      E(this, "wrapperResizeObserver");
      E(this, "contentResizeObserver");
      E(this, "resize", () => {
        this.onWrapperResize(), this.onContentResize();
      });
      E(this, "onWrapperResize", () => {
        this.wrapper instanceof Window
          ? ((this.width = window.innerWidth),
            (this.height = window.innerHeight))
          : ((this.width = this.wrapper.clientWidth),
            (this.height = this.wrapper.clientHeight));
      });
      E(this, "onContentResize", () => {
        this.wrapper instanceof Window
          ? ((this.scrollHeight = this.content.scrollHeight),
            (this.scrollWidth = this.content.scrollWidth))
          : ((this.scrollHeight = this.wrapper.scrollHeight),
            (this.scrollWidth = this.wrapper.scrollWidth));
      });
      (this.wrapper = o),
        (this.content = t),
        e &&
          ((this.debouncedResize = sn(this.resize, i)),
          this.wrapper instanceof Window
            ? window.addEventListener("resize", this.debouncedResize, !1)
            : ((this.wrapperResizeObserver = new ResizeObserver(
                this.debouncedResize
              )),
              this.wrapperResizeObserver.observe(this.wrapper)),
          (this.contentResizeObserver = new ResizeObserver(
            this.debouncedResize
          )),
          this.contentResizeObserver.observe(this.content)),
        this.resize();
    }
    destroy() {
      var o, t;
      (o = this.wrapperResizeObserver) == null || o.disconnect(),
        (t = this.contentResizeObserver) == null || t.disconnect(),
        this.wrapper === window &&
          this.debouncedResize &&
          window.removeEventListener("resize", this.debouncedResize, !1);
    }
    get limit() {
      return {
        x: this.scrollWidth - this.width,
        y: this.scrollHeight - this.height
      };
    }
  },
  Ar = class {
    constructor() {
      E(this, "events", {});
    }
    emit(o, ...t) {
      var i;
      let e = this.events[o] || [];
      for (let r = 0, s = e.length; r < s; r++)
        (i = e[r]) == null || i.call(e, ...t);
    }
    on(o, t) {
      var e;
      return (
        ((e = this.events[o]) != null && e.push(t)) || (this.events[o] = [t]),
        () => {
          var i;
          this.events[o] =
            (i = this.events[o]) == null ? void 0 : i.filter((r) => t !== r);
        }
      );
    }
    off(o, t) {
      var e;
      this.events[o] =
        (e = this.events[o]) == null ? void 0 : e.filter((i) => t !== i);
    }
    destroy() {
      this.events = {};
    }
  },
  Ki = 100 / 6,
  St = { passive: !1 },
  on = class {
    constructor(o, t = { wheelMultiplier: 1, touchMultiplier: 1 }) {
      E(this, "touchStart", { x: 0, y: 0 });
      E(this, "lastDelta", { x: 0, y: 0 });
      E(this, "window", { width: 0, height: 0 });
      E(this, "emitter", new Ar());
      E(this, "onTouchStart", (o) => {
        const { clientX: t, clientY: e } = o.targetTouches
          ? o.targetTouches[0]
          : o;
        (this.touchStart.x = t),
          (this.touchStart.y = e),
          (this.lastDelta = { x: 0, y: 0 }),
          this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: o });
      });
      E(this, "onTouchMove", (o) => {
        const { clientX: t, clientY: e } = o.targetTouches
            ? o.targetTouches[0]
            : o,
          i = -(t - this.touchStart.x) * this.options.touchMultiplier,
          r = -(e - this.touchStart.y) * this.options.touchMultiplier;
        (this.touchStart.x = t),
          (this.touchStart.y = e),
          (this.lastDelta = { x: i, y: r }),
          this.emitter.emit("scroll", { deltaX: i, deltaY: r, event: o });
      });
      E(this, "onTouchEnd", (o) => {
        this.emitter.emit("scroll", {
          deltaX: this.lastDelta.x,
          deltaY: this.lastDelta.y,
          event: o
        });
      });
      E(this, "onWheel", (o) => {
        let { deltaX: t, deltaY: e, deltaMode: i } = o;
        const r = i === 1 ? Ki : i === 2 ? this.window.width : 1,
          s = i === 1 ? Ki : i === 2 ? this.window.height : 1;
        (t *= r),
          (e *= s),
          (t *= this.options.wheelMultiplier),
          (e *= this.options.wheelMultiplier),
          this.emitter.emit("scroll", { deltaX: t, deltaY: e, event: o });
      });
      E(this, "onWindowResize", () => {
        this.window = { width: window.innerWidth, height: window.innerHeight };
      });
      (this.element = o),
        (this.options = t),
        window.addEventListener("resize", this.onWindowResize, !1),
        this.onWindowResize(),
        this.element.addEventListener("wheel", this.onWheel, St),
        this.element.addEventListener("touchstart", this.onTouchStart, St),
        this.element.addEventListener("touchmove", this.onTouchMove, St),
        this.element.addEventListener("touchend", this.onTouchEnd, St);
    }
    on(o, t) {
      return this.emitter.on(o, t);
    }
    destroy() {
      this.emitter.destroy(),
        window.removeEventListener("resize", this.onWindowResize, !1),
        this.element.removeEventListener("wheel", this.onWheel, St),
        this.element.removeEventListener("touchstart", this.onTouchStart, St),
        this.element.removeEventListener("touchmove", this.onTouchMove, St),
        this.element.removeEventListener("touchend", this.onTouchEnd, St);
    }
  },
  Ji = (o) => Math.min(1, 1.001 - Math.pow(2, -10 * o)),
  an = class {
    constructor({
      wrapper: o = window,
      content: t = document.documentElement,
      eventsTarget: e = o,
      smoothWheel: i = !0,
      syncTouch: r = !1,
      syncTouchLerp: s = 0.075,
      touchInertiaExponent: n = 1.7,
      duration: a,
      easing: l,
      lerp: h = 0.1,
      infinite: c = !1,
      orientation: u = "vertical",
      gestureOrientation: d = u === "horizontal" ? "both" : "vertical",
      touchMultiplier: p = 1,
      wheelMultiplier: _ = 1,
      autoResize: f = !0,
      prevent: m,
      virtualScroll: v,
      overscroll: g = !0,
      autoRaf: y = !1,
      anchors: w = !1,
      autoToggle: x = !1,
      allowNestedScroll: b = !1,
      __experimental__naiveDimensions: T = !1
    } = {}) {
      E(this, "_isScrolling", !1);
      E(this, "_isStopped", !1);
      E(this, "_isLocked", !1);
      E(this, "_preventNextNativeScrollEvent", !1);
      E(this, "_resetVelocityTimeout", null);
      E(this, "__rafID", null);
      E(this, "isTouching");
      E(this, "time", 0);
      E(this, "userData", {});
      E(this, "lastVelocity", 0);
      E(this, "velocity", 0);
      E(this, "direction", 0);
      E(this, "options");
      E(this, "targetScroll");
      E(this, "animatedScroll");
      E(this, "animate", new rn());
      E(this, "emitter", new Ar());
      E(this, "dimensions");
      E(this, "virtualScroll");
      E(this, "onScrollEnd", (o) => {
        o instanceof CustomEvent ||
          ((this.isScrolling === "smooth" || this.isScrolling === !1) &&
            o.stopPropagation());
      });
      E(this, "dispatchScrollendEvent", () => {
        this.options.wrapper.dispatchEvent(
          new CustomEvent("scrollend", {
            bubbles: this.options.wrapper === window,
            detail: { lenisScrollEnd: !0 }
          })
        );
      });
      E(this, "onTransitionEnd", (o) => {
        if (o.propertyName.includes("overflow")) {
          const t = this.isHorizontal ? "overflow-x" : "overflow-y",
            e = getComputedStyle(this.rootElement)[t];
          ["hidden", "clip"].includes(e)
            ? this.internalStop()
            : this.internalStart();
        }
      });
      E(this, "onClick", (o) => {
        const e = o.composedPath().find((i) => {
          var r, s, n;
          return (
            i instanceof HTMLAnchorElement &&
            (((r = i.getAttribute("href")) == null
              ? void 0
              : r.startsWith("#")) ||
              ((s = i.getAttribute("href")) == null
                ? void 0
                : s.startsWith("/#")) ||
              ((n = i.getAttribute("href")) == null
                ? void 0
                : n.startsWith("./#")))
          );
        });
        if (e) {
          const i = e.getAttribute("href");
          if (i) {
            const r =
              typeof this.options.anchors == "object" && this.options.anchors
                ? this.options.anchors
                : void 0;
            let s = `#${i.split("#")[1]}`;
            ["#", "/#", "./#", "#top", "/#top", "./#top"].includes(i) &&
              (s = 0),
              this.scrollTo(s, r);
          }
        }
      });
      E(this, "onPointerDown", (o) => {
        o.button === 1 && this.reset();
      });
      E(this, "onVirtualScroll", (o) => {
        if (
          typeof this.options.virtualScroll == "function" &&
          this.options.virtualScroll(o) === !1
        )
          return;
        const { deltaX: t, deltaY: e, event: i } = o;
        if (
          (this.emitter.emit("virtual-scroll", {
            deltaX: t,
            deltaY: e,
            event: i
          }),
          i.ctrlKey || i.lenisStopPropagation)
        )
          return;
        const r = i.type.includes("touch"),
          s = i.type.includes("wheel");
        this.isTouching = i.type === "touchstart" || i.type === "touchmove";
        const n = t === 0 && e === 0;
        if (
          this.options.syncTouch &&
          r &&
          i.type === "touchstart" &&
          n &&
          !this.isStopped &&
          !this.isLocked
        ) {
          this.reset();
          return;
        }
        const l =
          (this.options.gestureOrientation === "vertical" && e === 0) ||
          (this.options.gestureOrientation === "horizontal" && t === 0);
        if (n || l) return;
        let h = i.composedPath();
        h = h.slice(0, h.indexOf(this.rootElement));
        const c = this.options.prevent;
        if (
          h.find((m) => {
            var v, g, y;
            return (
              m instanceof HTMLElement &&
              ((typeof c == "function" && (c == null ? void 0 : c(m))) ||
                ((v = m.hasAttribute) == null
                  ? void 0
                  : v.call(m, "data-lenis-prevent")) ||
                (r &&
                  ((g = m.hasAttribute) == null
                    ? void 0
                    : g.call(m, "data-lenis-prevent-touch"))) ||
                (s &&
                  ((y = m.hasAttribute) == null
                    ? void 0
                    : y.call(m, "data-lenis-prevent-wheel"))) ||
                (this.options.allowNestedScroll &&
                  this.checkNestedScroll(m, { deltaX: t, deltaY: e })))
            );
          })
        )
          return;
        if (this.isStopped || this.isLocked) {
          i.cancelable && i.preventDefault();
          return;
        }
        if (
          !((this.options.syncTouch && r) || (this.options.smoothWheel && s))
        ) {
          (this.isScrolling = "native"),
            this.animate.stop(),
            (i.lenisStopPropagation = !0);
          return;
        }
        let d = e;
        this.options.gestureOrientation === "both"
          ? (d = Math.abs(e) > Math.abs(t) ? e : t)
          : this.options.gestureOrientation === "horizontal" && (d = t),
          (!this.options.overscroll ||
            this.options.infinite ||
            (this.options.wrapper !== window &&
              this.limit > 0 &&
              ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                (this.animatedScroll === 0 && e > 0) ||
                (this.animatedScroll === this.limit && e < 0)))) &&
            (i.lenisStopPropagation = !0),
          i.cancelable && i.preventDefault();
        const p = r && this.options.syncTouch,
          f = r && i.type === "touchend";
        f &&
          (d =
            Math.sign(this.velocity) *
            Math.pow(
              Math.abs(this.velocity),
              this.options.touchInertiaExponent
            )),
          this.scrollTo(this.targetScroll + d, {
            programmatic: !1,
            ...(p
              ? { lerp: f ? this.options.syncTouchLerp : 1 }
              : {
                  lerp: this.options.lerp,
                  duration: this.options.duration,
                  easing: this.options.easing
                })
          });
      });
      E(this, "onNativeScroll", () => {
        if (
          (this._resetVelocityTimeout !== null &&
            (clearTimeout(this._resetVelocityTimeout),
            (this._resetVelocityTimeout = null)),
          this._preventNextNativeScrollEvent)
        ) {
          this._preventNextNativeScrollEvent = !1;
          return;
        }
        if (this.isScrolling === !1 || this.isScrolling === "native") {
          const o = this.animatedScroll;
          (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity),
            (this.velocity = this.animatedScroll - o),
            (this.direction = Math.sign(this.animatedScroll - o)),
            this.isStopped || (this.isScrolling = "native"),
            this.emit(),
            this.velocity !== 0 &&
              (this._resetVelocityTimeout = setTimeout(() => {
                (this.lastVelocity = this.velocity),
                  (this.velocity = 0),
                  (this.isScrolling = !1),
                  this.emit();
              }, 400));
        }
      });
      E(this, "raf", (o) => {
        const t = o - (this.time || o);
        (this.time = o),
          this.animate.advance(t * 0.001),
          this.options.autoRaf &&
            (this.__rafID = requestAnimationFrame(this.raf));
      });
      (window.lenisVersion = $s),
        (!o || o === document.documentElement) && (o = window),
        typeof a == "number" && typeof l != "function"
          ? (l = Ji)
          : typeof l == "function" && typeof a != "number" && (a = 1),
        (this.options = {
          wrapper: o,
          content: t,
          eventsTarget: e,
          smoothWheel: i,
          syncTouch: r,
          syncTouchLerp: s,
          touchInertiaExponent: n,
          duration: a,
          easing: l,
          lerp: h,
          infinite: c,
          gestureOrientation: d,
          orientation: u,
          touchMultiplier: p,
          wheelMultiplier: _,
          autoResize: f,
          prevent: m,
          virtualScroll: v,
          overscroll: g,
          autoRaf: y,
          anchors: w,
          autoToggle: x,
          allowNestedScroll: b,
          __experimental__naiveDimensions: T
        }),
        (this.dimensions = new nn(o, t, { autoResize: f })),
        this.updateClassName(),
        (this.targetScroll = this.animatedScroll = this.actualScroll),
        this.options.wrapper.addEventListener(
          "scroll",
          this.onNativeScroll,
          !1
        ),
        this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
          capture: !0
        }),
        this.options.anchors &&
          this.options.wrapper === window &&
          this.options.wrapper.addEventListener("click", this.onClick, !1),
        this.options.wrapper.addEventListener(
          "pointerdown",
          this.onPointerDown,
          !1
        ),
        (this.virtualScroll = new on(e, {
          touchMultiplier: p,
          wheelMultiplier: _
        })),
        this.virtualScroll.on("scroll", this.onVirtualScroll),
        this.options.autoToggle &&
          this.rootElement.addEventListener(
            "transitionend",
            this.onTransitionEnd,
            { passive: !0 }
          ),
        this.options.autoRaf &&
          (this.__rafID = requestAnimationFrame(this.raf));
    }
    destroy() {
      this.emitter.destroy(),
        this.options.wrapper.removeEventListener(
          "scroll",
          this.onNativeScroll,
          !1
        ),
        this.options.wrapper.removeEventListener(
          "scrollend",
          this.onScrollEnd,
          { capture: !0 }
        ),
        this.options.wrapper.removeEventListener(
          "pointerdown",
          this.onPointerDown,
          !1
        ),
        this.options.anchors &&
          this.options.wrapper === window &&
          this.options.wrapper.removeEventListener("click", this.onClick, !1),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName(),
        this.__rafID && cancelAnimationFrame(this.__rafID);
    }
    on(o, t) {
      return this.emitter.on(o, t);
    }
    off(o, t) {
      return this.emitter.off(o, t);
    }
    setScroll(o) {
      this.isHorizontal
        ? this.options.wrapper.scrollTo({ left: o, behavior: "instant" })
        : this.options.wrapper.scrollTo({ top: o, behavior: "instant" });
    }
    resize() {
      this.dimensions.resize(),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        this.emit();
    }
    emit() {
      this.emitter.emit("scroll", this);
    }
    reset() {
      (this.isLocked = !1),
        (this.isScrolling = !1),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity = 0),
        this.animate.stop();
    }
    start() {
      if (this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.removeProperty("overflow");
          return;
        }
        this.internalStart();
      }
    }
    internalStart() {
      this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
    }
    stop() {
      if (!this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.setProperty("overflow", "clip");
          return;
        }
        this.internalStop();
      }
    }
    internalStop() {
      this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
    }
    scrollTo(
      o,
      {
        offset: t = 0,
        immediate: e = !1,
        lock: i = !1,
        duration: r = this.options.duration,
        easing: s = this.options.easing,
        lerp: n = this.options.lerp,
        onStart: a,
        onComplete: l,
        force: h = !1,
        programmatic: c = !0,
        userData: u
      } = {}
    ) {
      if (!((this.isStopped || this.isLocked) && !h)) {
        if (typeof o == "string" && ["top", "left", "start"].includes(o)) o = 0;
        else if (typeof o == "string" && ["bottom", "right", "end"].includes(o))
          o = this.limit;
        else {
          let d;
          if (
            (typeof o == "string"
              ? (d = document.querySelector(o))
              : o instanceof HTMLElement && o != null && o.nodeType && (d = o),
            d)
          ) {
            if (this.options.wrapper !== window) {
              const _ = this.rootElement.getBoundingClientRect();
              t -= this.isHorizontal ? _.left : _.top;
            }
            const p = d.getBoundingClientRect();
            o = (this.isHorizontal ? p.left : p.top) + this.animatedScroll;
          }
        }
        if (typeof o == "number") {
          if (((o += t), (o = Math.round(o)), this.options.infinite)) {
            if (c) {
              this.targetScroll = this.animatedScroll = this.scroll;
              const d = o - this.animatedScroll;
              d > this.limit / 2
                ? (o = o - this.limit)
                : d < -this.limit / 2 && (o = o + this.limit);
            }
          } else o = Or(0, o, this.limit);
          if (o === this.targetScroll) {
            a == null || a(this), l == null || l(this);
            return;
          }
          if (((this.userData = u ?? {}), e)) {
            (this.animatedScroll = this.targetScroll = o),
              this.setScroll(this.scroll),
              this.reset(),
              this.preventNextNativeScrollEvent(),
              this.emit(),
              l == null || l(this),
              (this.userData = {}),
              requestAnimationFrame(() => {
                this.dispatchScrollendEvent();
              });
            return;
          }
          c || (this.targetScroll = o),
            typeof r == "number" && typeof s != "function"
              ? (s = Ji)
              : typeof s == "function" && typeof r != "number" && (r = 1),
            this.animate.fromTo(this.animatedScroll, o, {
              duration: r,
              easing: s,
              lerp: n,
              onStart: () => {
                i && (this.isLocked = !0),
                  (this.isScrolling = "smooth"),
                  a == null || a(this);
              },
              onUpdate: (d, p) => {
                (this.isScrolling = "smooth"),
                  (this.lastVelocity = this.velocity),
                  (this.velocity = d - this.animatedScroll),
                  (this.direction = Math.sign(this.velocity)),
                  (this.animatedScroll = d),
                  this.setScroll(this.scroll),
                  c && (this.targetScroll = d),
                  p || this.emit(),
                  p &&
                    (this.reset(),
                    this.emit(),
                    l == null || l(this),
                    (this.userData = {}),
                    requestAnimationFrame(() => {
                      this.dispatchScrollendEvent();
                    }),
                    this.preventNextNativeScrollEvent());
              }
            });
        }
      }
    }
    preventNextNativeScrollEvent() {
      (this._preventNextNativeScrollEvent = !0),
        requestAnimationFrame(() => {
          this._preventNextNativeScrollEvent = !1;
        });
    }
    checkNestedScroll(o, { deltaX: t, deltaY: e }) {
      const i = Date.now(),
        r = o._lenis ?? (o._lenis = {});
      let s, n, a, l, h, c, u, d;
      const p = this.options.gestureOrientation;
      if (i - (r.time ?? 0) > 2e3) {
        r.time = Date.now();
        const x = window.getComputedStyle(o);
        r.computedStyle = x;
        const b = x.overflowX,
          T = x.overflowY;
        if (
          ((s = ["auto", "overlay", "scroll"].includes(b)),
          (n = ["auto", "overlay", "scroll"].includes(T)),
          (r.hasOverflowX = s),
          (r.hasOverflowY = n),
          (!s && !n) || (p === "vertical" && !n) || (p === "horizontal" && !s))
        )
          return !1;
        (h = o.scrollWidth),
          (c = o.scrollHeight),
          (u = o.clientWidth),
          (d = o.clientHeight),
          (a = h > u),
          (l = c > d),
          (r.isScrollableX = a),
          (r.isScrollableY = l),
          (r.scrollWidth = h),
          (r.scrollHeight = c),
          (r.clientWidth = u),
          (r.clientHeight = d);
      } else
        (a = r.isScrollableX),
          (l = r.isScrollableY),
          (s = r.hasOverflowX),
          (n = r.hasOverflowY),
          (h = r.scrollWidth),
          (c = r.scrollHeight),
          (u = r.clientWidth),
          (d = r.clientHeight);
      if (
        (!s && !n) ||
        (!a && !l) ||
        (p === "vertical" && (!n || !l)) ||
        (p === "horizontal" && (!s || !a))
      )
        return !1;
      let _;
      if (p === "horizontal") _ = "x";
      else if (p === "vertical") _ = "y";
      else {
        const x = t !== 0,
          b = e !== 0;
        x && s && a && (_ = "x"), b && n && l && (_ = "y");
      }
      if (!_) return !1;
      let f, m, v, g, y;
      if (_ === "x") (f = o.scrollLeft), (m = h - u), (v = t), (g = s), (y = a);
      else if (_ === "y")
        (f = o.scrollTop), (m = c - d), (v = e), (g = n), (y = l);
      else return !1;
      return (v > 0 ? f < m : f > 0) && g && y;
    }
    get rootElement() {
      return this.options.wrapper === window
        ? document.documentElement
        : this.options.wrapper;
    }
    get limit() {
      return this.options.__experimental__naiveDimensions
        ? this.isHorizontal
          ? this.rootElement.scrollWidth - this.rootElement.clientWidth
          : this.rootElement.scrollHeight - this.rootElement.clientHeight
        : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
    }
    get isHorizontal() {
      return this.options.orientation === "horizontal";
    }
    get actualScroll() {
      const o = this.options.wrapper;
      return this.isHorizontal
        ? o.scrollX ?? o.scrollLeft
        : o.scrollY ?? o.scrollTop;
    }
    get scroll() {
      return this.options.infinite
        ? en(this.animatedScroll, this.limit)
        : this.animatedScroll;
    }
    get progress() {
      return this.limit === 0 ? 1 : this.scroll / this.limit;
    }
    get isScrolling() {
      return this._isScrolling;
    }
    set isScrolling(o) {
      this._isScrolling !== o &&
        ((this._isScrolling = o), this.updateClassName());
    }
    get isStopped() {
      return this._isStopped;
    }
    set isStopped(o) {
      this._isStopped !== o && ((this._isStopped = o), this.updateClassName());
    }
    get isLocked() {
      return this._isLocked;
    }
    set isLocked(o) {
      this._isLocked !== o && ((this._isLocked = o), this.updateClassName());
    }
    get isSmooth() {
      return this.isScrolling === "smooth";
    }
    get className() {
      let o = "lenis";
      return (
        this.options.autoToggle && (o += " lenis-autoToggle"),
        this.isStopped && (o += " lenis-stopped"),
        this.isLocked && (o += " lenis-locked"),
        this.isScrolling && (o += " lenis-scrolling"),
        this.isScrolling === "smooth" && (o += " lenis-smooth"),
        o
      );
    }
    updateClassName() {
      this.cleanUpClassName(),
        (this.rootElement.className =
          `${this.rootElement.className} ${this.className}`.trim());
    }
    cleanUpClassName() {
      this.rootElement.className = this.rootElement.className
        .replace(/lenis(-\w+)?/g, "")
        .trim();
    }
  };
function vt(o) {
  if (o === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return o;
}
function Cr(o, t) {
  (o.prototype = Object.create(t.prototype)),
    (o.prototype.constructor = o),
    (o.__proto__ = t);
}
/*!
 * GSAP 3.13.0
 * https://gsap.com
 *
 * @license Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var st = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: { lineHeight: "" }
  },
  ee = { duration: 0.5, overwrite: !1, delay: 0 },
  xi,
  q,
  z,
  lt = 1e8,
  C = 1 / lt,
  ni = Math.PI * 2,
  ln = ni / 4,
  hn = 0,
  kr = Math.sqrt,
  cn = Math.cos,
  un = Math.sin,
  V = function (t) {
    return typeof t == "string";
  },
  I = function (t) {
    return typeof t == "function";
  },
  xt = function (t) {
    return typeof t == "number";
  },
  wi = function (t) {
    return typeof t > "u";
  },
  _t = function (t) {
    return typeof t == "object";
  },
  K = function (t) {
    return t !== !1;
  },
  Si = function () {
    return typeof window < "u";
  },
  Ee = function (t) {
    return I(t) || V(t);
  },
  Rr =
    (typeof ArrayBuffer == "function" && ArrayBuffer.isView) || function () {},
  j = Array.isArray,
  oi = /(?:-?\.?\d|\.)+/gi,
  Dr = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
  Kt = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
  qe = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
  zr = /[+-]=-?[.\d]+/,
  Lr = /[^,'"\[\]\s]+/gi,
  fn = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
  L,
  ft,
  ai,
  bi,
  nt = {},
  ke = {},
  Fr,
  Ir = function (t) {
    return (ke = ie(t, nt)) && tt;
  },
  Ti = function (t, e) {
    return console.warn(
      "Invalid property",
      t,
      "set to",
      e,
      "Missing plugin? gsap.registerPlugin()"
    );
  },
  ge = function (t, e) {
    return !e && console.warn(t);
  },
  Nr = function (t, e) {
    return (t && (nt[t] = e) && ke && (ke[t] = e)) || nt;
  },
  ve = function () {
    return 0;
  },
  dn = { suppressEvents: !0, isStart: !0, kill: !1 },
  Pe = { suppressEvents: !0, kill: !1 },
  pn = { suppressEvents: !0 },
  Mi = {},
  Et = [],
  li = {},
  Br,
  et = {},
  Ge = {},
  $i = 30,
  Oe = [],
  Ei = "",
  Pi = function (t) {
    var e = t[0],
      i,
      r;
    if ((_t(e) || I(e) || (t = [t]), !(i = (e._gsap || {}).harness))) {
      for (r = Oe.length; r-- && !Oe[r].targetTest(e); );
      i = Oe[r];
    }
    for (r = t.length; r--; )
      (t[r] && (t[r]._gsap || (t[r]._gsap = new hs(t[r], i)))) ||
        t.splice(r, 1);
    return t;
  },
  Yt = function (t) {
    return t._gsap || Pi(ht(t))[0]._gsap;
  },
  Ur = function (t, e, i) {
    return (i = t[e]) && I(i)
      ? t[e]()
      : (wi(i) && t.getAttribute && t.getAttribute(e)) || i;
  },
  J = function (t, e) {
    return (t = t.split(",")).forEach(e) || t;
  },
  N = function (t) {
    return Math.round(t * 1e5) / 1e5 || 0;
  },
  Y = function (t) {
    return Math.round(t * 1e7) / 1e7 || 0;
  },
  $t = function (t, e) {
    var i = e.charAt(0),
      r = parseFloat(e.substr(2));
    return (
      (t = parseFloat(t)),
      i === "+" ? t + r : i === "-" ? t - r : i === "*" ? t * r : t / r
    );
  },
  _n = function (t, e) {
    for (var i = e.length, r = 0; t.indexOf(e[r]) < 0 && ++r < i; );
    return r < i;
  },
  Re = function () {
    var t = Et.length,
      e = Et.slice(0),
      i,
      r;
    for (li = {}, Et.length = 0, i = 0; i < t; i++)
      (r = e[i]),
        r && r._lazy && (r.render(r._lazy[0], r._lazy[1], !0)._lazy = 0);
  },
  Oi = function (t) {
    return !!(t._initted || t._startAt || t.add);
  },
  Yr = function (t, e, i, r) {
    Et.length && !q && Re(),
      t.render(e, i, !!(q && e < 0 && Oi(t))),
      Et.length && !q && Re();
  },
  Xr = function (t) {
    var e = parseFloat(t);
    return (e || e === 0) && (t + "").match(Lr).length < 2
      ? e
      : V(t)
      ? t.trim()
      : t;
  },
  Wr = function (t) {
    return t;
  },
  ot = function (t, e) {
    for (var i in e) i in t || (t[i] = e[i]);
    return t;
  },
  mn = function (t) {
    return function (e, i) {
      for (var r in i)
        r in e || (r === "duration" && t) || r === "ease" || (e[r] = i[r]);
    };
  },
  ie = function (t, e) {
    for (var i in e) t[i] = e[i];
    return t;
  },
  Zi = function o(t, e) {
    for (var i in e)
      i !== "__proto__" &&
        i !== "constructor" &&
        i !== "prototype" &&
        (t[i] = _t(e[i]) ? o(t[i] || (t[i] = {}), e[i]) : e[i]);
    return t;
  },
  De = function (t, e) {
    var i = {},
      r;
    for (r in t) r in e || (i[r] = t[r]);
    return i;
  },
  pe = function (t) {
    var e = t.parent || L,
      i = t.keyframes ? mn(j(t.keyframes)) : ot;
    if (K(t.inherit))
      for (; e; ) i(t, e.vars.defaults), (e = e.parent || e._dp);
    return t;
  },
  gn = function (t, e) {
    for (var i = t.length, r = i === e.length; r && i-- && t[i] === e[i]; );
    return i < 0;
  },
  Vr = function (t, e, i, r, s) {
    var n = t[r],
      a;
    if (s) for (a = e[s]; n && n[s] > a; ) n = n._prev;
    return (
      n ? ((e._next = n._next), (n._next = e)) : ((e._next = t[i]), (t[i] = e)),
      e._next ? (e._next._prev = e) : (t[r] = e),
      (e._prev = n),
      (e.parent = e._dp = t),
      e
    );
  },
  Ne = function (t, e, i, r) {
    i === void 0 && (i = "_first"), r === void 0 && (r = "_last");
    var s = e._prev,
      n = e._next;
    s ? (s._next = n) : t[i] === e && (t[i] = n),
      n ? (n._prev = s) : t[r] === e && (t[r] = s),
      (e._next = e._prev = e.parent = null);
  },
  Ot = function (t, e) {
    t.parent &&
      (!e || t.parent.autoRemoveChildren) &&
      t.parent.remove &&
      t.parent.remove(t),
      (t._act = 0);
  },
  Xt = function (t, e) {
    if (t && (!e || e._end > t._dur || e._start < 0))
      for (var i = t; i; ) (i._dirty = 1), (i = i.parent);
    return t;
  },
  vn = function (t) {
    for (var e = t.parent; e && e.parent; )
      (e._dirty = 1), e.totalDuration(), (e = e.parent);
    return t;
  },
  hi = function (t, e, i, r) {
    return (
      t._startAt &&
      (q
        ? t._startAt.revert(Pe)
        : (t.vars.immediateRender && !t.vars.autoRevert) ||
          t._startAt.render(e, !0, r))
    );
  },
  yn = function o(t) {
    return !t || (t._ts && o(t.parent));
  },
  tr = function (t) {
    return t._repeat ? re(t._tTime, (t = t.duration() + t._rDelay)) * t : 0;
  },
  re = function (t, e) {
    var i = Math.floor((t = Y(t / e)));
    return t && i === t ? i - 1 : i;
  },
  ze = function (t, e) {
    return (
      (t - e._start) * e._ts +
      (e._ts >= 0 ? 0 : e._dirty ? e.totalDuration() : e._tDur)
    );
  },
  Be = function (t) {
    return (t._end = Y(
      t._start + (t._tDur / Math.abs(t._ts || t._rts || C) || 0)
    ));
  },
  Ue = function (t, e) {
    var i = t._dp;
    return (
      i &&
        i.smoothChildTiming &&
        t._ts &&
        ((t._start = Y(
          i._time -
            (t._ts > 0
              ? e / t._ts
              : ((t._dirty ? t.totalDuration() : t._tDur) - e) / -t._ts)
        )),
        Be(t),
        i._dirty || Xt(i, t)),
      t
    );
  },
  Hr = function (t, e) {
    var i;
    if (
      ((e._time ||
        (!e._dur && e._initted) ||
        (e._start < t._time && (e._dur || !e.add))) &&
        ((i = ze(t.rawTime(), e)),
        (!e._dur || Te(0, e.totalDuration(), i) - e._tTime > C) &&
          e.render(i, !0)),
      Xt(t, e)._dp && t._initted && t._time >= t._dur && t._ts)
    ) {
      if (t._dur < t.duration())
        for (i = t; i._dp; )
          i.rawTime() >= 0 && i.totalTime(i._tTime), (i = i._dp);
      t._zTime = -C;
    }
  },
  dt = function (t, e, i, r) {
    return (
      e.parent && Ot(e),
      (e._start = Y(
        (xt(i) ? i : i || t !== L ? at(t, i, e) : t._time) + e._delay
      )),
      (e._end = Y(
        e._start + (e.totalDuration() / Math.abs(e.timeScale()) || 0)
      )),
      Vr(t, e, "_first", "_last", t._sort ? "_start" : 0),
      ci(e) || (t._recent = e),
      r || Hr(t, e),
      t._ts < 0 && Ue(t, t._tTime),
      t
    );
  },
  qr = function (t, e) {
    return (
      (nt.ScrollTrigger || Ti("scrollTrigger", e)) &&
      nt.ScrollTrigger.create(e, t)
    );
  },
  Gr = function (t, e, i, r, s) {
    if ((Ci(t, e, s), !t._initted)) return 1;
    if (
      !i &&
      t._pt &&
      !q &&
      ((t._dur && t.vars.lazy !== !1) || (!t._dur && t.vars.lazy)) &&
      Br !== it.frame
    )
      return Et.push(t), (t._lazy = [s, r]), 1;
  },
  xn = function o(t) {
    var e = t.parent;
    return e && e._ts && e._initted && !e._lock && (e.rawTime() < 0 || o(e));
  },
  ci = function (t) {
    var e = t.data;
    return e === "isFromStart" || e === "isStart";
  },
  wn = function (t, e, i, r) {
    var s = t.ratio,
      n =
        e < 0 ||
        (!e &&
          ((!t._start && xn(t) && !(!t._initted && ci(t))) ||
            ((t._ts < 0 || t._dp._ts < 0) && !ci(t))))
          ? 0
          : 1,
      a = t._rDelay,
      l = 0,
      h,
      c,
      u;
    if (
      (a &&
        t._repeat &&
        ((l = Te(0, t._tDur, e)),
        (c = re(l, a)),
        t._yoyo && c & 1 && (n = 1 - n),
        c !== re(t._tTime, a) &&
          ((s = 1 - n), t.vars.repeatRefresh && t._initted && t.invalidate())),
      n !== s || q || r || t._zTime === C || (!e && t._zTime))
    ) {
      if (!t._initted && Gr(t, e, r, i, l)) return;
      for (
        u = t._zTime,
          t._zTime = e || (i ? C : 0),
          i || (i = e && !u),
          t.ratio = n,
          t._from && (n = 1 - n),
          t._time = 0,
          t._tTime = l,
          h = t._pt;
        h;

      )
        h.r(n, h.d), (h = h._next);
      e < 0 && hi(t, e, i, !0),
        t._onUpdate && !i && rt(t, "onUpdate"),
        l && t._repeat && !i && t.parent && rt(t, "onRepeat"),
        (e >= t._tDur || e < 0) &&
          t.ratio === n &&
          (n && Ot(t, 1),
          !i &&
            !q &&
            (rt(t, n ? "onComplete" : "onReverseComplete", !0),
            t._prom && t._prom()));
    } else t._zTime || (t._zTime = e);
  },
  Sn = function (t, e, i) {
    var r;
    if (i > e)
      for (r = t._first; r && r._start <= i; ) {
        if (r.data === "isPause" && r._start > e) return r;
        r = r._next;
      }
    else
      for (r = t._last; r && r._start >= i; ) {
        if (r.data === "isPause" && r._start < e) return r;
        r = r._prev;
      }
  },
  se = function (t, e, i, r) {
    var s = t._repeat,
      n = Y(e) || 0,
      a = t._tTime / t._tDur;
    return (
      a && !r && (t._time *= n / t._dur),
      (t._dur = n),
      (t._tDur = s ? (s < 0 ? 1e10 : Y(n * (s + 1) + t._rDelay * s)) : n),
      a > 0 && !r && Ue(t, (t._tTime = t._tDur * a)),
      t.parent && Be(t),
      i || Xt(t.parent, t),
      t
    );
  },
  er = function (t) {
    return t instanceof Q ? Xt(t) : se(t, t._dur);
  },
  bn = { _start: 0, endTime: ve, totalDuration: ve },
  at = function o(t, e, i) {
    var r = t.labels,
      s = t._recent || bn,
      n = t.duration() >= lt ? s.endTime(!1) : t._dur,
      a,
      l,
      h;
    return V(e) && (isNaN(e) || e in r)
      ? ((l = e.charAt(0)),
        (h = e.substr(-1) === "%"),
        (a = e.indexOf("=")),
        l === "<" || l === ">"
          ? (a >= 0 && (e = e.replace(/=/, "")),
            (l === "<" ? s._start : s.endTime(s._repeat >= 0)) +
              (parseFloat(e.substr(1)) || 0) *
                (h ? (a < 0 ? s : i).totalDuration() / 100 : 1))
          : a < 0
          ? (e in r || (r[e] = n), r[e])
          : ((l = parseFloat(e.charAt(a - 1) + e.substr(a + 1))),
            h && i && (l = (l / 100) * (j(i) ? i[0] : i).totalDuration()),
            a > 1 ? o(t, e.substr(0, a - 1), i) + l : n + l))
      : e == null
      ? n
      : +e;
  },
  _e = function (t, e, i) {
    var r = xt(e[1]),
      s = (r ? 2 : 1) + (t < 2 ? 0 : 1),
      n = e[s],
      a,
      l;
    if ((r && (n.duration = e[1]), (n.parent = i), t)) {
      for (a = n, l = i; l && !("immediateRender" in a); )
        (a = l.vars.defaults || {}), (l = K(l.vars.inherit) && l.parent);
      (n.immediateRender = K(a.immediateRender)),
        t < 2 ? (n.runBackwards = 1) : (n.startAt = e[s - 1]);
    }
    return new U(e[0], n, e[s + 1]);
  },
  Ct = function (t, e) {
    return t || t === 0 ? e(t) : e;
  },
  Te = function (t, e, i) {
    return i < t ? t : i > e ? e : i;
  },
  G = function (t, e) {
    return !V(t) || !(e = fn.exec(t)) ? "" : e[1];
  },
  Tn = function (t, e, i) {
    return Ct(i, function (r) {
      return Te(t, e, r);
    });
  },
  ui = [].slice,
  jr = function (t, e) {
    return (
      t &&
      _t(t) &&
      "length" in t &&
      ((!e && !t.length) || (t.length - 1 in t && _t(t[0]))) &&
      !t.nodeType &&
      t !== ft
    );
  },
  Mn = function (t, e, i) {
    return (
      i === void 0 && (i = []),
      t.forEach(function (r) {
        var s;
        return (V(r) && !e) || jr(r, 1)
          ? (s = i).push.apply(s, ht(r))
          : i.push(r);
      }) || i
    );
  },
  ht = function (t, e, i) {
    return z && !e && z.selector
      ? z.selector(t)
      : V(t) && !i && (ai || !ne())
      ? ui.call((e || bi).querySelectorAll(t), 0)
      : j(t)
      ? Mn(t, i)
      : jr(t)
      ? ui.call(t, 0)
      : t
      ? [t]
      : [];
  },
  fi = function (t) {
    return (
      (t = ht(t)[0] || ge("Invalid scope") || {}),
      function (e) {
        var i = t.current || t.nativeElement || t;
        return ht(
          e,
          i.querySelectorAll
            ? i
            : i === t
            ? ge("Invalid scope") || bi.createElement("div")
            : t
        );
      }
    );
  },
  Qr = function (t) {
    return t.sort(function () {
      return 0.5 - Math.random();
    });
  },
  Kr = function (t) {
    if (I(t)) return t;
    var e = _t(t) ? t : { each: t },
      i = Wt(e.ease),
      r = e.from || 0,
      s = parseFloat(e.base) || 0,
      n = {},
      a = r > 0 && r < 1,
      l = isNaN(r) || a,
      h = e.axis,
      c = r,
      u = r;
    return (
      V(r)
        ? (c = u = { center: 0.5, edges: 0.5, end: 1 }[r] || 0)
        : !a && l && ((c = r[0]), (u = r[1])),
      function (d, p, _) {
        var f = (_ || e).length,
          m = n[f],
          v,
          g,
          y,
          w,
          x,
          b,
          T,
          M,
          S;
        if (!m) {
          if (((S = e.grid === "auto" ? 0 : (e.grid || [1, lt])[1]), !S)) {
            for (
              T = -lt;
              T < (T = _[S++].getBoundingClientRect().left) && S < f;

            );
            S < f && S--;
          }
          for (
            m = n[f] = [],
              v = l ? Math.min(S, f) * c - 0.5 : r % S,
              g = S === lt ? 0 : l ? (f * u) / S - 0.5 : (r / S) | 0,
              T = 0,
              M = lt,
              b = 0;
            b < f;
            b++
          )
            (y = (b % S) - v),
              (w = g - ((b / S) | 0)),
              (m[b] = x = h ? Math.abs(h === "y" ? w : y) : kr(y * y + w * w)),
              x > T && (T = x),
              x < M && (M = x);
          r === "random" && Qr(m),
            (m.max = T - M),
            (m.min = M),
            (m.v = f =
              (parseFloat(e.amount) ||
                parseFloat(e.each) *
                  (S > f
                    ? f - 1
                    : h
                    ? h === "y"
                      ? f / S
                      : S
                    : Math.max(S, f / S)) ||
                0) * (r === "edges" ? -1 : 1)),
            (m.b = f < 0 ? s - f : s),
            (m.u = G(e.amount || e.each) || 0),
            (i = i && f < 0 ? os(i) : i);
        }
        return (
          (f = (m[d] - m.min) / m.max || 0), Y(m.b + (i ? i(f) : f) * m.v) + m.u
        );
      }
    );
  },
  di = function (t) {
    var e = Math.pow(10, ((t + "").split(".")[1] || "").length);
    return function (i) {
      var r = Y(Math.round(parseFloat(i) / t) * t * e);
      return (r - (r % 1)) / e + (xt(i) ? 0 : G(i));
    };
  },
  Jr = function (t, e) {
    var i = j(t),
      r,
      s;
    return (
      !i &&
        _t(t) &&
        ((r = i = t.radius || lt),
        t.values
          ? ((t = ht(t.values)), (s = !xt(t[0])) && (r *= r))
          : (t = di(t.increment))),
      Ct(
        e,
        i
          ? I(t)
            ? function (n) {
                return (s = t(n)), Math.abs(s - n) <= r ? s : n;
              }
            : function (n) {
                for (
                  var a = parseFloat(s ? n.x : n),
                    l = parseFloat(s ? n.y : 0),
                    h = lt,
                    c = 0,
                    u = t.length,
                    d,
                    p;
                  u--;

                )
                  s
                    ? ((d = t[u].x - a), (p = t[u].y - l), (d = d * d + p * p))
                    : (d = Math.abs(t[u] - a)),
                    d < h && ((h = d), (c = u));
                return (
                  (c = !r || h <= r ? t[c] : n),
                  s || c === n || xt(n) ? c : c + G(n)
                );
              }
          : di(t)
      )
    );
  },
  $r = function (t, e, i, r) {
    return Ct(j(t) ? !e : i === !0 ? !!(i = 0) : !r, function () {
      return j(t)
        ? t[~~(Math.random() * t.length)]
        : (i = i || 1e-5) &&
            (r = i < 1 ? Math.pow(10, (i + "").length - 2) : 1) &&
            Math.floor(
              Math.round((t - i / 2 + Math.random() * (e - t + i * 0.99)) / i) *
                i *
                r
            ) / r;
    });
  },
  En = function () {
    for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++)
      e[i] = arguments[i];
    return function (r) {
      return e.reduce(function (s, n) {
        return n(s);
      }, r);
    };
  },
  Pn = function (t, e) {
    return function (i) {
      return t(parseFloat(i)) + (e || G(i));
    };
  },
  On = function (t, e, i) {
    return ts(t, e, 0, 1, i);
  },
  Zr = function (t, e, i) {
    return Ct(i, function (r) {
      return t[~~e(r)];
    });
  },
  An = function o(t, e, i) {
    var r = e - t;
    return j(t)
      ? Zr(t, o(0, t.length), e)
      : Ct(i, function (s) {
          return ((r + ((s - t) % r)) % r) + t;
        });
  },
  Cn = function o(t, e, i) {
    var r = e - t,
      s = r * 2;
    return j(t)
      ? Zr(t, o(0, t.length - 1), e)
      : Ct(i, function (n) {
          return (n = (s + ((n - t) % s)) % s || 0), t + (n > r ? s - n : n);
        });
  },
  ye = function (t) {
    for (var e = 0, i = "", r, s, n, a; ~(r = t.indexOf("random(", e)); )
      (n = t.indexOf(")", r)),
        (a = t.charAt(r + 7) === "["),
        (s = t.substr(r + 7, n - r - 7).match(a ? Lr : oi)),
        (i +=
          t.substr(e, r - e) + $r(a ? s : +s[0], a ? 0 : +s[1], +s[2] || 1e-5)),
        (e = n + 1);
    return i + t.substr(e, t.length - e);
  },
  ts = function (t, e, i, r, s) {
    var n = e - t,
      a = r - i;
    return Ct(s, function (l) {
      return i + (((l - t) / n) * a || 0);
    });
  },
  kn = function o(t, e, i, r) {
    var s = isNaN(t + e)
      ? 0
      : function (p) {
          return (1 - p) * t + p * e;
        };
    if (!s) {
      var n = V(t),
        a = {},
        l,
        h,
        c,
        u,
        d;
      if ((i === !0 && (r = 1) && (i = null), n))
        (t = { p: t }), (e = { p: e });
      else if (j(t) && !j(e)) {
        for (c = [], u = t.length, d = u - 2, h = 1; h < u; h++)
          c.push(o(t[h - 1], t[h]));
        u--,
          (s = function (_) {
            _ *= u;
            var f = Math.min(d, ~~_);
            return c[f](_ - f);
          }),
          (i = e);
      } else r || (t = ie(j(t) ? [] : {}, t));
      if (!c) {
        for (l in e) Ai.call(a, t, l, "get", e[l]);
        s = function (_) {
          return Di(_, a) || (n ? t.p : t);
        };
      }
    }
    return Ct(i, s);
  },
  ir = function (t, e, i) {
    var r = t.labels,
      s = lt,
      n,
      a,
      l;
    for (n in r)
      (a = r[n] - e),
        a < 0 == !!i && a && s > (a = Math.abs(a)) && ((l = n), (s = a));
    return l;
  },
  rt = function (t, e, i) {
    var r = t.vars,
      s = r[e],
      n = z,
      a = t._ctx,
      l,
      h,
      c;
    if (s)
      return (
        (l = r[e + "Params"]),
        (h = r.callbackScope || t),
        i && Et.length && Re(),
        a && (z = a),
        (c = l ? s.apply(h, l) : s.call(h)),
        (z = n),
        c
      );
  },
  ce = function (t) {
    return (
      Ot(t),
      t.scrollTrigger && t.scrollTrigger.kill(!!q),
      t.progress() < 1 && rt(t, "onInterrupt"),
      t
    );
  },
  Jt,
  es = [],
  is = function (t) {
    if (t)
      if (((t = (!t.name && t.default) || t), Si() || t.headless)) {
        var e = t.name,
          i = I(t),
          r =
            e && !i && t.init
              ? function () {
                  this._props = [];
                }
              : t,
          s = {
            init: ve,
            render: Di,
            add: Ai,
            kill: Gn,
            modifier: qn,
            rawVars: 0
          },
          n = {
            targetTest: 0,
            get: 0,
            getSetter: Ri,
            aliases: {},
            register: 0
          };
        if ((ne(), t !== r)) {
          if (et[e]) return;
          ot(r, ot(De(t, s), n)),
            ie(r.prototype, ie(s, De(t, n))),
            (et[(r.prop = e)] = r),
            t.targetTest && (Oe.push(r), (Mi[e] = 1)),
            (e =
              (e === "css" ? "CSS" : e.charAt(0).toUpperCase() + e.substr(1)) +
              "Plugin");
        }
        Nr(e, r), t.register && t.register(tt, r, $);
      } else es.push(t);
  },
  A = 255,
  ue = {
    aqua: [0, A, A],
    lime: [0, A, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, A],
    navy: [0, 0, 128],
    white: [A, A, A],
    olive: [128, 128, 0],
    yellow: [A, A, 0],
    orange: [A, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [A, 0, 0],
    pink: [A, 192, 203],
    cyan: [0, A, A],
    transparent: [A, A, A, 0]
  },
  je = function (t, e, i) {
    return (
      (t += t < 0 ? 1 : t > 1 ? -1 : 0),
      ((t * 6 < 1
        ? e + (i - e) * t * 6
        : t < 0.5
        ? i
        : t * 3 < 2
        ? e + (i - e) * (2 / 3 - t) * 6
        : e) *
        A +
        0.5) |
        0
    );
  },
  rs = function (t, e, i) {
    var r = t ? (xt(t) ? [t >> 16, (t >> 8) & A, t & A] : 0) : ue.black,
      s,
      n,
      a,
      l,
      h,
      c,
      u,
      d,
      p,
      _;
    if (!r) {
      if ((t.substr(-1) === "," && (t = t.substr(0, t.length - 1)), ue[t]))
        r = ue[t];
      else if (t.charAt(0) === "#") {
        if (
          (t.length < 6 &&
            ((s = t.charAt(1)),
            (n = t.charAt(2)),
            (a = t.charAt(3)),
            (t =
              "#" +
              s +
              s +
              n +
              n +
              a +
              a +
              (t.length === 5 ? t.charAt(4) + t.charAt(4) : ""))),
          t.length === 9)
        )
          return (
            (r = parseInt(t.substr(1, 6), 16)),
            [r >> 16, (r >> 8) & A, r & A, parseInt(t.substr(7), 16) / 255]
          );
        (t = parseInt(t.substr(1), 16)), (r = [t >> 16, (t >> 8) & A, t & A]);
      } else if (t.substr(0, 3) === "hsl") {
        if (((r = _ = t.match(oi)), !e))
          (l = (+r[0] % 360) / 360),
            (h = +r[1] / 100),
            (c = +r[2] / 100),
            (n = c <= 0.5 ? c * (h + 1) : c + h - c * h),
            (s = c * 2 - n),
            r.length > 3 && (r[3] *= 1),
            (r[0] = je(l + 1 / 3, s, n)),
            (r[1] = je(l, s, n)),
            (r[2] = je(l - 1 / 3, s, n));
        else if (~t.indexOf("="))
          return (r = t.match(Dr)), i && r.length < 4 && (r[3] = 1), r;
      } else r = t.match(oi) || ue.transparent;
      r = r.map(Number);
    }
    return (
      e &&
        !_ &&
        ((s = r[0] / A),
        (n = r[1] / A),
        (a = r[2] / A),
        (u = Math.max(s, n, a)),
        (d = Math.min(s, n, a)),
        (c = (u + d) / 2),
        u === d
          ? (l = h = 0)
          : ((p = u - d),
            (h = c > 0.5 ? p / (2 - u - d) : p / (u + d)),
            (l =
              u === s
                ? (n - a) / p + (n < a ? 6 : 0)
                : u === n
                ? (a - s) / p + 2
                : (s - n) / p + 4),
            (l *= 60)),
        (r[0] = ~~(l + 0.5)),
        (r[1] = ~~(h * 100 + 0.5)),
        (r[2] = ~~(c * 100 + 0.5))),
      i && r.length < 4 && (r[3] = 1),
      r
    );
  },
  ss = function (t) {
    var e = [],
      i = [],
      r = -1;
    return (
      t.split(Pt).forEach(function (s) {
        var n = s.match(Kt) || [];
        e.push.apply(e, n), i.push((r += n.length + 1));
      }),
      (e.c = i),
      e
    );
  },
  rr = function (t, e, i) {
    var r = "",
      s = (t + r).match(Pt),
      n = e ? "hsla(" : "rgba(",
      a = 0,
      l,
      h,
      c,
      u;
    if (!s) return t;
    if (
      ((s = s.map(function (d) {
        return (
          (d = rs(d, e, 1)) &&
          n +
            (e ? d[0] + "," + d[1] + "%," + d[2] + "%," + d[3] : d.join(",")) +
            ")"
        );
      })),
      i && ((c = ss(t)), (l = i.c), l.join(r) !== c.c.join(r)))
    )
      for (h = t.replace(Pt, "1").split(Kt), u = h.length - 1; a < u; a++)
        r +=
          h[a] +
          (~l.indexOf(a)
            ? s.shift() || n + "0,0,0,0)"
            : (c.length ? c : s.length ? s : i).shift());
    if (!h)
      for (h = t.split(Pt), u = h.length - 1; a < u; a++) r += h[a] + s[a];
    return r + h[u];
  },
  Pt = (function () {
    var o =
        "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
      t;
    for (t in ue) o += "|" + t + "\\b";
    return new RegExp(o + ")", "gi");
  })(),
  Rn = /hsl[a]?\(/,
  ns = function (t) {
    var e = t.join(" "),
      i;
    if (((Pt.lastIndex = 0), Pt.test(e)))
      return (
        (i = Rn.test(e)),
        (t[1] = rr(t[1], i)),
        (t[0] = rr(t[0], i, ss(t[1]))),
        !0
      );
  },
  xe,
  it = (function () {
    var o = Date.now,
      t = 500,
      e = 33,
      i = o(),
      r = i,
      s = 1e3 / 240,
      n = s,
      a = [],
      l,
      h,
      c,
      u,
      d,
      p,
      _ = function f(m) {
        var v = o() - r,
          g = m === !0,
          y,
          w,
          x,
          b;
        if (
          ((v > t || v < 0) && (i += v - e),
          (r += v),
          (x = r - i),
          (y = x - n),
          (y > 0 || g) &&
            ((b = ++u.frame),
            (d = x - u.time * 1e3),
            (u.time = x = x / 1e3),
            (n += y + (y >= s ? 4 : s - y)),
            (w = 1)),
          g || (l = h(f)),
          w)
        )
          for (p = 0; p < a.length; p++) a[p](x, d, b, m);
      };
    return (
      (u = {
        time: 0,
        frame: 0,
        tick: function () {
          _(!0);
        },
        deltaRatio: function (m) {
          return d / (1e3 / (m || 60));
        },
        wake: function () {
          Fr &&
            (!ai &&
              Si() &&
              ((ft = ai = window),
              (bi = ft.document || {}),
              (nt.gsap = tt),
              (ft.gsapVersions || (ft.gsapVersions = [])).push(tt.version),
              Ir(ke || ft.GreenSockGlobals || (!ft.gsap && ft) || {}),
              es.forEach(is)),
            (c = typeof requestAnimationFrame < "u" && requestAnimationFrame),
            l && u.sleep(),
            (h =
              c ||
              function (m) {
                return setTimeout(m, (n - u.time * 1e3 + 1) | 0);
              }),
            (xe = 1),
            _(2));
        },
        sleep: function () {
          (c ? cancelAnimationFrame : clearTimeout)(l), (xe = 0), (h = ve);
        },
        lagSmoothing: function (m, v) {
          (t = m || 1 / 0), (e = Math.min(v || 33, t));
        },
        fps: function (m) {
          (s = 1e3 / (m || 240)), (n = u.time * 1e3 + s);
        },
        add: function (m, v, g) {
          var y = v
            ? function (w, x, b, T) {
                m(w, x, b, T), u.remove(y);
              }
            : m;
          return u.remove(m), a[g ? "unshift" : "push"](y), ne(), y;
        },
        remove: function (m, v) {
          ~(v = a.indexOf(m)) && a.splice(v, 1) && p >= v && p--;
        },
        _listeners: a
      }),
      u
    );
  })(),
  ne = function () {
    return !xe && it.wake();
  },
  P = {},
  Dn = /^[\d.\-M][\d.\-,\s]/,
  zn = /["']/g,
  Ln = function (t) {
    for (
      var e = {},
        i = t.substr(1, t.length - 3).split(":"),
        r = i[0],
        s = 1,
        n = i.length,
        a,
        l,
        h;
      s < n;
      s++
    )
      (l = i[s]),
        (a = s !== n - 1 ? l.lastIndexOf(",") : l.length),
        (h = l.substr(0, a)),
        (e[r] = isNaN(h) ? h.replace(zn, "").trim() : +h),
        (r = l.substr(a + 1).trim());
    return e;
  },
  Fn = function (t) {
    var e = t.indexOf("(") + 1,
      i = t.indexOf(")"),
      r = t.indexOf("(", e);
    return t.substring(e, ~r && r < i ? t.indexOf(")", i + 1) : i);
  },
  In = function (t) {
    var e = (t + "").split("("),
      i = P[e[0]];
    return i && e.length > 1 && i.config
      ? i.config.apply(
          null,
          ~t.indexOf("{") ? [Ln(e[1])] : Fn(t).split(",").map(Xr)
        )
      : P._CE && Dn.test(t)
      ? P._CE("", t)
      : i;
  },
  os = function (t) {
    return function (e) {
      return 1 - t(1 - e);
    };
  },
  as = function o(t, e) {
    for (var i = t._first, r; i; )
      i instanceof Q
        ? o(i, e)
        : i.vars.yoyoEase &&
          (!i._yoyo || !i._repeat) &&
          i._yoyo !== e &&
          (i.timeline
            ? o(i.timeline, e)
            : ((r = i._ease),
              (i._ease = i._yEase),
              (i._yEase = r),
              (i._yoyo = e))),
        (i = i._next);
  },
  Wt = function (t, e) {
    return (t && (I(t) ? t : P[t] || In(t))) || e;
  },
  qt = function (t, e, i, r) {
    i === void 0 &&
      (i = function (l) {
        return 1 - e(1 - l);
      }),
      r === void 0 &&
        (r = function (l) {
          return l < 0.5 ? e(l * 2) / 2 : 1 - e((1 - l) * 2) / 2;
        });
    var s = { easeIn: e, easeOut: i, easeInOut: r },
      n;
    return (
      J(t, function (a) {
        (P[a] = nt[a] = s), (P[(n = a.toLowerCase())] = i);
        for (var l in s)
          P[
            n + (l === "easeIn" ? ".in" : l === "easeOut" ? ".out" : ".inOut")
          ] = P[a + "." + l] = s[l];
      }),
      s
    );
  },
  ls = function (t) {
    return function (e) {
      return e < 0.5 ? (1 - t(1 - e * 2)) / 2 : 0.5 + t((e - 0.5) * 2) / 2;
    };
  },
  Qe = function o(t, e, i) {
    var r = e >= 1 ? e : 1,
      s = (i || (t ? 0.3 : 0.45)) / (e < 1 ? e : 1),
      n = (s / ni) * (Math.asin(1 / r) || 0),
      a = function (c) {
        return c === 1 ? 1 : r * Math.pow(2, -10 * c) * un((c - n) * s) + 1;
      },
      l =
        t === "out"
          ? a
          : t === "in"
          ? function (h) {
              return 1 - a(1 - h);
            }
          : ls(a);
    return (
      (s = ni / s),
      (l.config = function (h, c) {
        return o(t, h, c);
      }),
      l
    );
  },
  Ke = function o(t, e) {
    e === void 0 && (e = 1.70158);
    var i = function (n) {
        return n ? --n * n * ((e + 1) * n + e) + 1 : 0;
      },
      r =
        t === "out"
          ? i
          : t === "in"
          ? function (s) {
              return 1 - i(1 - s);
            }
          : ls(i);
    return (
      (r.config = function (s) {
        return o(t, s);
      }),
      r
    );
  };
J("Linear,Quad,Cubic,Quart,Quint,Strong", function (o, t) {
  var e = t < 5 ? t + 1 : t;
  qt(
    o + ",Power" + (e - 1),
    t
      ? function (i) {
          return Math.pow(i, e);
        }
      : function (i) {
          return i;
        },
    function (i) {
      return 1 - Math.pow(1 - i, e);
    },
    function (i) {
      return i < 0.5
        ? Math.pow(i * 2, e) / 2
        : 1 - Math.pow((1 - i) * 2, e) / 2;
    }
  );
});
P.Linear.easeNone = P.none = P.Linear.easeIn;
qt("Elastic", Qe("in"), Qe("out"), Qe());
(function (o, t) {
  var e = 1 / t,
    i = 2 * e,
    r = 2.5 * e,
    s = function (a) {
      return a < e
        ? o * a * a
        : a < i
        ? o * Math.pow(a - 1.5 / t, 2) + 0.75
        : a < r
        ? o * (a -= 2.25 / t) * a + 0.9375
        : o * Math.pow(a - 2.625 / t, 2) + 0.984375;
    };
  qt(
    "Bounce",
    function (n) {
      return 1 - s(1 - n);
    },
    s
  );
})(7.5625, 2.75);
qt("Expo", function (o) {
  return Math.pow(2, 10 * (o - 1)) * o + o * o * o * o * o * o * (1 - o);
});
qt("Circ", function (o) {
  return -(kr(1 - o * o) - 1);
});
qt("Sine", function (o) {
  return o === 1 ? 1 : -cn(o * ln) + 1;
});
qt("Back", Ke("in"), Ke("out"), Ke());
P.SteppedEase =
  P.steps =
  nt.SteppedEase =
    {
      config: function (t, e) {
        t === void 0 && (t = 1);
        var i = 1 / t,
          r = t + (e ? 0 : 1),
          s = e ? 1 : 0,
          n = 1 - C;
        return function (a) {
          return (((r * Te(0, n, a)) | 0) + s) * i;
        };
      }
    };
ee.ease = P["quad.out"];
J(
  "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
  function (o) {
    return (Ei += o + "," + o + "Params,");
  }
);
var hs = function (t, e) {
    (this.id = hn++),
      (t._gsap = this),
      (this.target = t),
      (this.harness = e),
      (this.get = e ? e.get : Ur),
      (this.set = e ? e.getSetter : Ri);
  },
  we = (function () {
    function o(e) {
      (this.vars = e),
        (this._delay = +e.delay || 0),
        (this._repeat = e.repeat === 1 / 0 ? -2 : e.repeat || 0) &&
          ((this._rDelay = e.repeatDelay || 0),
          (this._yoyo = !!e.yoyo || !!e.yoyoEase)),
        (this._ts = 1),
        se(this, +e.duration, 1, 1),
        (this.data = e.data),
        z && ((this._ctx = z), z.data.push(this)),
        xe || it.wake();
    }
    var t = o.prototype;
    return (
      (t.delay = function (i) {
        return i || i === 0
          ? (this.parent &&
              this.parent.smoothChildTiming &&
              this.startTime(this._start + i - this._delay),
            (this._delay = i),
            this)
          : this._delay;
      }),
      (t.duration = function (i) {
        return arguments.length
          ? this.totalDuration(
              this._repeat > 0 ? i + (i + this._rDelay) * this._repeat : i
            )
          : this.totalDuration() && this._dur;
      }),
      (t.totalDuration = function (i) {
        return arguments.length
          ? ((this._dirty = 0),
            se(
              this,
              this._repeat < 0
                ? i
                : (i - this._repeat * this._rDelay) / (this._repeat + 1)
            ))
          : this._tDur;
      }),
      (t.totalTime = function (i, r) {
        if ((ne(), !arguments.length)) return this._tTime;
        var s = this._dp;
        if (s && s.smoothChildTiming && this._ts) {
          for (Ue(this, i), !s._dp || s.parent || Hr(s, this); s && s.parent; )
            s.parent._time !==
              s._start +
                (s._ts >= 0
                  ? s._tTime / s._ts
                  : (s.totalDuration() - s._tTime) / -s._ts) &&
              s.totalTime(s._tTime, !0),
              (s = s.parent);
          !this.parent &&
            this._dp.autoRemoveChildren &&
            ((this._ts > 0 && i < this._tDur) ||
              (this._ts < 0 && i > 0) ||
              (!this._tDur && !i)) &&
            dt(this._dp, this, this._start - this._delay);
        }
        return (
          (this._tTime !== i ||
            (!this._dur && !r) ||
            (this._initted && Math.abs(this._zTime) === C) ||
            (!i && !this._initted && (this.add || this._ptLookup))) &&
            (this._ts || (this._pTime = i), Yr(this, i, r)),
          this
        );
      }),
      (t.time = function (i, r) {
        return arguments.length
          ? this.totalTime(
              Math.min(this.totalDuration(), i + tr(this)) %
                (this._dur + this._rDelay) || (i ? this._dur : 0),
              r
            )
          : this._time;
      }),
      (t.totalProgress = function (i, r) {
        return arguments.length
          ? this.totalTime(this.totalDuration() * i, r)
          : this.totalDuration()
          ? Math.min(1, this._tTime / this._tDur)
          : this.rawTime() >= 0 && this._initted
          ? 1
          : 0;
      }),
      (t.progress = function (i, r) {
        return arguments.length
          ? this.totalTime(
              this.duration() *
                (this._yoyo && !(this.iteration() & 1) ? 1 - i : i) +
                tr(this),
              r
            )
          : this.duration()
          ? Math.min(1, this._time / this._dur)
          : this.rawTime() > 0
          ? 1
          : 0;
      }),
      (t.iteration = function (i, r) {
        var s = this.duration() + this._rDelay;
        return arguments.length
          ? this.totalTime(this._time + (i - 1) * s, r)
          : this._repeat
          ? re(this._tTime, s) + 1
          : 1;
      }),
      (t.timeScale = function (i, r) {
        if (!arguments.length) return this._rts === -C ? 0 : this._rts;
        if (this._rts === i) return this;
        var s =
          this.parent && this._ts ? ze(this.parent._time, this) : this._tTime;
        return (
          (this._rts = +i || 0),
          (this._ts = this._ps || i === -C ? 0 : this._rts),
          this.totalTime(
            Te(-Math.abs(this._delay), this.totalDuration(), s),
            r !== !1
          ),
          Be(this),
          vn(this)
        );
      }),
      (t.paused = function (i) {
        return arguments.length
          ? (this._ps !== i &&
              ((this._ps = i),
              i
                ? ((this._pTime =
                    this._tTime || Math.max(-this._delay, this.rawTime())),
                  (this._ts = this._act = 0))
                : (ne(),
                  (this._ts = this._rts),
                  this.totalTime(
                    this.parent && !this.parent.smoothChildTiming
                      ? this.rawTime()
                      : this._tTime || this._pTime,
                    this.progress() === 1 &&
                      Math.abs(this._zTime) !== C &&
                      (this._tTime -= C)
                  ))),
            this)
          : this._ps;
      }),
      (t.startTime = function (i) {
        if (arguments.length) {
          this._start = i;
          var r = this.parent || this._dp;
          return (
            r && (r._sort || !this.parent) && dt(r, this, i - this._delay), this
          );
        }
        return this._start;
      }),
      (t.endTime = function (i) {
        return (
          this._start +
          (K(i) ? this.totalDuration() : this.duration()) /
            Math.abs(this._ts || 1)
        );
      }),
      (t.rawTime = function (i) {
        var r = this.parent || this._dp;
        return r
          ? i &&
            (!this._ts ||
              (this._repeat && this._time && this.totalProgress() < 1))
            ? this._tTime % (this._dur + this._rDelay)
            : this._ts
            ? ze(r.rawTime(i), this)
            : this._tTime
          : this._tTime;
      }),
      (t.revert = function (i) {
        i === void 0 && (i = pn);
        var r = q;
        return (
          (q = i),
          Oi(this) &&
            (this.timeline && this.timeline.revert(i),
            this.totalTime(-0.01, i.suppressEvents)),
          this.data !== "nested" && i.kill !== !1 && this.kill(),
          (q = r),
          this
        );
      }),
      (t.globalTime = function (i) {
        for (var r = this, s = arguments.length ? i : r.rawTime(); r; )
          (s = r._start + s / (Math.abs(r._ts) || 1)), (r = r._dp);
        return !this.parent && this._sat ? this._sat.globalTime(i) : s;
      }),
      (t.repeat = function (i) {
        return arguments.length
          ? ((this._repeat = i === 1 / 0 ? -2 : i), er(this))
          : this._repeat === -2
          ? 1 / 0
          : this._repeat;
      }),
      (t.repeatDelay = function (i) {
        if (arguments.length) {
          var r = this._time;
          return (this._rDelay = i), er(this), r ? this.time(r) : this;
        }
        return this._rDelay;
      }),
      (t.yoyo = function (i) {
        return arguments.length ? ((this._yoyo = i), this) : this._yoyo;
      }),
      (t.seek = function (i, r) {
        return this.totalTime(at(this, i), K(r));
      }),
      (t.restart = function (i, r) {
        return (
          this.play().totalTime(i ? -this._delay : 0, K(r)),
          this._dur || (this._zTime = -C),
          this
        );
      }),
      (t.play = function (i, r) {
        return i != null && this.seek(i, r), this.reversed(!1).paused(!1);
      }),
      (t.reverse = function (i, r) {
        return (
          i != null && this.seek(i || this.totalDuration(), r),
          this.reversed(!0).paused(!1)
        );
      }),
      (t.pause = function (i, r) {
        return i != null && this.seek(i, r), this.paused(!0);
      }),
      (t.resume = function () {
        return this.paused(!1);
      }),
      (t.reversed = function (i) {
        return arguments.length
          ? (!!i !== this.reversed() &&
              this.timeScale(-this._rts || (i ? -C : 0)),
            this)
          : this._rts < 0;
      }),
      (t.invalidate = function () {
        return (this._initted = this._act = 0), (this._zTime = -C), this;
      }),
      (t.isActive = function () {
        var i = this.parent || this._dp,
          r = this._start,
          s;
        return !!(
          !i ||
          (this._ts &&
            this._initted &&
            i.isActive() &&
            (s = i.rawTime(!0)) >= r &&
            s < this.endTime(!0) - C)
        );
      }),
      (t.eventCallback = function (i, r, s) {
        var n = this.vars;
        return arguments.length > 1
          ? (r
              ? ((n[i] = r),
                s && (n[i + "Params"] = s),
                i === "onUpdate" && (this._onUpdate = r))
              : delete n[i],
            this)
          : n[i];
      }),
      (t.then = function (i) {
        var r = this;
        return new Promise(function (s) {
          var n = I(i) ? i : Wr,
            a = function () {
              var h = r.then;
              (r.then = null),
                I(n) && (n = n(r)) && (n.then || n === r) && (r.then = h),
                s(n),
                (r.then = h);
            };
          (r._initted && r.totalProgress() === 1 && r._ts >= 0) ||
          (!r._tTime && r._ts < 0)
            ? a()
            : (r._prom = a);
        });
      }),
      (t.kill = function () {
        ce(this);
      }),
      o
    );
  })();
ot(we.prototype, {
  _time: 0,
  _start: 0,
  _end: 0,
  _tTime: 0,
  _tDur: 0,
  _dirty: 0,
  _repeat: 0,
  _yoyo: !1,
  parent: null,
  _initted: !1,
  _rDelay: 0,
  _ts: 1,
  _dp: 0,
  ratio: 0,
  _zTime: -C,
  _prom: 0,
  _ps: !1,
  _rts: 1
});
var Q = (function (o) {
  Cr(t, o);
  function t(i, r) {
    var s;
    return (
      i === void 0 && (i = {}),
      (s = o.call(this, i) || this),
      (s.labels = {}),
      (s.smoothChildTiming = !!i.smoothChildTiming),
      (s.autoRemoveChildren = !!i.autoRemoveChildren),
      (s._sort = K(i.sortChildren)),
      L && dt(i.parent || L, vt(s), r),
      i.reversed && s.reverse(),
      i.paused && s.paused(!0),
      i.scrollTrigger && qr(vt(s), i.scrollTrigger),
      s
    );
  }
  var e = t.prototype;
  return (
    (e.to = function (r, s, n) {
      return _e(0, arguments, this), this;
    }),
    (e.from = function (r, s, n) {
      return _e(1, arguments, this), this;
    }),
    (e.fromTo = function (r, s, n, a) {
      return _e(2, arguments, this), this;
    }),
    (e.set = function (r, s, n) {
      return (
        (s.duration = 0),
        (s.parent = this),
        pe(s).repeatDelay || (s.repeat = 0),
        (s.immediateRender = !!s.immediateRender),
        new U(r, s, at(this, n), 1),
        this
      );
    }),
    (e.call = function (r, s, n) {
      return dt(this, U.delayedCall(0, r, s), n);
    }),
    (e.staggerTo = function (r, s, n, a, l, h, c) {
      return (
        (n.duration = s),
        (n.stagger = n.stagger || a),
        (n.onComplete = h),
        (n.onCompleteParams = c),
        (n.parent = this),
        new U(r, n, at(this, l)),
        this
      );
    }),
    (e.staggerFrom = function (r, s, n, a, l, h, c) {
      return (
        (n.runBackwards = 1),
        (pe(n).immediateRender = K(n.immediateRender)),
        this.staggerTo(r, s, n, a, l, h, c)
      );
    }),
    (e.staggerFromTo = function (r, s, n, a, l, h, c, u) {
      return (
        (a.startAt = n),
        (pe(a).immediateRender = K(a.immediateRender)),
        this.staggerTo(r, s, a, l, h, c, u)
      );
    }),
    (e.render = function (r, s, n) {
      var a = this._time,
        l = this._dirty ? this.totalDuration() : this._tDur,
        h = this._dur,
        c = r <= 0 ? 0 : Y(r),
        u = this._zTime < 0 != r < 0 && (this._initted || !h),
        d,
        p,
        _,
        f,
        m,
        v,
        g,
        y,
        w,
        x,
        b,
        T;
      if (
        (this !== L && c > l && r >= 0 && (c = l), c !== this._tTime || n || u)
      ) {
        if (
          (a !== this._time &&
            h &&
            ((c += this._time - a), (r += this._time - a)),
          (d = c),
          (w = this._start),
          (y = this._ts),
          (v = !y),
          u && (h || (a = this._zTime), (r || !s) && (this._zTime = r)),
          this._repeat)
        ) {
          if (
            ((b = this._yoyo),
            (m = h + this._rDelay),
            this._repeat < -1 && r < 0)
          )
            return this.totalTime(m * 100 + r, s, n);
          if (
            ((d = Y(c % m)),
            c === l
              ? ((f = this._repeat), (d = h))
              : ((x = Y(c / m)),
                (f = ~~x),
                f && f === x && ((d = h), f--),
                d > h && (d = h)),
            (x = re(this._tTime, m)),
            !a &&
              this._tTime &&
              x !== f &&
              this._tTime - x * m - this._dur <= 0 &&
              (x = f),
            b && f & 1 && ((d = h - d), (T = 1)),
            f !== x && !this._lock)
          ) {
            var M = b && x & 1,
              S = M === (b && f & 1);
            if (
              (f < x && (M = !M),
              (a = M ? 0 : c % h ? h : c),
              (this._lock = 1),
              (this.render(a || (T ? 0 : Y(f * m)), s, !h)._lock = 0),
              (this._tTime = c),
              !s && this.parent && rt(this, "onRepeat"),
              this.vars.repeatRefresh && !T && (this.invalidate()._lock = 1),
              (a && a !== this._time) ||
                v !== !this._ts ||
                (this.vars.onRepeat && !this.parent && !this._act))
            )
              return this;
            if (
              ((h = this._dur),
              (l = this._tDur),
              S &&
                ((this._lock = 2),
                (a = M ? h : -1e-4),
                this.render(a, !0),
                this.vars.repeatRefresh && !T && this.invalidate()),
              (this._lock = 0),
              !this._ts && !v)
            )
              return this;
            as(this, T);
          }
        }
        if (
          (this._hasPause &&
            !this._forcing &&
            this._lock < 2 &&
            ((g = Sn(this, Y(a), Y(d))), g && (c -= d - (d = g._start))),
          (this._tTime = c),
          (this._time = d),
          (this._act = !y),
          this._initted ||
            ((this._onUpdate = this.vars.onUpdate),
            (this._initted = 1),
            (this._zTime = r),
            (a = 0)),
          !a && c && !s && !x && (rt(this, "onStart"), this._tTime !== c))
        )
          return this;
        if (d >= a && r >= 0)
          for (p = this._first; p; ) {
            if (
              ((_ = p._next), (p._act || d >= p._start) && p._ts && g !== p)
            ) {
              if (p.parent !== this) return this.render(r, s, n);
              if (
                (p.render(
                  p._ts > 0
                    ? (d - p._start) * p._ts
                    : (p._dirty ? p.totalDuration() : p._tDur) +
                        (d - p._start) * p._ts,
                  s,
                  n
                ),
                d !== this._time || (!this._ts && !v))
              ) {
                (g = 0), _ && (c += this._zTime = -C);
                break;
              }
            }
            p = _;
          }
        else {
          p = this._last;
          for (var O = r < 0 ? r : d; p; ) {
            if (((_ = p._prev), (p._act || O <= p._end) && p._ts && g !== p)) {
              if (p.parent !== this) return this.render(r, s, n);
              if (
                (p.render(
                  p._ts > 0
                    ? (O - p._start) * p._ts
                    : (p._dirty ? p.totalDuration() : p._tDur) +
                        (O - p._start) * p._ts,
                  s,
                  n || (q && Oi(p))
                ),
                d !== this._time || (!this._ts && !v))
              ) {
                (g = 0), _ && (c += this._zTime = O ? -C : C);
                break;
              }
            }
            p = _;
          }
        }
        if (
          g &&
          !s &&
          (this.pause(),
          (g.render(d >= a ? 0 : -C)._zTime = d >= a ? 1 : -1),
          this._ts)
        )
          return (this._start = w), Be(this), this.render(r, s, n);
        this._onUpdate && !s && rt(this, "onUpdate", !0),
          ((c === l && this._tTime >= this.totalDuration()) || (!c && a)) &&
            (w === this._start || Math.abs(y) !== Math.abs(this._ts)) &&
            (this._lock ||
              ((r || !h) &&
                ((c === l && this._ts > 0) || (!c && this._ts < 0)) &&
                Ot(this, 1),
              !s &&
                !(r < 0 && !a) &&
                (c || a || !l) &&
                (rt(
                  this,
                  c === l && r >= 0 ? "onComplete" : "onReverseComplete",
                  !0
                ),
                this._prom &&
                  !(c < l && this.timeScale() > 0) &&
                  this._prom())));
      }
      return this;
    }),
    (e.add = function (r, s) {
      var n = this;
      if ((xt(s) || (s = at(this, s, r)), !(r instanceof we))) {
        if (j(r))
          return (
            r.forEach(function (a) {
              return n.add(a, s);
            }),
            this
          );
        if (V(r)) return this.addLabel(r, s);
        if (I(r)) r = U.delayedCall(0, r);
        else return this;
      }
      return this !== r ? dt(this, r, s) : this;
    }),
    (e.getChildren = function (r, s, n, a) {
      r === void 0 && (r = !0),
        s === void 0 && (s = !0),
        n === void 0 && (n = !0),
        a === void 0 && (a = -lt);
      for (var l = [], h = this._first; h; )
        h._start >= a &&
          (h instanceof U
            ? s && l.push(h)
            : (n && l.push(h), r && l.push.apply(l, h.getChildren(!0, s, n)))),
          (h = h._next);
      return l;
    }),
    (e.getById = function (r) {
      for (var s = this.getChildren(1, 1, 1), n = s.length; n--; )
        if (s[n].vars.id === r) return s[n];
    }),
    (e.remove = function (r) {
      return V(r)
        ? this.removeLabel(r)
        : I(r)
        ? this.killTweensOf(r)
        : (r.parent === this && Ne(this, r),
          r === this._recent && (this._recent = this._last),
          Xt(this));
    }),
    (e.totalTime = function (r, s) {
      return arguments.length
        ? ((this._forcing = 1),
          !this._dp &&
            this._ts &&
            (this._start = Y(
              it.time -
                (this._ts > 0
                  ? r / this._ts
                  : (this.totalDuration() - r) / -this._ts)
            )),
          o.prototype.totalTime.call(this, r, s),
          (this._forcing = 0),
          this)
        : this._tTime;
    }),
    (e.addLabel = function (r, s) {
      return (this.labels[r] = at(this, s)), this;
    }),
    (e.removeLabel = function (r) {
      return delete this.labels[r], this;
    }),
    (e.addPause = function (r, s, n) {
      var a = U.delayedCall(0, s || ve, n);
      return (
        (a.data = "isPause"), (this._hasPause = 1), dt(this, a, at(this, r))
      );
    }),
    (e.removePause = function (r) {
      var s = this._first;
      for (r = at(this, r); s; )
        s._start === r && s.data === "isPause" && Ot(s), (s = s._next);
    }),
    (e.killTweensOf = function (r, s, n) {
      for (var a = this.getTweensOf(r, n), l = a.length; l--; )
        bt !== a[l] && a[l].kill(r, s);
      return this;
    }),
    (e.getTweensOf = function (r, s) {
      for (var n = [], a = ht(r), l = this._first, h = xt(s), c; l; )
        l instanceof U
          ? _n(l._targets, a) &&
            (h
              ? (!bt || (l._initted && l._ts)) &&
                l.globalTime(0) <= s &&
                l.globalTime(l.totalDuration()) > s
              : !s || l.isActive()) &&
            n.push(l)
          : (c = l.getTweensOf(a, s)).length && n.push.apply(n, c),
          (l = l._next);
      return n;
    }),
    (e.tweenTo = function (r, s) {
      s = s || {};
      var n = this,
        a = at(n, r),
        l = s,
        h = l.startAt,
        c = l.onStart,
        u = l.onStartParams,
        d = l.immediateRender,
        p,
        _ = U.to(
          n,
          ot(
            {
              ease: s.ease || "none",
              lazy: !1,
              immediateRender: !1,
              time: a,
              overwrite: "auto",
              duration:
                s.duration ||
                Math.abs(
                  (a - (h && "time" in h ? h.time : n._time)) / n.timeScale()
                ) ||
                C,
              onStart: function () {
                if ((n.pause(), !p)) {
                  var m =
                    s.duration ||
                    Math.abs(
                      (a - (h && "time" in h ? h.time : n._time)) /
                        n.timeScale()
                    );
                  _._dur !== m && se(_, m, 0, 1).render(_._time, !0, !0),
                    (p = 1);
                }
                c && c.apply(_, u || []);
              }
            },
            s
          )
        );
      return d ? _.render(0) : _;
    }),
    (e.tweenFromTo = function (r, s, n) {
      return this.tweenTo(s, ot({ startAt: { time: at(this, r) } }, n));
    }),
    (e.recent = function () {
      return this._recent;
    }),
    (e.nextLabel = function (r) {
      return r === void 0 && (r = this._time), ir(this, at(this, r));
    }),
    (e.previousLabel = function (r) {
      return r === void 0 && (r = this._time), ir(this, at(this, r), 1);
    }),
    (e.currentLabel = function (r) {
      return arguments.length
        ? this.seek(r, !0)
        : this.previousLabel(this._time + C);
    }),
    (e.shiftChildren = function (r, s, n) {
      n === void 0 && (n = 0);
      for (var a = this._first, l = this.labels, h; a; )
        a._start >= n && ((a._start += r), (a._end += r)), (a = a._next);
      if (s) for (h in l) l[h] >= n && (l[h] += r);
      return Xt(this);
    }),
    (e.invalidate = function (r) {
      var s = this._first;
      for (this._lock = 0; s; ) s.invalidate(r), (s = s._next);
      return o.prototype.invalidate.call(this, r);
    }),
    (e.clear = function (r) {
      r === void 0 && (r = !0);
      for (var s = this._first, n; s; ) (n = s._next), this.remove(s), (s = n);
      return (
        this._dp && (this._time = this._tTime = this._pTime = 0),
        r && (this.labels = {}),
        Xt(this)
      );
    }),
    (e.totalDuration = function (r) {
      var s = 0,
        n = this,
        a = n._last,
        l = lt,
        h,
        c,
        u;
      if (arguments.length)
        return n.timeScale(
          (n._repeat < 0 ? n.duration() : n.totalDuration()) /
            (n.reversed() ? -r : r)
        );
      if (n._dirty) {
        for (u = n.parent; a; )
          (h = a._prev),
            a._dirty && a.totalDuration(),
            (c = a._start),
            c > l && n._sort && a._ts && !n._lock
              ? ((n._lock = 1), (dt(n, a, c - a._delay, 1)._lock = 0))
              : (l = c),
            c < 0 &&
              a._ts &&
              ((s -= c),
              ((!u && !n._dp) || (u && u.smoothChildTiming)) &&
                ((n._start += c / n._ts), (n._time -= c), (n._tTime -= c)),
              n.shiftChildren(-c, !1, -1 / 0),
              (l = 0)),
            a._end > s && a._ts && (s = a._end),
            (a = h);
        se(n, n === L && n._time > s ? n._time : s, 1, 1), (n._dirty = 0);
      }
      return n._tDur;
    }),
    (t.updateRoot = function (r) {
      if ((L._ts && (Yr(L, ze(r, L)), (Br = it.frame)), it.frame >= $i)) {
        $i += st.autoSleep || 120;
        var s = L._first;
        if ((!s || !s._ts) && st.autoSleep && it._listeners.length < 2) {
          for (; s && !s._ts; ) s = s._next;
          s || it.sleep();
        }
      }
    }),
    t
  );
})(we);
ot(Q.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
var Nn = function (t, e, i, r, s, n, a) {
    var l = new $(this._pt, t, e, 0, 1, _s, null, s),
      h = 0,
      c = 0,
      u,
      d,
      p,
      _,
      f,
      m,
      v,
      g;
    for (
      l.b = i,
        l.e = r,
        i += "",
        r += "",
        (v = ~r.indexOf("random(")) && (r = ye(r)),
        n && ((g = [i, r]), n(g, t, e), (i = g[0]), (r = g[1])),
        d = i.match(qe) || [];
      (u = qe.exec(r));

    )
      (_ = u[0]),
        (f = r.substring(h, u.index)),
        p ? (p = (p + 1) % 5) : f.substr(-5) === "rgba(" && (p = 1),
        _ !== d[c++] &&
          ((m = parseFloat(d[c - 1]) || 0),
          (l._pt = {
            _next: l._pt,
            p: f || c === 1 ? f : ",",
            s: m,
            c: _.charAt(1) === "=" ? $t(m, _) - m : parseFloat(_) - m,
            m: p && p < 4 ? Math.round : 0
          }),
          (h = qe.lastIndex));
    return (
      (l.c = h < r.length ? r.substring(h, r.length) : ""),
      (l.fp = a),
      (zr.test(r) || v) && (l.e = 0),
      (this._pt = l),
      l
    );
  },
  Ai = function (t, e, i, r, s, n, a, l, h, c) {
    I(r) && (r = r(s || 0, t, n));
    var u = t[e],
      d =
        i !== "get"
          ? i
          : I(u)
          ? h
            ? t[
                e.indexOf("set") || !I(t["get" + e.substr(3)])
                  ? e
                  : "get" + e.substr(3)
              ](h)
            : t[e]()
          : u,
      p = I(u) ? (h ? Wn : ds) : ki,
      _;
    if (
      (V(r) &&
        (~r.indexOf("random(") && (r = ye(r)),
        r.charAt(1) === "=" &&
          ((_ = $t(d, r) + (G(d) || 0)), (_ || _ === 0) && (r = _))),
      !c || d !== r || pi)
    )
      return !isNaN(d * r) && r !== ""
        ? ((_ = new $(
            this._pt,
            t,
            e,
            +d || 0,
            r - (d || 0),
            typeof u == "boolean" ? Hn : ps,
            0,
            p
          )),
          h && (_.fp = h),
          a && _.modifier(a, this, t),
          (this._pt = _))
        : (!u && !(e in t) && Ti(e, r),
          Nn.call(this, t, e, d, r, p, l || st.stringFilter, h));
  },
  Bn = function (t, e, i, r, s) {
    if (
      (I(t) && (t = me(t, s, e, i, r)),
      !_t(t) || (t.style && t.nodeType) || j(t) || Rr(t))
    )
      return V(t) ? me(t, s, e, i, r) : t;
    var n = {},
      a;
    for (a in t) n[a] = me(t[a], s, e, i, r);
    return n;
  },
  cs = function (t, e, i, r, s, n) {
    var a, l, h, c;
    if (
      et[t] &&
      (a = new et[t]()).init(
        s,
        a.rawVars ? e[t] : Bn(e[t], r, s, n, i),
        i,
        r,
        n
      ) !== !1 &&
      ((i._pt = l = new $(i._pt, s, t, 0, 1, a.render, a, 0, a.priority)),
      i !== Jt)
    )
      for (h = i._ptLookup[i._targets.indexOf(s)], c = a._props.length; c--; )
        h[a._props[c]] = l;
    return a;
  },
  bt,
  pi,
  Ci = function o(t, e, i) {
    var r = t.vars,
      s = r.ease,
      n = r.startAt,
      a = r.immediateRender,
      l = r.lazy,
      h = r.onUpdate,
      c = r.runBackwards,
      u = r.yoyoEase,
      d = r.keyframes,
      p = r.autoRevert,
      _ = t._dur,
      f = t._startAt,
      m = t._targets,
      v = t.parent,
      g = v && v.data === "nested" ? v.vars.targets : m,
      y = t._overwrite === "auto" && !xi,
      w = t.timeline,
      x,
      b,
      T,
      M,
      S,
      O,
      k,
      R,
      D,
      H,
      X,
      B,
      W;
    if (
      (w && (!d || !s) && (s = "none"),
      (t._ease = Wt(s, ee.ease)),
      (t._yEase = u ? os(Wt(u === !0 ? s : u, ee.ease)) : 0),
      u &&
        t._yoyo &&
        !t._repeat &&
        ((u = t._yEase), (t._yEase = t._ease), (t._ease = u)),
      (t._from = !w && !!r.runBackwards),
      !w || (d && !r.stagger))
    ) {
      if (
        ((R = m[0] ? Yt(m[0]).harness : 0),
        (B = R && r[R.prop]),
        (x = De(r, Mi)),
        f &&
          (f._zTime < 0 && f.progress(1),
          e < 0 && c && a && !p ? f.render(-1, !0) : f.revert(c && _ ? Pe : dn),
          (f._lazy = 0)),
        n)
      ) {
        if (
          (Ot(
            (t._startAt = U.set(
              m,
              ot(
                {
                  data: "isStart",
                  overwrite: !1,
                  parent: v,
                  immediateRender: !0,
                  lazy: !f && K(l),
                  startAt: null,
                  delay: 0,
                  onUpdate:
                    h &&
                    function () {
                      return rt(t, "onUpdate");
                    },
                  stagger: 0
                },
                n
              )
            ))
          ),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          e < 0 && (q || (!a && !p)) && t._startAt.revert(Pe),
          a && _ && e <= 0 && i <= 0)
        ) {
          e && (t._zTime = e);
          return;
        }
      } else if (c && _ && !f) {
        if (
          (e && (a = !1),
          (T = ot(
            {
              overwrite: !1,
              data: "isFromStart",
              lazy: a && !f && K(l),
              immediateRender: a,
              stagger: 0,
              parent: v
            },
            x
          )),
          B && (T[R.prop] = B),
          Ot((t._startAt = U.set(m, T))),
          (t._startAt._dp = 0),
          (t._startAt._sat = t),
          e < 0 && (q ? t._startAt.revert(Pe) : t._startAt.render(-1, !0)),
          (t._zTime = e),
          !a)
        )
          o(t._startAt, C, C);
        else if (!e) return;
      }
      for (
        t._pt = t._ptCache = 0, l = (_ && K(l)) || (l && !_), b = 0;
        b < m.length;
        b++
      ) {
        if (
          ((S = m[b]),
          (k = S._gsap || Pi(m)[b]._gsap),
          (t._ptLookup[b] = H = {}),
          li[k.id] && Et.length && Re(),
          (X = g === m ? b : g.indexOf(S)),
          R &&
            (D = new R()).init(S, B || x, t, X, g) !== !1 &&
            ((t._pt = M =
              new $(t._pt, S, D.name, 0, 1, D.render, D, 0, D.priority)),
            D._props.forEach(function (ut) {
              H[ut] = M;
            }),
            D.priority && (O = 1)),
          !R || B)
        )
          for (T in x)
            et[T] && (D = cs(T, x, t, X, S, g))
              ? D.priority && (O = 1)
              : (H[T] = M =
                  Ai.call(t, S, T, "get", x[T], X, g, 0, r.stringFilter));
        t._op && t._op[b] && t.kill(S, t._op[b]),
          y &&
            t._pt &&
            ((bt = t),
            L.killTweensOf(S, H, t.globalTime(e)),
            (W = !t.parent),
            (bt = 0)),
          t._pt && l && (li[k.id] = 1);
      }
      O && ms(t), t._onInit && t._onInit(t);
    }
    (t._onUpdate = h),
      (t._initted = (!t._op || t._pt) && !W),
      d && e <= 0 && w.render(lt, !0, !0);
  },
  Un = function (t, e, i, r, s, n, a, l) {
    var h = ((t._pt && t._ptCache) || (t._ptCache = {}))[e],
      c,
      u,
      d,
      p;
    if (!h)
      for (
        h = t._ptCache[e] = [], d = t._ptLookup, p = t._targets.length;
        p--;

      ) {
        if (((c = d[p][e]), c && c.d && c.d._pt))
          for (c = c.d._pt; c && c.p !== e && c.fp !== e; ) c = c._next;
        if (!c)
          return (
            (pi = 1),
            (t.vars[e] = "+=0"),
            Ci(t, a),
            (pi = 0),
            l ? ge(e + " not eligible for reset") : 1
          );
        h.push(c);
      }
    for (p = h.length; p--; )
      (u = h[p]),
        (c = u._pt || u),
        (c.s = (r || r === 0) && !s ? r : c.s + (r || 0) + n * c.c),
        (c.c = i - c.s),
        u.e && (u.e = N(i) + G(u.e)),
        u.b && (u.b = c.s + G(u.b));
  },
  Yn = function (t, e) {
    var i = t[0] ? Yt(t[0]).harness : 0,
      r = i && i.aliases,
      s,
      n,
      a,
      l;
    if (!r) return e;
    s = ie({}, e);
    for (n in r)
      if (n in s) for (l = r[n].split(","), a = l.length; a--; ) s[l[a]] = s[n];
    return s;
  },
  Xn = function (t, e, i, r) {
    var s = e.ease || r || "power1.inOut",
      n,
      a;
    if (j(e))
      (a = i[t] || (i[t] = [])),
        e.forEach(function (l, h) {
          return a.push({ t: (h / (e.length - 1)) * 100, v: l, e: s });
        });
    else
      for (n in e)
        (a = i[n] || (i[n] = [])),
          n === "ease" || a.push({ t: parseFloat(t), v: e[n], e: s });
  },
  me = function (t, e, i, r, s) {
    return I(t)
      ? t.call(e, i, r, s)
      : V(t) && ~t.indexOf("random(")
      ? ye(t)
      : t;
  },
  us = Ei + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,autoRevert",
  fs = {};
J(us + ",id,stagger,delay,duration,paused,scrollTrigger", function (o) {
  return (fs[o] = 1);
});
var U = (function (o) {
  Cr(t, o);
  function t(i, r, s, n) {
    var a;
    typeof r == "number" && ((s.duration = r), (r = s), (s = null)),
      (a = o.call(this, n ? r : pe(r)) || this);
    var l = a.vars,
      h = l.duration,
      c = l.delay,
      u = l.immediateRender,
      d = l.stagger,
      p = l.overwrite,
      _ = l.keyframes,
      f = l.defaults,
      m = l.scrollTrigger,
      v = l.yoyoEase,
      g = r.parent || L,
      y = (j(i) || Rr(i) ? xt(i[0]) : "length" in r) ? [i] : ht(i),
      w,
      x,
      b,
      T,
      M,
      S,
      O,
      k;
    if (
      ((a._targets = y.length
        ? Pi(y)
        : ge(
            "GSAP target " + i + " not found. https://gsap.com",
            !st.nullTargetWarn
          ) || []),
      (a._ptLookup = []),
      (a._overwrite = p),
      _ || d || Ee(h) || Ee(c))
    ) {
      if (
        ((r = a.vars),
        (w = a.timeline =
          new Q({
            data: "nested",
            defaults: f || {},
            targets: g && g.data === "nested" ? g.vars.targets : y
          })),
        w.kill(),
        (w.parent = w._dp = vt(a)),
        (w._start = 0),
        d || Ee(h) || Ee(c))
      ) {
        if (((T = y.length), (O = d && Kr(d)), _t(d)))
          for (M in d) ~us.indexOf(M) && (k || (k = {}), (k[M] = d[M]));
        for (x = 0; x < T; x++)
          (b = De(r, fs)),
            (b.stagger = 0),
            v && (b.yoyoEase = v),
            k && ie(b, k),
            (S = y[x]),
            (b.duration = +me(h, vt(a), x, S, y)),
            (b.delay = (+me(c, vt(a), x, S, y) || 0) - a._delay),
            !d &&
              T === 1 &&
              b.delay &&
              ((a._delay = c = b.delay), (a._start += c), (b.delay = 0)),
            w.to(S, b, O ? O(x, S, y) : 0),
            (w._ease = P.none);
        w.duration() ? (h = c = 0) : (a.timeline = 0);
      } else if (_) {
        pe(ot(w.vars.defaults, { ease: "none" })),
          (w._ease = Wt(_.ease || r.ease || "none"));
        var R = 0,
          D,
          H,
          X;
        if (j(_))
          _.forEach(function (B) {
            return w.to(y, B, ">");
          }),
            w.duration();
        else {
          b = {};
          for (M in _)
            M === "ease" || M === "easeEach" || Xn(M, _[M], b, _.easeEach);
          for (M in b)
            for (
              D = b[M].sort(function (B, W) {
                return B.t - W.t;
              }),
                R = 0,
                x = 0;
              x < D.length;
              x++
            )
              (H = D[x]),
                (X = {
                  ease: H.e,
                  duration: ((H.t - (x ? D[x - 1].t : 0)) / 100) * h
                }),
                (X[M] = H.v),
                w.to(y, X, R),
                (R += X.duration);
          w.duration() < h && w.to({}, { duration: h - w.duration() });
        }
      }
      h || a.duration((h = w.duration()));
    } else a.timeline = 0;
    return (
      p === !0 && !xi && ((bt = vt(a)), L.killTweensOf(y), (bt = 0)),
      dt(g, vt(a), s),
      r.reversed && a.reverse(),
      r.paused && a.paused(!0),
      (u ||
        (!h &&
          !_ &&
          a._start === Y(g._time) &&
          K(u) &&
          yn(vt(a)) &&
          g.data !== "nested")) &&
        ((a._tTime = -C), a.render(Math.max(0, -c) || 0)),
      m && qr(vt(a), m),
      a
    );
  }
  var e = t.prototype;
  return (
    (e.render = function (r, s, n) {
      var a = this._time,
        l = this._tDur,
        h = this._dur,
        c = r < 0,
        u = r > l - C && !c ? l : r < C ? 0 : r,
        d,
        p,
        _,
        f,
        m,
        v,
        g,
        y,
        w;
      if (!h) wn(this, r, s, n);
      else if (
        u !== this._tTime ||
        !r ||
        n ||
        (!this._initted && this._tTime) ||
        (this._startAt && this._zTime < 0 !== c) ||
        this._lazy
      ) {
        if (((d = u), (y = this.timeline), this._repeat)) {
          if (((f = h + this._rDelay), this._repeat < -1 && c))
            return this.totalTime(f * 100 + r, s, n);
          if (
            ((d = Y(u % f)),
            u === l
              ? ((_ = this._repeat), (d = h))
              : ((m = Y(u / f)),
                (_ = ~~m),
                _ && _ === m ? ((d = h), _--) : d > h && (d = h)),
            (v = this._yoyo && _ & 1),
            v && ((w = this._yEase), (d = h - d)),
            (m = re(this._tTime, f)),
            d === a && !n && this._initted && _ === m)
          )
            return (this._tTime = u), this;
          _ !== m &&
            (y && this._yEase && as(y, v),
            this.vars.repeatRefresh &&
              !v &&
              !this._lock &&
              d !== f &&
              this._initted &&
              ((this._lock = n = 1),
              (this.render(Y(f * _), !0).invalidate()._lock = 0)));
        }
        if (!this._initted) {
          if (Gr(this, c ? r : d, n, s, u)) return (this._tTime = 0), this;
          if (a !== this._time && !(n && this.vars.repeatRefresh && _ !== m))
            return this;
          if (h !== this._dur) return this.render(r, s, n);
        }
        if (
          ((this._tTime = u),
          (this._time = d),
          !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
          (this.ratio = g = (w || this._ease)(d / h)),
          this._from && (this.ratio = g = 1 - g),
          !a && u && !s && !m && (rt(this, "onStart"), this._tTime !== u))
        )
          return this;
        for (p = this._pt; p; ) p.r(g, p.d), (p = p._next);
        (y && y.render(r < 0 ? r : y._dur * y._ease(d / this._dur), s, n)) ||
          (this._startAt && (this._zTime = r)),
          this._onUpdate &&
            !s &&
            (c && hi(this, r, s, n), rt(this, "onUpdate")),
          this._repeat &&
            _ !== m &&
            this.vars.onRepeat &&
            !s &&
            this.parent &&
            rt(this, "onRepeat"),
          (u === this._tDur || !u) &&
            this._tTime === u &&
            (c && !this._onUpdate && hi(this, r, !0, !0),
            (r || !h) &&
              ((u === this._tDur && this._ts > 0) || (!u && this._ts < 0)) &&
              Ot(this, 1),
            !s &&
              !(c && !a) &&
              (u || a || v) &&
              (rt(this, u === l ? "onComplete" : "onReverseComplete", !0),
              this._prom && !(u < l && this.timeScale() > 0) && this._prom()));
      }
      return this;
    }),
    (e.targets = function () {
      return this._targets;
    }),
    (e.invalidate = function (r) {
      return (
        (!r || !this.vars.runBackwards) && (this._startAt = 0),
        (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
        (this._ptLookup = []),
        this.timeline && this.timeline.invalidate(r),
        o.prototype.invalidate.call(this, r)
      );
    }),
    (e.resetTo = function (r, s, n, a, l) {
      xe || it.wake(), this._ts || this.play();
      var h = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
        c;
      return (
        this._initted || Ci(this, h),
        (c = this._ease(h / this._dur)),
        Un(this, r, s, n, a, c, h, l)
          ? this.resetTo(r, s, n, a, 1)
          : (Ue(this, 0),
            this.parent ||
              Vr(
                this._dp,
                this,
                "_first",
                "_last",
                this._dp._sort ? "_start" : 0
              ),
            this.render(0))
      );
    }),
    (e.kill = function (r, s) {
      if ((s === void 0 && (s = "all"), !r && (!s || s === "all")))
        return (
          (this._lazy = this._pt = 0),
          this.parent
            ? ce(this)
            : this.scrollTrigger && this.scrollTrigger.kill(!!q),
          this
        );
      if (this.timeline) {
        var n = this.timeline.totalDuration();
        return (
          this.timeline.killTweensOf(r, s, bt && bt.vars.overwrite !== !0)
            ._first || ce(this),
          this.parent &&
            n !== this.timeline.totalDuration() &&
            se(this, (this._dur * this.timeline._tDur) / n, 0, 1),
          this
        );
      }
      var a = this._targets,
        l = r ? ht(r) : a,
        h = this._ptLookup,
        c = this._pt,
        u,
        d,
        p,
        _,
        f,
        m,
        v;
      if ((!s || s === "all") && gn(a, l))
        return s === "all" && (this._pt = 0), ce(this);
      for (
        u = this._op = this._op || [],
          s !== "all" &&
            (V(s) &&
              ((f = {}),
              J(s, function (g) {
                return (f[g] = 1);
              }),
              (s = f)),
            (s = Yn(a, s))),
          v = a.length;
        v--;

      )
        if (~l.indexOf(a[v])) {
          (d = h[v]),
            s === "all"
              ? ((u[v] = s), (_ = d), (p = {}))
              : ((p = u[v] = u[v] || {}), (_ = s));
          for (f in _)
            (m = d && d[f]),
              m &&
                ((!("kill" in m.d) || m.d.kill(f) === !0) && Ne(this, m, "_pt"),
                delete d[f]),
              p !== "all" && (p[f] = 1);
        }
      return this._initted && !this._pt && c && ce(this), this;
    }),
    (t.to = function (r, s) {
      return new t(r, s, arguments[2]);
    }),
    (t.from = function (r, s) {
      return _e(1, arguments);
    }),
    (t.delayedCall = function (r, s, n, a) {
      return new t(s, 0, {
        immediateRender: !1,
        lazy: !1,
        overwrite: !1,
        delay: r,
        onComplete: s,
        onReverseComplete: s,
        onCompleteParams: n,
        onReverseCompleteParams: n,
        callbackScope: a
      });
    }),
    (t.fromTo = function (r, s, n) {
      return _e(2, arguments);
    }),
    (t.set = function (r, s) {
      return (s.duration = 0), s.repeatDelay || (s.repeat = 0), new t(r, s);
    }),
    (t.killTweensOf = function (r, s, n) {
      return L.killTweensOf(r, s, n);
    }),
    t
  );
})(we);
ot(U.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
J("staggerTo,staggerFrom,staggerFromTo", function (o) {
  U[o] = function () {
    var t = new Q(),
      e = ui.call(arguments, 0);
    return e.splice(o === "staggerFromTo" ? 5 : 4, 0, 0), t[o].apply(t, e);
  };
});
var ki = function (t, e, i) {
    return (t[e] = i);
  },
  ds = function (t, e, i) {
    return t[e](i);
  },
  Wn = function (t, e, i, r) {
    return t[e](r.fp, i);
  },
  Vn = function (t, e, i) {
    return t.setAttribute(e, i);
  },
  Ri = function (t, e) {
    return I(t[e]) ? ds : wi(t[e]) && t.setAttribute ? Vn : ki;
  },
  ps = function (t, e) {
    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e6) / 1e6, e);
  },
  Hn = function (t, e) {
    return e.set(e.t, e.p, !!(e.s + e.c * t), e);
  },
  _s = function (t, e) {
    var i = e._pt,
      r = "";
    if (!t && e.b) r = e.b;
    else if (t === 1 && e.e) r = e.e;
    else {
      for (; i; )
        (r =
          i.p +
          (i.m ? i.m(i.s + i.c * t) : Math.round((i.s + i.c * t) * 1e4) / 1e4) +
          r),
          (i = i._next);
      r += e.c;
    }
    e.set(e.t, e.p, r, e);
  },
  Di = function (t, e) {
    for (var i = e._pt; i; ) i.r(t, i.d), (i = i._next);
  },
  qn = function (t, e, i, r) {
    for (var s = this._pt, n; s; )
      (n = s._next), s.p === r && s.modifier(t, e, i), (s = n);
  },
  Gn = function (t) {
    for (var e = this._pt, i, r; e; )
      (r = e._next),
        (e.p === t && !e.op) || e.op === t
          ? Ne(this, e, "_pt")
          : e.dep || (i = 1),
        (e = r);
    return !i;
  },
  jn = function (t, e, i, r) {
    r.mSet(t, e, r.m.call(r.tween, i, r.mt), r);
  },
  ms = function (t) {
    for (var e = t._pt, i, r, s, n; e; ) {
      for (i = e._next, r = s; r && r.pr > e.pr; ) r = r._next;
      (e._prev = r ? r._prev : n) ? (e._prev._next = e) : (s = e),
        (e._next = r) ? (r._prev = e) : (n = e),
        (e = i);
    }
    t._pt = s;
  },
  $ = (function () {
    function o(e, i, r, s, n, a, l, h, c) {
      (this.t = i),
        (this.s = s),
        (this.c = n),
        (this.p = r),
        (this.r = a || ps),
        (this.d = l || this),
        (this.set = h || ki),
        (this.pr = c || 0),
        (this._next = e),
        e && (e._prev = this);
    }
    var t = o.prototype;
    return (
      (t.modifier = function (i, r, s) {
        (this.mSet = this.mSet || this.set),
          (this.set = jn),
          (this.m = i),
          (this.mt = s),
          (this.tween = r);
      }),
      o
    );
  })();
J(
  Ei +
    "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger",
  function (o) {
    return (Mi[o] = 1);
  }
);
nt.TweenMax = nt.TweenLite = U;
nt.TimelineLite = nt.TimelineMax = Q;
L = new Q({
  sortChildren: !1,
  defaults: ee,
  autoRemoveChildren: !0,
  id: "root",
  smoothChildTiming: !0
});
st.stringFilter = ns;
var Vt = [],
  Ae = {},
  Qn = [],
  sr = 0,
  Kn = 0,
  Je = function (t) {
    return (Ae[t] || Qn).map(function (e) {
      return e();
    });
  },
  _i = function () {
    var t = Date.now(),
      e = [];
    t - sr > 2 &&
      (Je("matchMediaInit"),
      Vt.forEach(function (i) {
        var r = i.queries,
          s = i.conditions,
          n,
          a,
          l,
          h;
        for (a in r)
          (n = ft.matchMedia(r[a]).matches),
            n && (l = 1),
            n !== s[a] && ((s[a] = n), (h = 1));
        h && (i.revert(), l && e.push(i));
      }),
      Je("matchMediaRevert"),
      e.forEach(function (i) {
        return i.onMatch(i, function (r) {
          return i.add(null, r);
        });
      }),
      (sr = t),
      Je("matchMedia"));
  },
  gs = (function () {
    function o(e, i) {
      (this.selector = i && fi(i)),
        (this.data = []),
        (this._r = []),
        (this.isReverted = !1),
        (this.id = Kn++),
        e && this.add(e);
    }
    var t = o.prototype;
    return (
      (t.add = function (i, r, s) {
        I(i) && ((s = r), (r = i), (i = I));
        var n = this,
          a = function () {
            var h = z,
              c = n.selector,
              u;
            return (
              h && h !== n && h.data.push(n),
              s && (n.selector = fi(s)),
              (z = n),
              (u = r.apply(n, arguments)),
              I(u) && n._r.push(u),
              (z = h),
              (n.selector = c),
              (n.isReverted = !1),
              u
            );
          };
        return (
          (n.last = a),
          i === I
            ? a(n, function (l) {
                return n.add(null, l);
              })
            : i
            ? (n[i] = a)
            : a
        );
      }),
      (t.ignore = function (i) {
        var r = z;
        (z = null), i(this), (z = r);
      }),
      (t.getTweens = function () {
        var i = [];
        return (
          this.data.forEach(function (r) {
            return r instanceof o
              ? i.push.apply(i, r.getTweens())
              : r instanceof U &&
                  !(r.parent && r.parent.data === "nested") &&
                  i.push(r);
          }),
          i
        );
      }),
      (t.clear = function () {
        this._r.length = this.data.length = 0;
      }),
      (t.kill = function (i, r) {
        var s = this;
        if (
          (i
            ? (function () {
                for (var a = s.getTweens(), l = s.data.length, h; l--; )
                  (h = s.data[l]),
                    h.data === "isFlip" &&
                      (h.revert(),
                      h.getChildren(!0, !0, !1).forEach(function (c) {
                        return a.splice(a.indexOf(c), 1);
                      }));
                for (
                  a
                    .map(function (c) {
                      return {
                        g:
                          c._dur ||
                          c._delay ||
                          (c._sat && !c._sat.vars.immediateRender)
                            ? c.globalTime(0)
                            : -1 / 0,
                        t: c
                      };
                    })
                    .sort(function (c, u) {
                      return u.g - c.g || -1 / 0;
                    })
                    .forEach(function (c) {
                      return c.t.revert(i);
                    }),
                    l = s.data.length;
                  l--;

                )
                  (h = s.data[l]),
                    h instanceof Q
                      ? h.data !== "nested" &&
                        (h.scrollTrigger && h.scrollTrigger.revert(), h.kill())
                      : !(h instanceof U) && h.revert && h.revert(i);
                s._r.forEach(function (c) {
                  return c(i, s);
                }),
                  (s.isReverted = !0);
              })()
            : this.data.forEach(function (a) {
                return a.kill && a.kill();
              }),
          this.clear(),
          r)
        )
          for (var n = Vt.length; n--; )
            Vt[n].id === this.id && Vt.splice(n, 1);
      }),
      (t.revert = function (i) {
        this.kill(i || {});
      }),
      o
    );
  })(),
  Jn = (function () {
    function o(e) {
      (this.contexts = []), (this.scope = e), z && z.data.push(this);
    }
    var t = o.prototype;
    return (
      (t.add = function (i, r, s) {
        _t(i) || (i = { matches: i });
        var n = new gs(0, s || this.scope),
          a = (n.conditions = {}),
          l,
          h,
          c;
        z && !n.selector && (n.selector = z.selector),
          this.contexts.push(n),
          (r = n.add("onMatch", r)),
          (n.queries = i);
        for (h in i)
          h === "all"
            ? (c = 1)
            : ((l = ft.matchMedia(i[h])),
              l &&
                (Vt.indexOf(n) < 0 && Vt.push(n),
                (a[h] = l.matches) && (c = 1),
                l.addListener
                  ? l.addListener(_i)
                  : l.addEventListener("change", _i)));
        return (
          c &&
            r(n, function (u) {
              return n.add(null, u);
            }),
          this
        );
      }),
      (t.revert = function (i) {
        this.kill(i || {});
      }),
      (t.kill = function (i) {
        this.contexts.forEach(function (r) {
          return r.kill(i, !0);
        });
      }),
      o
    );
  })(),
  Le = {
    registerPlugin: function () {
      for (var t = arguments.length, e = new Array(t), i = 0; i < t; i++)
        e[i] = arguments[i];
      e.forEach(function (r) {
        return is(r);
      });
    },
    timeline: function (t) {
      return new Q(t);
    },
    getTweensOf: function (t, e) {
      return L.getTweensOf(t, e);
    },
    getProperty: function (t, e, i, r) {
      V(t) && (t = ht(t)[0]);
      var s = Yt(t || {}).get,
        n = i ? Wr : Xr;
      return (
        i === "native" && (i = ""),
        t &&
          (e
            ? n(((et[e] && et[e].get) || s)(t, e, i, r))
            : function (a, l, h) {
                return n(((et[a] && et[a].get) || s)(t, a, l, h));
              })
      );
    },
    quickSetter: function (t, e, i) {
      if (((t = ht(t)), t.length > 1)) {
        var r = t.map(function (c) {
            return tt.quickSetter(c, e, i);
          }),
          s = r.length;
        return function (c) {
          for (var u = s; u--; ) r[u](c);
        };
      }
      t = t[0] || {};
      var n = et[e],
        a = Yt(t),
        l = (a.harness && (a.harness.aliases || {})[e]) || e,
        h = n
          ? function (c) {
              var u = new n();
              (Jt._pt = 0),
                u.init(t, i ? c + i : c, Jt, 0, [t]),
                u.render(1, u),
                Jt._pt && Di(1, Jt);
            }
          : a.set(t, l);
      return n
        ? h
        : function (c) {
            return h(t, l, i ? c + i : c, a, 1);
          };
    },
    quickTo: function (t, e, i) {
      var r,
        s = tt.to(
          t,
          ot(
            ((r = {}), (r[e] = "+=0.1"), (r.paused = !0), (r.stagger = 0), r),
            i || {}
          )
        ),
        n = function (l, h, c) {
          return s.resetTo(e, l, h, c);
        };
      return (n.tween = s), n;
    },
    isTweening: function (t) {
      return L.getTweensOf(t, !0).length > 0;
    },
    defaults: function (t) {
      return t && t.ease && (t.ease = Wt(t.ease, ee.ease)), Zi(ee, t || {});
    },
    config: function (t) {
      return Zi(st, t || {});
    },
    registerEffect: function (t) {
      var e = t.name,
        i = t.effect,
        r = t.plugins,
        s = t.defaults,
        n = t.extendTimeline;
      (r || "").split(",").forEach(function (a) {
        return (
          a && !et[a] && !nt[a] && ge(e + " effect requires " + a + " plugin.")
        );
      }),
        (Ge[e] = function (a, l, h) {
          return i(ht(a), ot(l || {}, s), h);
        }),
        n &&
          (Q.prototype[e] = function (a, l, h) {
            return this.add(Ge[e](a, _t(l) ? l : (h = l) && {}, this), h);
          });
    },
    registerEase: function (t, e) {
      P[t] = Wt(e);
    },
    parseEase: function (t, e) {
      return arguments.length ? Wt(t, e) : P;
    },
    getById: function (t) {
      return L.getById(t);
    },
    exportRoot: function (t, e) {
      t === void 0 && (t = {});
      var i = new Q(t),
        r,
        s;
      for (
        i.smoothChildTiming = K(t.smoothChildTiming),
          L.remove(i),
          i._dp = 0,
          i._time = i._tTime = L._time,
          r = L._first;
        r;

      )
        (s = r._next),
          (e ||
            !(
              !r._dur &&
              r instanceof U &&
              r.vars.onComplete === r._targets[0]
            )) &&
            dt(i, r, r._start - r._delay),
          (r = s);
      return dt(L, i, 0), i;
    },
    context: function (t, e) {
      return t ? new gs(t, e) : z;
    },
    matchMedia: function (t) {
      return new Jn(t);
    },
    matchMediaRefresh: function () {
      return (
        Vt.forEach(function (t) {
          var e = t.conditions,
            i,
            r;
          for (r in e) e[r] && ((e[r] = !1), (i = 1));
          i && t.revert();
        }) || _i()
      );
    },
    addEventListener: function (t, e) {
      var i = Ae[t] || (Ae[t] = []);
      ~i.indexOf(e) || i.push(e);
    },
    removeEventListener: function (t, e) {
      var i = Ae[t],
        r = i && i.indexOf(e);
      r >= 0 && i.splice(r, 1);
    },
    utils: {
      wrap: An,
      wrapYoyo: Cn,
      distribute: Kr,
      random: $r,
      snap: Jr,
      normalize: On,
      getUnit: G,
      clamp: Tn,
      splitColor: rs,
      toArray: ht,
      selector: fi,
      mapRange: ts,
      pipe: En,
      unitize: Pn,
      interpolate: kn,
      shuffle: Qr
    },
    install: Ir,
    effects: Ge,
    ticker: it,
    updateRoot: Q.updateRoot,
    plugins: et,
    globalTimeline: L,
    core: {
      PropTween: $,
      globals: Nr,
      Tween: U,
      Timeline: Q,
      Animation: we,
      getCache: Yt,
      _removeLinkedListItem: Ne,
      reverting: function () {
        return q;
      },
      context: function (t) {
        return t && z && (z.data.push(t), (t._ctx = z)), z;
      },
      suppressOverwrites: function (t) {
        return (xi = t);
      }
    }
  };
J("to,from,fromTo,delayedCall,set,killTweensOf", function (o) {
  return (Le[o] = U[o]);
});
it.add(Q.updateRoot);
Jt = Le.to({}, { duration: 0 });
var $n = function (t, e) {
    for (var i = t._pt; i && i.p !== e && i.op !== e && i.fp !== e; )
      i = i._next;
    return i;
  },
  Zn = function (t, e) {
    var i = t._targets,
      r,
      s,
      n;
    for (r in e)
      for (s = i.length; s--; )
        (n = t._ptLookup[s][r]),
          n &&
            (n = n.d) &&
            (n._pt && (n = $n(n, r)),
            n && n.modifier && n.modifier(e[r], t, i[s], r));
  },
  $e = function (t, e) {
    return {
      name: t,
      headless: 1,
      rawVars: 1,
      init: function (r, s, n) {
        n._onInit = function (a) {
          var l, h;
          if (
            (V(s) &&
              ((l = {}),
              J(s, function (c) {
                return (l[c] = 1);
              }),
              (s = l)),
            e)
          ) {
            l = {};
            for (h in s) l[h] = e(s[h]);
            s = l;
          }
          Zn(a, s);
        };
      }
    };
  },
  tt =
    Le.registerPlugin(
      {
        name: "attr",
        init: function (t, e, i, r, s) {
          var n, a, l;
          this.tween = i;
          for (n in e)
            (l = t.getAttribute(n) || ""),
              (a = this.add(
                t,
                "setAttribute",
                (l || 0) + "",
                e[n],
                r,
                s,
                0,
                0,
                n
              )),
              (a.op = n),
              (a.b = l),
              this._props.push(n);
        },
        render: function (t, e) {
          for (var i = e._pt; i; )
            q ? i.set(i.t, i.p, i.b, i) : i.r(t, i.d), (i = i._next);
        }
      },
      {
        name: "endArray",
        headless: 1,
        init: function (t, e) {
          for (var i = e.length; i--; )
            this.add(t, i, t[i] || 0, e[i], 0, 0, 0, 0, 0, 1);
        }
      },
      $e("roundProps", di),
      $e("modifiers"),
      $e("snap", Jr)
    ) || Le;
U.version = Q.version = tt.version = "3.13.0";
Fr = 1;
Si() && ne();
P.Power0;
P.Power1;
P.Power2;
P.Power3;
P.Power4;
P.Linear;
P.Quad;
P.Cubic;
P.Quart;
P.Quint;
P.Strong;
P.Elastic;
P.Back;
P.SteppedEase;
P.Bounce;
P.Sine;
P.Expo;
P.Circ;
/*!
 * CSSPlugin 3.13.0
 * https://gsap.com
 *
 * Copyright 2008-2025, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
 */ var nr,
  Tt,
  Zt,
  zi,
  Ut,
  or,
  Li,
  to = function () {
    return typeof window < "u";
  },
  wt = {},
  Nt = 180 / Math.PI,
  te = Math.PI / 180,
  Qt = Math.atan2,
  ar = 1e8,
  Fi = /([A-Z])/g,
  eo = /(left|right|width|margin|padding|x)/i,
  io = /[\s,\(]\S/,
  pt = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
  },
  mi = function (t, e) {
    return e.set(e.t, e.p, Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u, e);
  },
  ro = function (t, e) {
    return e.set(
      e.t,
      e.p,
      t === 1 ? e.e : Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u,
      e
    );
  },
  so = function (t, e) {
    return e.set(
      e.t,
      e.p,
      t ? Math.round((e.s + e.c * t) * 1e4) / 1e4 + e.u : e.b,
      e
    );
  },
  no = function (t, e) {
    var i = e.s + e.c * t;
    e.set(e.t, e.p, ~~(i + (i < 0 ? -0.5 : 0.5)) + e.u, e);
  },
  vs = function (t, e) {
    return e.set(e.t, e.p, t ? e.e : e.b, e);
  },
  ys = function (t, e) {
    return e.set(e.t, e.p, t !== 1 ? e.b : e.e, e);
  },
  oo = function (t, e, i) {
    return (t.style[e] = i);
  },
  ao = function (t, e, i) {
    return t.style.setProperty(e, i);
  },
  lo = function (t, e, i) {
    return (t._gsap[e] = i);
  },
  ho = function (t, e, i) {
    return (t._gsap.scaleX = t._gsap.scaleY = i);
  },
  co = function (t, e, i, r, s) {
    var n = t._gsap;
    (n.scaleX = n.scaleY = i), n.renderTransform(s, n);
  },
  uo = function (t, e, i, r, s) {
    var n = t._gsap;
    (n[e] = i), n.renderTransform(s, n);
  },
  F = "transform",
  Z = F + "Origin",
  fo = function o(t, e) {
    var i = this,
      r = this.target,
      s = r.style,
      n = r._gsap;
    if (t in wt && s) {
      if (((this.tfm = this.tfm || {}), t !== "transform"))
        (t = pt[t] || t),
          ~t.indexOf(",")
            ? t.split(",").forEach(function (a) {
                return (i.tfm[a] = yt(r, a));
              })
            : (this.tfm[t] = n.x ? n[t] : yt(r, t)),
          t === Z && (this.tfm.zOrigin = n.zOrigin);
      else
        return pt.transform.split(",").forEach(function (a) {
          return o.call(i, a, e);
        });
      if (this.props.indexOf(F) >= 0) return;
      n.svg &&
        ((this.svgo = r.getAttribute("data-svg-origin")),
        this.props.push(Z, e, "")),
        (t = F);
    }
    (s || e) && this.props.push(t, e, s[t]);
  },
  xs = function (t) {
    t.translate &&
      (t.removeProperty("translate"),
      t.removeProperty("scale"),
      t.removeProperty("rotate"));
  },
  po = function () {
    var t = this.props,
      e = this.target,
      i = e.style,
      r = e._gsap,
      s,
      n;
    for (s = 0; s < t.length; s += 3)
      t[s + 1]
        ? t[s + 1] === 2
          ? e[t[s]](t[s + 2])
          : (e[t[s]] = t[s + 2])
        : t[s + 2]
        ? (i[t[s]] = t[s + 2])
        : i.removeProperty(
            t[s].substr(0, 2) === "--"
              ? t[s]
              : t[s].replace(Fi, "-$1").toLowerCase()
          );
    if (this.tfm) {
      for (n in this.tfm) r[n] = this.tfm[n];
      r.svg &&
        (r.renderTransform(),
        e.setAttribute("data-svg-origin", this.svgo || "")),
        (s = Li()),
        (!s || !s.isStart) &&
          !i[F] &&
          (xs(i),
          r.zOrigin &&
            i[Z] &&
            ((i[Z] += " " + r.zOrigin + "px"),
            (r.zOrigin = 0),
            r.renderTransform()),
          (r.uncache = 1));
    }
  },
  ws = function (t, e) {
    var i = { target: t, props: [], revert: po, save: fo };
    return (
      t._gsap || tt.core.getCache(t),
      e &&
        t.style &&
        t.nodeType &&
        e.split(",").forEach(function (r) {
          return i.save(r);
        }),
      i
    );
  },
  Ss,
  gi = function (t, e) {
    var i = Tt.createElementNS
      ? Tt.createElementNS(
          (e || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
          t
        )
      : Tt.createElement(t);
    return i && i.style ? i : Tt.createElement(t);
  },
  ct = function o(t, e, i) {
    var r = getComputedStyle(t);
    return (
      r[e] ||
      r.getPropertyValue(e.replace(Fi, "-$1").toLowerCase()) ||
      r.getPropertyValue(e) ||
      (!i && o(t, oe(e) || e, 1)) ||
      ""
    );
  },
  lr = "O,Moz,ms,Ms,Webkit".split(","),
  oe = function (t, e, i) {
    var r = e || Ut,
      s = r.style,
      n = 5;
    if (t in s && !i) return t;
    for (
      t = t.charAt(0).toUpperCase() + t.substr(1);
      n-- && !(lr[n] + t in s);

    );
    return n < 0 ? null : (n === 3 ? "ms" : n >= 0 ? lr[n] : "") + t;
  },
  vi = function () {
    to() &&
      window.document &&
      ((nr = window),
      (Tt = nr.document),
      (Zt = Tt.documentElement),
      (Ut = gi("div") || { style: {} }),
      gi("div"),
      (F = oe(F)),
      (Z = F + "Origin"),
      (Ut.style.cssText =
        "border-width:0;line-height:0;position:absolute;padding:0"),
      (Ss = !!oe("perspective")),
      (Li = tt.core.reverting),
      (zi = 1));
  },
  hr = function (t) {
    var e = t.ownerSVGElement,
      i = gi(
        "svg",
        (e && e.getAttribute("xmlns")) || "http://www.w3.org/2000/svg"
      ),
      r = t.cloneNode(!0),
      s;
    (r.style.display = "block"), i.appendChild(r), Zt.appendChild(i);
    try {
      s = r.getBBox();
    } catch {}
    return i.removeChild(r), Zt.removeChild(i), s;
  },
  cr = function (t, e) {
    for (var i = e.length; i--; )
      if (t.hasAttribute(e[i])) return t.getAttribute(e[i]);
  },
  bs = function (t) {
    var e, i;
    try {
      e = t.getBBox();
    } catch {
      (e = hr(t)), (i = 1);
    }
    return (
      (e && (e.width || e.height)) || i || (e = hr(t)),
      e && !e.width && !e.x && !e.y
        ? {
            x: +cr(t, ["x", "cx", "x1"]) || 0,
            y: +cr(t, ["y", "cy", "y1"]) || 0,
            width: 0,
            height: 0
          }
        : e
    );
  },
  Ts = function (t) {
    return !!(t.getCTM && (!t.parentNode || t.ownerSVGElement) && bs(t));
  },
  Ht = function (t, e) {
    if (e) {
      var i = t.style,
        r;
      e in wt && e !== Z && (e = F),
        i.removeProperty
          ? ((r = e.substr(0, 2)),
            (r === "ms" || e.substr(0, 6) === "webkit") && (e = "-" + e),
            i.removeProperty(
              r === "--" ? e : e.replace(Fi, "-$1").toLowerCase()
            ))
          : i.removeAttribute(e);
    }
  },
  Mt = function (t, e, i, r, s, n) {
    var a = new $(t._pt, e, i, 0, 1, n ? ys : vs);
    return (t._pt = a), (a.b = r), (a.e = s), t._props.push(i), a;
  },
  ur = { deg: 1, rad: 1, turn: 1 },
  _o = { grid: 1, flex: 1 },
  At = function o(t, e, i, r) {
    var s = parseFloat(i) || 0,
      n = (i + "").trim().substr((s + "").length) || "px",
      a = Ut.style,
      l = eo.test(e),
      h = t.tagName.toLowerCase() === "svg",
      c = (h ? "client" : "offset") + (l ? "Width" : "Height"),
      u = 100,
      d = r === "px",
      p = r === "%",
      _,
      f,
      m,
      v;
    if (r === n || !s || ur[r] || ur[n]) return s;
    if (
      (n !== "px" && !d && (s = o(t, e, i, "px")),
      (v = t.getCTM && Ts(t)),
      (p || n === "%") && (wt[e] || ~e.indexOf("adius")))
    )
      return (
        (_ = v ? t.getBBox()[l ? "width" : "height"] : t[c]),
        N(p ? (s / _) * u : (s / 100) * _)
      );
    if (
      ((a[l ? "width" : "height"] = u + (d ? n : r)),
      (f =
        (r !== "rem" && ~e.indexOf("adius")) ||
        (r === "em" && t.appendChild && !h)
          ? t
          : t.parentNode),
      v && (f = (t.ownerSVGElement || {}).parentNode),
      (!f || f === Tt || !f.appendChild) && (f = Tt.body),
      (m = f._gsap),
      m && p && m.width && l && m.time === it.time && !m.uncache)
    )
      return N((s / m.width) * u);
    if (p && (e === "height" || e === "width")) {
      var g = t.style[e];
      (t.style[e] = u + r), (_ = t[c]), g ? (t.style[e] = g) : Ht(t, e);
    } else
      (p || n === "%") &&
        !_o[ct(f, "display")] &&
        (a.position = ct(t, "position")),
        f === t && (a.position = "static"),
        f.appendChild(Ut),
        (_ = Ut[c]),
        f.removeChild(Ut),
        (a.position = "absolute");
    return (
      l && p && ((m = Yt(f)), (m.time = it.time), (m.width = f[c])),
      N(d ? (_ * s) / u : _ && s ? (u / _) * s : 0)
    );
  },
  yt = function (t, e, i, r) {
    var s;
    return (
      zi || vi(),
      e in pt &&
        e !== "transform" &&
        ((e = pt[e]), ~e.indexOf(",") && (e = e.split(",")[0])),
      wt[e] && e !== "transform"
        ? ((s = be(t, r)),
          (s =
            e !== "transformOrigin"
              ? s[e]
              : s.svg
              ? s.origin
              : Ie(ct(t, Z)) + " " + s.zOrigin + "px"))
        : ((s = t.style[e]),
          (!s || s === "auto" || r || ~(s + "").indexOf("calc(")) &&
            (s =
              (Fe[e] && Fe[e](t, e, i)) ||
              ct(t, e) ||
              Ur(t, e) ||
              (e === "opacity" ? 1 : 0))),
      i && !~(s + "").trim().indexOf(" ") ? At(t, e, s, i) + i : s
    );
  },
  mo = function (t, e, i, r) {
    if (!i || i === "none") {
      var s = oe(e, t, 1),
        n = s && ct(t, s, 1);
      n && n !== i
        ? ((e = s), (i = n))
        : e === "borderColor" && (i = ct(t, "borderTopColor"));
    }
    var a = new $(this._pt, t.style, e, 0, 1, _s),
      l = 0,
      h = 0,
      c,
      u,
      d,
      p,
      _,
      f,
      m,
      v,
      g,
      y,
      w,
      x;
    if (
      ((a.b = i),
      (a.e = r),
      (i += ""),
      (r += ""),
      r.substring(0, 6) === "var(--" &&
        (r = ct(t, r.substring(4, r.indexOf(")")))),
      r === "auto" &&
        ((f = t.style[e]),
        (t.style[e] = r),
        (r = ct(t, e) || r),
        f ? (t.style[e] = f) : Ht(t, e)),
      (c = [i, r]),
      ns(c),
      (i = c[0]),
      (r = c[1]),
      (d = i.match(Kt) || []),
      (x = r.match(Kt) || []),
      x.length)
    ) {
      for (; (u = Kt.exec(r)); )
        (m = u[0]),
          (g = r.substring(l, u.index)),
          _
            ? (_ = (_ + 1) % 5)
            : (g.substr(-5) === "rgba(" || g.substr(-5) === "hsla(") && (_ = 1),
          m !== (f = d[h++] || "") &&
            ((p = parseFloat(f) || 0),
            (w = f.substr((p + "").length)),
            m.charAt(1) === "=" && (m = $t(p, m) + w),
            (v = parseFloat(m)),
            (y = m.substr((v + "").length)),
            (l = Kt.lastIndex - y.length),
            y ||
              ((y = y || st.units[e] || w),
              l === r.length && ((r += y), (a.e += y))),
            w !== y && (p = At(t, e, f, y) || 0),
            (a._pt = {
              _next: a._pt,
              p: g || h === 1 ? g : ",",
              s: p,
              c: v - p,
              m: (_ && _ < 4) || e === "zIndex" ? Math.round : 0
            }));
      a.c = l < r.length ? r.substring(l, r.length) : "";
    } else a.r = e === "display" && r === "none" ? ys : vs;
    return zr.test(r) && (a.e = 0), (this._pt = a), a;
  },
  fr = { top: "0%", bottom: "100%", left: "0%", right: "100%", center: "50%" },
  go = function (t) {
    var e = t.split(" "),
      i = e[0],
      r = e[1] || "50%";
    return (
      (i === "top" || i === "bottom" || r === "left" || r === "right") &&
        ((t = i), (i = r), (r = t)),
      (e[0] = fr[i] || i),
      (e[1] = fr[r] || r),
      e.join(" ")
    );
  },
  vo = function (t, e) {
    if (e.tween && e.tween._time === e.tween._dur) {
      var i = e.t,
        r = i.style,
        s = e.u,
        n = i._gsap,
        a,
        l,
        h;
      if (s === "all" || s === !0) (r.cssText = ""), (l = 1);
      else
        for (s = s.split(","), h = s.length; --h > -1; )
          (a = s[h]),
            wt[a] && ((l = 1), (a = a === "transformOrigin" ? Z : F)),
            Ht(i, a);
      l &&
        (Ht(i, F),
        n &&
          (n.svg && i.removeAttribute("transform"),
          (r.scale = r.rotate = r.translate = "none"),
          be(i, 1),
          (n.uncache = 1),
          xs(r)));
    }
  },
  Fe = {
    clearProps: function (t, e, i, r, s) {
      if (s.data !== "isFromStart") {
        var n = (t._pt = new $(t._pt, e, i, 0, 0, vo));
        return (n.u = r), (n.pr = -10), (n.tween = s), t._props.push(i), 1;
      }
    }
  },
  Se = [1, 0, 0, 1, 0, 0],
  Ms = {},
  Es = function (t) {
    return t === "matrix(1, 0, 0, 1, 0, 0)" || t === "none" || !t;
  },
  dr = function (t) {
    var e = ct(t, F);
    return Es(e) ? Se : e.substr(7).match(Dr).map(N);
  },
  Ii = function (t, e) {
    var i = t._gsap || Yt(t),
      r = t.style,
      s = dr(t),
      n,
      a,
      l,
      h;
    return i.svg && t.getAttribute("transform")
      ? ((l = t.transform.baseVal.consolidate().matrix),
        (s = [l.a, l.b, l.c, l.d, l.e, l.f]),
        s.join(",") === "1,0,0,1,0,0" ? Se : s)
      : (s === Se &&
          !t.offsetParent &&
          t !== Zt &&
          !i.svg &&
          ((l = r.display),
          (r.display = "block"),
          (n = t.parentNode),
          (!n || (!t.offsetParent && !t.getBoundingClientRect().width)) &&
            ((h = 1), (a = t.nextElementSibling), Zt.appendChild(t)),
          (s = dr(t)),
          l ? (r.display = l) : Ht(t, "display"),
          h &&
            (a
              ? n.insertBefore(t, a)
              : n
              ? n.appendChild(t)
              : Zt.removeChild(t))),
        e && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
  },
  yi = function (t, e, i, r, s, n) {
    var a = t._gsap,
      l = s || Ii(t, !0),
      h = a.xOrigin || 0,
      c = a.yOrigin || 0,
      u = a.xOffset || 0,
      d = a.yOffset || 0,
      p = l[0],
      _ = l[1],
      f = l[2],
      m = l[3],
      v = l[4],
      g = l[5],
      y = e.split(" "),
      w = parseFloat(y[0]) || 0,
      x = parseFloat(y[1]) || 0,
      b,
      T,
      M,
      S;
    i
      ? l !== Se &&
        (T = p * m - _ * f) &&
        ((M = w * (m / T) + x * (-f / T) + (f * g - m * v) / T),
        (S = w * (-_ / T) + x * (p / T) - (p * g - _ * v) / T),
        (w = M),
        (x = S))
      : ((b = bs(t)),
        (w = b.x + (~y[0].indexOf("%") ? (w / 100) * b.width : w)),
        (x = b.y + (~(y[1] || y[0]).indexOf("%") ? (x / 100) * b.height : x))),
      r || (r !== !1 && a.smooth)
        ? ((v = w - h),
          (g = x - c),
          (a.xOffset = u + (v * p + g * f) - v),
          (a.yOffset = d + (v * _ + g * m) - g))
        : (a.xOffset = a.yOffset = 0),
      (a.xOrigin = w),
      (a.yOrigin = x),
      (a.smooth = !!r),
      (a.origin = e),
      (a.originIsAbsolute = !!i),
      (t.style[Z] = "0px 0px"),
      n &&
        (Mt(n, a, "xOrigin", h, w),
        Mt(n, a, "yOrigin", c, x),
        Mt(n, a, "xOffset", u, a.xOffset),
        Mt(n, a, "yOffset", d, a.yOffset)),
      t.setAttribute("data-svg-origin", w + " " + x);
  },
  be = function (t, e) {
    var i = t._gsap || new hs(t);
    if ("x" in i && !e && !i.uncache) return i;
    var r = t.style,
      s = i.scaleX < 0,
      n = "px",
      a = "deg",
      l = getComputedStyle(t),
      h = ct(t, Z) || "0",
      c,
      u,
      d,
      p,
      _,
      f,
      m,
      v,
      g,
      y,
      w,
      x,
      b,
      T,
      M,
      S,
      O,
      k,
      R,
      D,
      H,
      X,
      B,
      W,
      ut,
      Me,
      ae,
      le,
      kt,
      Ni,
      mt,
      Rt;
    return (
      (c = u = d = f = m = v = g = y = w = 0),
      (p = _ = 1),
      (i.svg = !!(t.getCTM && Ts(t))),
      l.translate &&
        ((l.translate !== "none" ||
          l.scale !== "none" ||
          l.rotate !== "none") &&
          (r[F] =
            (l.translate !== "none"
              ? "translate3d(" +
                (l.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                ") "
              : "") +
            (l.rotate !== "none" ? "rotate(" + l.rotate + ") " : "") +
            (l.scale !== "none"
              ? "scale(" + l.scale.split(" ").join(",") + ") "
              : "") +
            (l[F] !== "none" ? l[F] : "")),
        (r.scale = r.rotate = r.translate = "none")),
      (T = Ii(t, i.svg)),
      i.svg &&
        (i.uncache
          ? ((ut = t.getBBox()),
            (h = i.xOrigin - ut.x + "px " + (i.yOrigin - ut.y) + "px"),
            (W = ""))
          : (W = !e && t.getAttribute("data-svg-origin")),
        yi(t, W || h, !!W || i.originIsAbsolute, i.smooth !== !1, T)),
      (x = i.xOrigin || 0),
      (b = i.yOrigin || 0),
      T !== Se &&
        ((k = T[0]),
        (R = T[1]),
        (D = T[2]),
        (H = T[3]),
        (c = X = T[4]),
        (u = B = T[5]),
        T.length === 6
          ? ((p = Math.sqrt(k * k + R * R)),
            (_ = Math.sqrt(H * H + D * D)),
            (f = k || R ? Qt(R, k) * Nt : 0),
            (g = D || H ? Qt(D, H) * Nt + f : 0),
            g && (_ *= Math.abs(Math.cos(g * te))),
            i.svg && ((c -= x - (x * k + b * D)), (u -= b - (x * R + b * H))))
          : ((Rt = T[6]),
            (Ni = T[7]),
            (ae = T[8]),
            (le = T[9]),
            (kt = T[10]),
            (mt = T[11]),
            (c = T[12]),
            (u = T[13]),
            (d = T[14]),
            (M = Qt(Rt, kt)),
            (m = M * Nt),
            M &&
              ((S = Math.cos(-M)),
              (O = Math.sin(-M)),
              (W = X * S + ae * O),
              (ut = B * S + le * O),
              (Me = Rt * S + kt * O),
              (ae = X * -O + ae * S),
              (le = B * -O + le * S),
              (kt = Rt * -O + kt * S),
              (mt = Ni * -O + mt * S),
              (X = W),
              (B = ut),
              (Rt = Me)),
            (M = Qt(-D, kt)),
            (v = M * Nt),
            M &&
              ((S = Math.cos(-M)),
              (O = Math.sin(-M)),
              (W = k * S - ae * O),
              (ut = R * S - le * O),
              (Me = D * S - kt * O),
              (mt = H * O + mt * S),
              (k = W),
              (R = ut),
              (D = Me)),
            (M = Qt(R, k)),
            (f = M * Nt),
            M &&
              ((S = Math.cos(M)),
              (O = Math.sin(M)),
              (W = k * S + R * O),
              (ut = X * S + B * O),
              (R = R * S - k * O),
              (B = B * S - X * O),
              (k = W),
              (X = ut)),
            m &&
              Math.abs(m) + Math.abs(f) > 359.9 &&
              ((m = f = 0), (v = 180 - v)),
            (p = N(Math.sqrt(k * k + R * R + D * D))),
            (_ = N(Math.sqrt(B * B + Rt * Rt))),
            (M = Qt(X, B)),
            (g = Math.abs(M) > 2e-4 ? M * Nt : 0),
            (w = mt ? 1 / (mt < 0 ? -mt : mt) : 0)),
        i.svg &&
          ((W = t.getAttribute("transform")),
          (i.forceCSS = t.setAttribute("transform", "") || !Es(ct(t, F))),
          W && t.setAttribute("transform", W))),
      Math.abs(g) > 90 &&
        Math.abs(g) < 270 &&
        (s
          ? ((p *= -1), (g += f <= 0 ? 180 : -180), (f += f <= 0 ? 180 : -180))
          : ((_ *= -1), (g += g <= 0 ? 180 : -180))),
      (e = e || i.uncache),
      (i.x =
        c -
        ((i.xPercent =
          c &&
          ((!e && i.xPercent) ||
            (Math.round(t.offsetWidth / 2) === Math.round(-c) ? -50 : 0)))
          ? (t.offsetWidth * i.xPercent) / 100
          : 0) +
        n),
      (i.y =
        u -
        ((i.yPercent =
          u &&
          ((!e && i.yPercent) ||
            (Math.round(t.offsetHeight / 2) === Math.round(-u) ? -50 : 0)))
          ? (t.offsetHeight * i.yPercent) / 100
          : 0) +
        n),
      (i.z = d + n),
      (i.scaleX = N(p)),
      (i.scaleY = N(_)),
      (i.rotation = N(f) + a),
      (i.rotationX = N(m) + a),
      (i.rotationY = N(v) + a),
      (i.skewX = g + a),
      (i.skewY = y + a),
      (i.transformPerspective = w + n),
      (i.zOrigin = parseFloat(h.split(" ")[2]) || (!e && i.zOrigin) || 0) &&
        (r[Z] = Ie(h)),
      (i.xOffset = i.yOffset = 0),
      (i.force3D = st.force3D),
      (i.renderTransform = i.svg ? xo : Ss ? Ps : yo),
      (i.uncache = 0),
      i
    );
  },
  Ie = function (t) {
    return (t = t.split(" "))[0] + " " + t[1];
  },
  Ze = function (t, e, i) {
    var r = G(e);
    return N(parseFloat(e) + parseFloat(At(t, "x", i + "px", r))) + r;
  },
  yo = function (t, e) {
    (e.z = "0px"),
      (e.rotationY = e.rotationX = "0deg"),
      (e.force3D = 0),
      Ps(t, e);
  },
  zt = "0deg",
  he = "0px",
  Lt = ") ",
  Ps = function (t, e) {
    var i = e || this,
      r = i.xPercent,
      s = i.yPercent,
      n = i.x,
      a = i.y,
      l = i.z,
      h = i.rotation,
      c = i.rotationY,
      u = i.rotationX,
      d = i.skewX,
      p = i.skewY,
      _ = i.scaleX,
      f = i.scaleY,
      m = i.transformPerspective,
      v = i.force3D,
      g = i.target,
      y = i.zOrigin,
      w = "",
      x = (v === "auto" && t && t !== 1) || v === !0;
    if (y && (u !== zt || c !== zt)) {
      var b = parseFloat(c) * te,
        T = Math.sin(b),
        M = Math.cos(b),
        S;
      (b = parseFloat(u) * te),
        (S = Math.cos(b)),
        (n = Ze(g, n, T * S * -y)),
        (a = Ze(g, a, -Math.sin(b) * -y)),
        (l = Ze(g, l, M * S * -y + y));
    }
    m !== he && (w += "perspective(" + m + Lt),
      (r || s) && (w += "translate(" + r + "%, " + s + "%) "),
      (x || n !== he || a !== he || l !== he) &&
        (w +=
          l !== he || x
            ? "translate3d(" + n + ", " + a + ", " + l + ") "
            : "translate(" + n + ", " + a + Lt),
      h !== zt && (w += "rotate(" + h + Lt),
      c !== zt && (w += "rotateY(" + c + Lt),
      u !== zt && (w += "rotateX(" + u + Lt),
      (d !== zt || p !== zt) && (w += "skew(" + d + ", " + p + Lt),
      (_ !== 1 || f !== 1) && (w += "scale(" + _ + ", " + f + Lt),
      (g.style[F] = w || "translate(0, 0)");
  },
  xo = function (t, e) {
    var i = e || this,
      r = i.xPercent,
      s = i.yPercent,
      n = i.x,
      a = i.y,
      l = i.rotation,
      h = i.skewX,
      c = i.skewY,
      u = i.scaleX,
      d = i.scaleY,
      p = i.target,
      _ = i.xOrigin,
      f = i.yOrigin,
      m = i.xOffset,
      v = i.yOffset,
      g = i.forceCSS,
      y = parseFloat(n),
      w = parseFloat(a),
      x,
      b,
      T,
      M,
      S;
    (l = parseFloat(l)),
      (h = parseFloat(h)),
      (c = parseFloat(c)),
      c && ((c = parseFloat(c)), (h += c), (l += c)),
      l || h
        ? ((l *= te),
          (h *= te),
          (x = Math.cos(l) * u),
          (b = Math.sin(l) * u),
          (T = Math.sin(l - h) * -d),
          (M = Math.cos(l - h) * d),
          h &&
            ((c *= te),
            (S = Math.tan(h - c)),
            (S = Math.sqrt(1 + S * S)),
            (T *= S),
            (M *= S),
            c &&
              ((S = Math.tan(c)),
              (S = Math.sqrt(1 + S * S)),
              (x *= S),
              (b *= S))),
          (x = N(x)),
          (b = N(b)),
          (T = N(T)),
          (M = N(M)))
        : ((x = u), (M = d), (b = T = 0)),
      ((y && !~(n + "").indexOf("px")) || (w && !~(a + "").indexOf("px"))) &&
        ((y = At(p, "x", n, "px")), (w = At(p, "y", a, "px"))),
      (_ || f || m || v) &&
        ((y = N(y + _ - (_ * x + f * T) + m)),
        (w = N(w + f - (_ * b + f * M) + v))),
      (r || s) &&
        ((S = p.getBBox()),
        (y = N(y + (r / 100) * S.width)),
        (w = N(w + (s / 100) * S.height))),
      (S =
        "matrix(" + x + "," + b + "," + T + "," + M + "," + y + "," + w + ")"),
      p.setAttribute("transform", S),
      g && (p.style[F] = S);
  },
  wo = function (t, e, i, r, s) {
    var n = 360,
      a = V(s),
      l = parseFloat(s) * (a && ~s.indexOf("rad") ? Nt : 1),
      h = l - r,
      c = r + h + "deg",
      u,
      d;
    return (
      a &&
        ((u = s.split("_")[1]),
        u === "short" && ((h %= n), h !== h % (n / 2) && (h += h < 0 ? n : -n)),
        u === "cw" && h < 0
          ? (h = ((h + n * ar) % n) - ~~(h / n) * n)
          : u === "ccw" && h > 0 && (h = ((h - n * ar) % n) - ~~(h / n) * n)),
      (t._pt = d = new $(t._pt, e, i, r, h, ro)),
      (d.e = c),
      (d.u = "deg"),
      t._props.push(i),
      d
    );
  },
  pr = function (t, e) {
    for (var i in e) t[i] = e[i];
    return t;
  },
  So = function (t, e, i) {
    var r = pr({}, i._gsap),
      s = "perspective,force3D,transformOrigin,svgOrigin",
      n = i.style,
      a,
      l,
      h,
      c,
      u,
      d,
      p,
      _;
    r.svg
      ? ((h = i.getAttribute("transform")),
        i.setAttribute("transform", ""),
        (n[F] = e),
        (a = be(i, 1)),
        Ht(i, F),
        i.setAttribute("transform", h))
      : ((h = getComputedStyle(i)[F]), (n[F] = e), (a = be(i, 1)), (n[F] = h));
    for (l in wt)
      (h = r[l]),
        (c = a[l]),
        h !== c &&
          s.indexOf(l) < 0 &&
          ((p = G(h)),
          (_ = G(c)),
          (u = p !== _ ? At(i, l, h, _) : parseFloat(h)),
          (d = parseFloat(c)),
          (t._pt = new $(t._pt, a, l, u, d - u, mi)),
          (t._pt.u = _ || 0),
          t._props.push(l));
    pr(a, r);
  };
J("padding,margin,Width,Radius", function (o, t) {
  var e = "Top",
    i = "Right",
    r = "Bottom",
    s = "Left",
    n = (t < 3 ? [e, i, r, s] : [e + s, e + i, r + i, r + s]).map(function (a) {
      return t < 2 ? o + a : "border" + a + o;
    });
  Fe[t > 1 ? "border" + o : o] = function (a, l, h, c, u) {
    var d, p;
    if (arguments.length < 4)
      return (
        (d = n.map(function (_) {
          return yt(a, _, h);
        })),
        (p = d.join(" ")),
        p.split(d[0]).length === 5 ? d[0] : p
      );
    (d = (c + "").split(" ")),
      (p = {}),
      n.forEach(function (_, f) {
        return (p[_] = d[f] = d[f] || d[((f - 1) / 2) | 0]);
      }),
      a.init(l, p, u);
  };
});
var Os = {
  name: "css",
  register: vi,
  targetTest: function (t) {
    return t.style && t.nodeType;
  },
  init: function (t, e, i, r, s) {
    var n = this._props,
      a = t.style,
      l = i.vars.startAt,
      h,
      c,
      u,
      d,
      p,
      _,
      f,
      m,
      v,
      g,
      y,
      w,
      x,
      b,
      T,
      M;
    zi || vi(),
      (this.styles = this.styles || ws(t)),
      (M = this.styles.props),
      (this.tween = i);
    for (f in e)
      if (f !== "autoRound" && ((c = e[f]), !(et[f] && cs(f, e, i, r, t, s)))) {
        if (
          ((p = typeof c),
          (_ = Fe[f]),
          p === "function" && ((c = c.call(i, r, t, s)), (p = typeof c)),
          p === "string" && ~c.indexOf("random(") && (c = ye(c)),
          _)
        )
          _(this, t, f, c, i) && (T = 1);
        else if (f.substr(0, 2) === "--")
          (h = (getComputedStyle(t).getPropertyValue(f) + "").trim()),
            (c += ""),
            (Pt.lastIndex = 0),
            Pt.test(h) || ((m = G(h)), (v = G(c))),
            v ? m !== v && (h = At(t, f, h, v) + v) : m && (c += m),
            this.add(a, "setProperty", h, c, r, s, 0, 0, f),
            n.push(f),
            M.push(f, 0, a[f]);
        else if (p !== "undefined") {
          if (
            (l && f in l
              ? ((h = typeof l[f] == "function" ? l[f].call(i, r, t, s) : l[f]),
                V(h) && ~h.indexOf("random(") && (h = ye(h)),
                G(h + "") ||
                  h === "auto" ||
                  (h += st.units[f] || G(yt(t, f)) || ""),
                (h + "").charAt(1) === "=" && (h = yt(t, f)))
              : (h = yt(t, f)),
            (d = parseFloat(h)),
            (g = p === "string" && c.charAt(1) === "=" && c.substr(0, 2)),
            g && (c = c.substr(2)),
            (u = parseFloat(c)),
            f in pt &&
              (f === "autoAlpha" &&
                (d === 1 && yt(t, "visibility") === "hidden" && u && (d = 0),
                M.push("visibility", 0, a.visibility),
                Mt(
                  this,
                  a,
                  "visibility",
                  d ? "inherit" : "hidden",
                  u ? "inherit" : "hidden",
                  !u
                )),
              f !== "scale" &&
                f !== "transform" &&
                ((f = pt[f]), ~f.indexOf(",") && (f = f.split(",")[0]))),
            (y = f in wt),
            y)
          ) {
            if (
              (this.styles.save(f),
              p === "string" &&
                c.substring(0, 6) === "var(--" &&
                ((c = ct(t, c.substring(4, c.indexOf(")")))),
                (u = parseFloat(c))),
              w ||
                ((x = t._gsap),
                (x.renderTransform && !e.parseTransform) ||
                  be(t, e.parseTransform),
                (b = e.smoothOrigin !== !1 && x.smooth),
                (w = this._pt =
                  new $(this._pt, a, F, 0, 1, x.renderTransform, x, 0, -1)),
                (w.dep = 1)),
              f === "scale")
            )
              (this._pt = new $(
                this._pt,
                x,
                "scaleY",
                x.scaleY,
                (g ? $t(x.scaleY, g + u) : u) - x.scaleY || 0,
                mi
              )),
                (this._pt.u = 0),
                n.push("scaleY", f),
                (f += "X");
            else if (f === "transformOrigin") {
              M.push(Z, 0, a[Z]),
                (c = go(c)),
                x.svg
                  ? yi(t, c, 0, b, 0, this)
                  : ((v = parseFloat(c.split(" ")[2]) || 0),
                    v !== x.zOrigin && Mt(this, x, "zOrigin", x.zOrigin, v),
                    Mt(this, a, f, Ie(h), Ie(c)));
              continue;
            } else if (f === "svgOrigin") {
              yi(t, c, 1, b, 0, this);
              continue;
            } else if (f in Ms) {
              wo(this, x, f, d, g ? $t(d, g + c) : c);
              continue;
            } else if (f === "smoothOrigin") {
              Mt(this, x, "smooth", x.smooth, c);
              continue;
            } else if (f === "force3D") {
              x[f] = c;
              continue;
            } else if (f === "transform") {
              So(this, c, t);
              continue;
            }
          } else f in a || (f = oe(f) || f);
          if (y || ((u || u === 0) && (d || d === 0) && !io.test(c) && f in a))
            (m = (h + "").substr((d + "").length)),
              u || (u = 0),
              (v = G(c) || (f in st.units ? st.units[f] : m)),
              m !== v && (d = At(t, f, h, v)),
              (this._pt = new $(
                this._pt,
                y ? x : a,
                f,
                d,
                (g ? $t(d, g + u) : u) - d,
                !y && (v === "px" || f === "zIndex") && e.autoRound !== !1
                  ? no
                  : mi
              )),
              (this._pt.u = v || 0),
              m !== v && v !== "%" && ((this._pt.b = h), (this._pt.r = so));
          else if (f in a) mo.call(this, t, f, h, g ? g + c : c);
          else if (f in t) this.add(t, f, h || t[f], g ? g + c : c, r, s);
          else if (f !== "parseTransform") {
            Ti(f, c);
            continue;
          }
          y ||
            (f in a
              ? M.push(f, 0, a[f])
              : typeof t[f] == "function"
              ? M.push(f, 2, t[f]())
              : M.push(f, 1, h || t[f])),
            n.push(f);
        }
      }
    T && ms(this);
  },
  render: function (t, e) {
    if (e.tween._time || !Li())
      for (var i = e._pt; i; ) i.r(t, i.d), (i = i._next);
    else e.styles.revert();
  },
  get: yt,
  aliases: pt,
  getSetter: function (t, e, i) {
    var r = pt[e];
    return (
      r && r.indexOf(",") < 0 && (e = r),
      e in wt && e !== Z && (t._gsap.x || yt(t, "x"))
        ? i && or === i
          ? e === "scale"
            ? ho
            : lo
          : (or = i || {}) && (e === "scale" ? co : uo)
        : t.style && !wi(t.style[e])
        ? oo
        : ~e.indexOf("-")
        ? ao
        : Ri(t, e)
    );
  },
  core: { _removeProperty: Ht, _getMatrix: Ii }
};
tt.utils.checkPrefix = oe;
tt.core.getStyleSaver = ws;
(function (o, t, e, i) {
  var r = J(o + "," + t + "," + e, function (s) {
    wt[s] = 1;
  });
  J(t, function (s) {
    (st.units[s] = "deg"), (Ms[s] = 1);
  }),
    (pt[r[13]] = o + "," + t),
    J(i, function (s) {
      var n = s.split(":");
      pt[n[1]] = r[n[0]];
    });
})(
  "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
  "rotation,rotationX,rotationY,skewX,skewY",
  "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
  "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY"
);
J(
  "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
  function (o) {
    st.units[o] = "px";
  }
);
tt.registerPlugin(Os);
var Bt = tt.registerPlugin(Os) || tt;
Bt.core.Tween;
class bo {
  constructor(t) {
    (this.globeManager = t),
      (this.lenis = null),
      (this.isScrollMode = !1),
      (this.currentSection = -1),
      (this.sections = []),
      (this.observer = null),
      this.init();
  }
  init() {
    this.createScrollContainer(),
      this.setupScrollDetection(),
      this.setupIntersectionObserver();
  }
  createScrollContainer() {
    const t = document.getElementById("scroll-container");
    Ce.forEach((e, i) => {
      const r = document.createElement("div");
      (r.className = "country-section"),
        (r.id = `section-${i}`),
        (r.dataset.lat = e.lat),
        (r.dataset.lon = e.lon),
        (r.dataset.index = i),
        (r.dataset.iso = e.iso || "");
      const s = e.text.split(":"),
        n = s[0].trim(),
        a = s[1] ? s[1].trim() : "",
        l = a ? `${n}: ${a}` : n,
        h = [
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.",
          "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti.",
          "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint."
        ];
      (r.innerHTML = `
        <h2>${l}</h2>
        <p>${h[i % h.length]}</p>
      `),
        t.appendChild(r),
        this.sections.push(r);
    });
  }
  setupScrollDetection() {
    (this.hasScrolled = !1), (this.isExitingScrollMode = !1);
    const t = () => {
      !this.hasScrolled &&
        !this.isScrollMode &&
        !this.isExitingScrollMode &&
        ((this.hasScrolled = !0), this.enterScrollMode());
    };
    window.addEventListener("scroll", t, { passive: !0 }),
      window.addEventListener("wheel", t, { passive: !0 }),
      window.addEventListener("touchmove", t, { passive: !0 });
  }
  setupIntersectionObserver() {
    const t = {
      root: document.getElementById("scroll-container"),
      rootMargin: "-10% 0px -10% 0px",
      threshold: 0.2
    };
    this.observer = new IntersectionObserver((e) => {
      e.forEach((i) => {
        const r = i.target,
          s = parseInt(r.dataset.index);
        i.isIntersecting && this.setActiveSection(s);
      });
    }, t);
  }
  enterScrollMode() {
    this.isScrollMode = !0;
    const t = document.getElementById("globe-container"),
      e = document.getElementById("scroll-container"),
      i = document.querySelector(".controls");
    Bt.to(t, {
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        t.classList.add("split-view"), this.globeManager.resizeAll();
      }
    }),
      Bt.to(e, {
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
          e.classList.add("visible"), this.initLenis(), this.startObserving();
        }
      }),
      Bt.to(i, { opacity: 0.3, duration: 0.8, ease: "power2.out" }),
      this.globeManager.enterScrollMode();
  }
  exitScrollMode() {
    if (this.isExitingScrollMode) return;
    (this.isExitingScrollMode = !0),
      (this.isScrollMode = !1),
      this.stopObserving(),
      this.lenis && (this.lenis.destroy(), (this.lenis = null));
    const t = document.getElementById("globe-container"),
      e = document.getElementById("scroll-container"),
      i = document.querySelector(".controls");
    Bt.to(e, {
      duration: 1.5,
      ease: "power2.inOut",
      onComplete: () => {
        e.classList.remove("visible");
      }
    }),
      Bt.to(t, {
        duration: 1.5,
        ease: "power2.inOut",
        onComplete: () => {
          t.classList.remove("split-view"), this.globeManager.resizeAll();
        }
      }),
      Bt.to(i, { opacity: 1, duration: 0.8, ease: "power2.out" }),
      this.globeManager.exitScrollMode(),
      (this.currentSection = -1),
      setTimeout(() => {
        (this.hasScrolled = !1), (this.isExitingScrollMode = !1);
      }, 2e3);
  }
  initLenis() {
    this.lenis = new an({
      wrapper: document.getElementById("scroll-container"),
      duration: 1.2,
      easing: (i) => Math.min(1, 1.001 - Math.pow(2, -10 * i)),
      direction: "vertical",
      gestureDirection: "vertical",
      smooth: !0,
      smoothTouch: !1,
      touchMultiplier: 2
    });
    let t = null;
    this.lenis.on("scroll", ({ scroll: i }) => {
      i <= 10 &&
        this.isScrollMode &&
        !this.isExitingScrollMode &&
        (t && clearTimeout(t),
        (t = setTimeout(() => {
          this.exitScrollMode();
        }, 100)));
    });
    const e = (i) => {
      this.lenis && this.lenis.raf(i),
        this.isScrollMode && requestAnimationFrame(e);
    };
    requestAnimationFrame(e);
  }
  startObserving() {
    this.sections.forEach((t) => {
      this.observer.observe(t);
    });
  }
  stopObserving() {
    this.observer && this.observer.disconnect();
  }
  async setActiveSection(t) {
    if (
      !(this.currentSection === t || this.isExitingScrollMode) &&
      (this.sections.forEach((e) => {
        e.classList.remove("active");
      }),
      t >= 0 && t < this.sections.length)
    ) {
      const e = this.sections[t];
      e.classList.add("active"),
        (this.currentSection = t),
        this.centerSection(e);
      const i = Ce[t];
      i &&
        (this.globeManager.animateToLocation(i.lat, i.lon),
        i.iso &&
          (await this.globeManager.countryManager.updateMaskForOptions(
            this.globeManager.globe.gl,
            this.globeManager.pixelW,
            this.globeManager.pixelH,
            i.iso
          )));
    }
  }
  centerSection(t) {
    !t ||
      !this.lenis ||
      this.isExitingScrollMode ||
      this.lenis.scrollTo(t, {
        duration: 0.8,
        ease: "power2.out",
        offset: -window.innerHeight / 2 + t.offsetHeight / 2,
        immediate: !1,
        lock: !0,
        force: !0
      });
  }
}
class To {
  constructor() {
    (this.DPR = Math.max(1, window.devicePixelRatio || 1)),
      (this.canvas = null),
      (this.overlay = null),
      (this.globe = null),
      (this.countryManager = null),
      (this.markerRenderer = null),
      (this.interactionManager = null),
      (this.scrollManager = null),
      (this.cssW = 0),
      (this.cssH = 0),
      (this.pixelW = 0),
      (this.pixelH = 0),
      (this.isScrollMode = !1),
      (this.isAnimating = !1),
      (this.scrollModeState = { scale: 1, offset: [0, 0] });
  }
  async init() {
    (this.canvas = document.getElementById("globe")),
      (this.overlay = document.getElementById("overlay")),
      (this.countryManager = new Ns()),
      (this.markerRenderer = new Ks(this.overlay, (t, e) =>
        this.countryManager.findCountryAtLatLon(t, e)
      )),
      (this.interactionManager = new Js(
        this.canvas,
        this.overlay,
        this.countryManager,
        this.markerRenderer
      )),
      (this.scrollManager = new bo(this)),
      this.setupResize(),
      this.resizeAll(),
      await this.createGlobe(),
      this.setupButtonListeners(),
      await this.countryManager.ensureCountryPaths(this.pixelW, this.pixelH);
  }
  setupResize() {
    window.addEventListener("resize", () => this.resizeAll());
  }
  resizeAll() {
    (this.cssW = window.innerWidth),
      (this.cssH = window.innerHeight),
      (this.pixelW = Math.max(1, Math.floor(this.cssW * this.DPR))),
      (this.pixelH = Math.max(1, Math.floor(this.cssH * this.DPR))),
      (this.canvas.width = this.pixelW),
      (this.canvas.height = this.pixelH),
      (this.overlay.width = this.pixelW),
      (this.overlay.height = this.pixelH);
  }
  async createGlobe() {
    (this.globe = await Is(this.canvas, {
      devicePixelRatio: this.DPR,
      width: this.pixelW,
      height: this.pixelH,
      phi: 0,
      theta: 0.3,
      dark: 1,
      diffuse: 1.2,
      scale: 1,
      mapSamples: 16e3,
      mapBrightness: 5,
      baseColor: [0.8, 0.8, 0.8],
      markerColor: [73, 170, 229],
      glowColor: [0.251, 0.439, 1],
      opacity: 0.8,
      offsetX: 0,
      markers: Ce.map((t) => ({
        location: [t.lat, t.lon],
        size: 0.02,
        color: [1, 0, 0]
      })),
      onRender: (t) => {
        const e = this.interactionManager.updateGlobeState(t, this.cssH);
        return (
          this.isScrollMode &&
            ((e.scale = this.scrollModeState.scale),
            (e.offset = this.scrollModeState.offset),
            (e.width = this.pixelW),
            (e.height = this.pixelH)),
          this.markerRenderer.drawAllLabels(e.phi, e.theta),
          e
        );
      }
    })),
      this.interactionManager.setGlobe(this.globe);
  }
  enterScrollMode() {
    (this.isScrollMode = !0),
      this.interactionManager.setScrollMode(!0),
      console.log("Entered scroll mode"),
      document.querySelector(".controls").classList.add("scroll-mode");
    const e = 1.5,
      i = [-800, 0],
      r = this.scrollModeState.scale,
      s = [...this.scrollModeState.offset],
      n = 1500,
      a = Date.now(),
      l = () => {
        const h = Date.now() - a,
          c = Math.min(h / n, 1),
          u = c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
        (this.scrollModeState.scale = r + (e - r) * u),
          (this.scrollModeState.offset = [
            s[0] + (i[0] - s[0]) * u,
            s[1] + (i[1] - s[1]) * u
          ]),
          c < 1 && requestAnimationFrame(l);
      };
    l();
  }
  exitScrollMode() {
    document.querySelector(".controls").classList.remove("scroll-mode"),
      console.log("Exited scroll mode");
    const e = 1,
      i = [0, 0],
      r = this.scrollModeState.scale,
      s = [...this.scrollModeState.offset],
      n = 1500,
      a = Date.now(),
      l = () => {
        const h = Date.now() - a,
          c = Math.min(h / n, 1),
          u = c < 0.5 ? 2 * c * c : 1 - Math.pow(-2 * c + 2, 2) / 2;
        (this.scrollModeState.scale = r + (e - r) * u),
          (this.scrollModeState.offset = [
            s[0] + (i[0] - s[0]) * u,
            s[1] + (i[1] - s[1]) * u
          ]),
          c < 1
            ? requestAnimationFrame(l)
            : ((this.isScrollMode = !1),
              this.interactionManager.setScrollMode(!1));
      };
    l();
  }
  animateToLocation(t, e) {
    this.isScrollMode && this.interactionManager.setGlobeFocus(t, e);
  }
  setupButtonListeners() {
    let t = [];
    const e = (i, r) => JSON.stringify(i) === JSON.stringify(r);
    document.querySelectorAll(".buttons button").forEach((i) => {
      i.addEventListener("click", async () => {
        if (this.isScrollMode) return;
        this.interactionManager.onDrag = !1;
        const r = parseFloat(i.dataset.lat),
          s = parseFloat(i.dataset.lon),
          n = i.dataset.con;
        this.interactionManager.setGlobeFocus(r, s);
        const a = n ? [n] : [];
        e(a, t) ||
          ((t = a.slice()),
          await this.countryManager.updateMaskForOptions(
            this.globe.gl,
            this.pixelW,
            this.pixelH,
            ...a
          ));
      });
    });
  }
}
async function _r() {
  try {
    await new To().init(),
      console.log("✅ Globe visualization initialized successfully");
  } catch (o) {
    console.error("❌ Failed to initialize globe visualization:", o);
  }
}
document.readyState === "loading"
  ? document.addEventListener("DOMContentLoaded", _r)
  : _r();
