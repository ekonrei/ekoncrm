(function(){function e(e,t,n={}){let r=e.getContext(`webgl`,{antialias:!1,alpha:!1,powerPreference:`high-performance`,...n});if(!r)return null;let i=(e,t)=>{let n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),r.getShaderParameter(n,r.COMPILE_STATUS)||console.error(r.getShaderInfoLog(n)),n},a=r.createProgram();r.attachShader(a,i(r.VERTEX_SHADER,`attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`)),r.attachShader(a,i(r.FRAGMENT_SHADER,`precision highp float;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n2(p);p=p*2.03+17.;a*=.5;}return s;}
`+t)),r.linkProgram(a),r.useProgram(a),r.bindBuffer(r.ARRAY_BUFFER,r.createBuffer()),r.bufferData(r.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),r.STATIC_DRAW);let o=r.getAttribLocation(a,`a`);r.enableVertexAttribArray(o),r.vertexAttribPointer(o,2,r.FLOAT,!1,0,0);let s={};return{gl:r,u:e=>s[e]||(s[e]=r.getUniformLocation(a,e)),draw:()=>r.drawArrays(r.TRIANGLES,0,3)}}var t=typeof matchMedia==`function`&&matchMedia(`(prefers-reduced-motion: reduce)`).matches,n=1e3/30-3;function r(e,r){if(t)return r(0),()=>{};let i=0,a=0,o=t=>{i=requestAnimationFrame(o),!e()||document.hidden||t-a<n||(a=t,r(t/1e3))};return i=requestAnimationFrame(o),()=>cancelAnimationFrame(i)}function i(e,t){let n=0,r=new ResizeObserver(()=>{clearTimeout(n),n=setTimeout(t,150)});return r.observe(e),()=>{clearTimeout(n),r.disconnect()}}function a(e,t=`0px`){let n={on:!1},r=new IntersectionObserver(e=>e.forEach(e=>{n.on=e.isIntersecting}),{rootMargin:t});return r.observe(e),[n,()=>r.disconnect()]}var o=`uniform vec2 R;uniform float T,S,HY;uniform vec2 M;
void main(){vec2 px=gl_FragCoord.xy/S;px.y=R.y-px.y;
  vec2 uv=(px-vec2(R.x*.5,0.))/clamp(R.x*.7,520.,1000.);
  vec2 d=uv-vec2((M.x-.5)*.1,-.2);float r=length(d),ang=atan(d.x,d.y);
  float rays=n2(vec2(ang*8.+T*.05,T*.06))*.55+n2(vec2(ang*21.-T*.035,3.+T*.05))*.3+n2(vec2(ang*47.+T*.02,9.))*.15;
  rays=smoothstep(.3,.85,rays);
  float fog=fbm(uv*2.4+vec2(T*.02,-T*.035));
  float cone=exp(-ang*ang*2.6),fall=exp(-r*1.75);
  float L=cone*fall*(.3+rays)*(.55+.75*fog)+exp(-ang*ang*40.)*exp(-r*2.4)*.35;
  vec3 col=vec3(1.,.60,.16)*.62*L*1.2+vec3(1.,.86,.58)*L*L*1.4;
  vec2 gq=fract(px/24.)-.5;col+=vec3(1.,.80,.42)*smoothstep(.075,.03,length(gq))*L*.9*smoothstep(700.,100.,px.y);
  vec2 cp=vec2(px.x,px.y+T*7.)/64.;vec2 id=floor(cp);vec2 o=vec2(h21(id),h21(id+7.3));float tw=.5+.5*sin(T*(1.+o.x*2.)+o.y*40.);
  float sp=smoothstep(.035,.0,length(fract(cp)-.15-.7*o))*step(.55,h21(id+3.1));col+=vec3(1.,.90,.70)*sp*tw*(.12+L*2.2);
  float Rad=max(R.x*1.25,1700.);vec2 cc=vec2(R.x*.5,HY+4.+Rad);float dl=Rad-length(px-cc);
  float xf=exp(-pow((px.x-R.x*.5)/(R.x*.36+220.),2.));
  float a=dl>0.?exp(-dl/130.)*.5+exp(-dl/26.)*.7:exp(dl/10.);
  float br=.9+.1*sin(T*.7)+.25*(fog-.5);
  col+=(vec3(1.,.62,.18)*.6*a+vec3(1.,.93,.78)*exp(-abs(dl)/2.)*1.1+vec3(1.,.74,.32)*.7*exp(-abs(dl)/9.)*.6)*xf*br;
  col=1.-exp(-col*1.35);
  col+=(h21(px+fract(T)*61.)-.5)*.045*(.2+length(col));
  col*=1.-smoothstep(R.y-380.,R.y-40.,px.y);
  gl_FragColor=vec4(col+vec3(.043,.039,.031),1.);}`,s=document.querySelector(`.night.grid`);if(s){let n=document.createElement(`canvas`);n.className=`vlight`,n.setAttribute(`aria-hidden`,`true`);let c=e(n,o);if(c){s.prepend(n),s.classList.add(`lit`);let{gl:e,u:o,draw:l}=c,u=0,d=0,f=1,p=.5,m=.5,h=()=>{u=s.clientWidth,d=Math.min(s.clientHeight,1e3),f=Math.min(devicePixelRatio||1,1),n.style.height=d+`px`,n.width=u*f,n.height=d*f,e.viewport(0,0,n.width,n.height)},g=t=>{p+=(m-p)*.06,e.uniform2f(o(`R`),u,d),e.uniform1f(o(`T`),t),e.uniform1f(o(`S`),f),e.uniform1f(o(`HY`),d+900),e.uniform2f(o(`M`),p,0),l()};addEventListener(`pointermove`,e=>{m=e.clientX/innerWidth},{passive:!0});let[_]=a(n);h(),i(s,()=>{h(),t&&g(0)}),r(()=>_.on,g),t&&g(0)}}})();