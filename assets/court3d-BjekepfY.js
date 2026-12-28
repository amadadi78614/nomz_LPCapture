import{M as m,O as et,B as ie,F as oe,S as N,U as ne,V as T,W as ae,H as re,N as tt,C as st,a as le,b as d,A as L,c as R,R as it,d as at,e as rt,L as ot,f as nt,g as lt,h as ht,i as ut,j as ft,k as ct,l as dt,P as pt,m as mt,D as gt,n as K,o as I,G as vt,p as ge,q as ee,r as ve,s as Ie,t as wt,u as we,v as Le,w as Ne,x as xt,y as Mt,z as Oe,E as Ge,I as bt,J as Tt,K as Ct,Q as St}from"./three.module-B8DznfZc.js";const Ve={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class G{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const _t=new et(-1,1,1,-1,0,1);class yt extends ie{constructor(){super(),this.setAttribute("position",new oe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new oe([0,2,0,0,2,0],2))}}const Pt=new yt;class Me{constructor(e){this._mesh=new m(Pt,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,_t)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Rt extends G{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof N?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ne.clone(e.uniforms),this.material=new N({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Me(this.material)}render(e,a,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Qe extends G{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,n){const s=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let h,c;this.inverse?(h=0,c=1):(h=1,c=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),i.buffers.stencil.setFunc(s.ALWAYS,h,4294967295),i.buffers.stencil.setClear(c),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(s.EQUAL,1,4294967295),i.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),i.buffers.stencil.setLocked(!0)}}class Dt extends G{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class At{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const n=e.getSize(new T);this._width=n.width,this._height=n.height,a=new ae(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:re}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Rt(Ve),this.copyPass.material.blending=tt,this.clock=new st}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let n=!1;for(let s=0,i=this.passes.length;s<i;s++){const h=this.passes[s];if(h.enabled!==!1){if(h.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),h.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),h.needsSwap){if(n){const c=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(c.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(c.EQUAL,1,4294967295)}this.swapBuffers()}Qe!==void 0&&(h instanceof Qe?n=!0:h instanceof Dt&&(n=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new T);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Et extends G{constructor(e,a,n=null,s=null,i=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new le}render(e,a,n){const s=e.autoClear;e.autoClear=!1;let i,h;this.overrideMaterial!==null&&(h=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=h),e.autoClear=s}}const Bt={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new le(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class O extends G{constructor(e,a,n,s){super(),this.strength=a!==void 0?a:1,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new T(e.x,e.y):new T(256,256),this.clearColor=new le(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);this.renderTargetBright=new ae(i,h,{type:re}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let g=0;g<this.nMips;g++){const w=new ae(i,h,{type:re});w.texture.name="UnrealBloomPass.h"+g,w.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(w);const C=new ae(i,h,{type:re});C.texture.name="UnrealBloomPass.v"+g,C.texture.generateMipmaps=!1,this.renderTargetsVertical.push(C),i=Math.round(i/2),h=Math.round(h/2)}const c=Bt;this.highPassUniforms=ne.clone(c.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new N({uniforms:this.highPassUniforms,vertexShader:c.vertexShader,fragmentShader:c.fragmentShader}),this.separableBlurMaterials=[];const f=[3,5,7,9,11];i=Math.round(this.resolution.x/2),h=Math.round(this.resolution.y/2);for(let g=0;g<this.nMips;g++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(f[g])),this.separableBlurMaterials[g].uniforms.invSize.value=new T(1/i,1/h),i=Math.round(i/2),h=Math.round(h/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=a,this.compositeMaterial.uniforms.bloomRadius.value=.1;const X=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=X,this.bloomTintColors=[new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1),new d(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const P=Ve;this.copyUniforms=ne.clone(P.uniforms),this.blendMaterial=new N({uniforms:this.copyUniforms,vertexShader:P.vertexShader,fragmentShader:P.fragmentShader,blending:L,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new le,this.oldClearAlpha=1,this.basic=new R,this.fsQuad=new Me(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,a){let n=Math.round(e/2),s=Math.round(a/2);this.renderTargetBright.setSize(n,s);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(n,s),this.renderTargetsVertical[i].setSize(n,s),this.separableBlurMaterials[i].uniforms.invSize.value=new T(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,a,n,s,i){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const h=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let c=this.renderTargetBright;for(let f=0;f<this.nMips;f++)this.fsQuad.material=this.separableBlurMaterials[f],this.separableBlurMaterials[f].uniforms.colorTexture.value=c.texture,this.separableBlurMaterials[f].uniforms.direction.value=O.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[f]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[f].uniforms.colorTexture.value=this.renderTargetsHorizontal[f].texture,this.separableBlurMaterials[f].uniforms.direction.value=O.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[f]),e.clear(),this.fsQuad.render(e),c=this.renderTargetsVertical[f];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=h}getSeperableBlurMaterial(e){const a=[];for(let n=0;n<e;n++)a.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new N({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new T(.5,.5)},direction:{value:new T(.5,.5)},gaussianCoefficients:{value:a}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new N({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}O.BlurDirectionX=new T(1,0);O.BlurDirectionY=new T(0,1);const Ft={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ut extends G{constructor(){super();const e=Ft;this.uniforms=ne.clone(e.uniforms),this.material=new it({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Me(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},at.getTransfer(this._outputColorSpace)===rt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ot?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nt?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===lt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ht?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ut&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const te=14283338,zt=1926089,It=793146,Lt=16777215;function Ot(p,{mobile:e=!1,reduced:a=!1}={}){const n=new ft({canvas:p,antialias:!e,alpha:!1,powerPreference:"high-performance"});n.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.25:1.6)),n.setClearColor(461591);const s=new ct;s.fog=new dt(461591,26,70);const i=new pt(e?58:42,1,.1,200);s.add(new mt(10467583,725028,.9));const h=new gt(16777215,1.1);h.position.set(-6,14,8),s.add(h);const c=new m(new K(120,120),new I({color:It,roughness:1}));c.rotation.x=-Math.PI/2,c.position.y=-.01,s.add(c);const f=new vt(120,60,1780824,1187910);f.position.y=0,f.material.transparent=!0,f.material.opacity=.35,s.add(f);const X=new m(new K(20,10),new I({color:zt,roughness:.85,emissive:467018,emissiveIntensity:.6}));X.rotation.x=-Math.PI/2,s.add(X);const P=new m(new K(21.4,11.4),new I({color:998277,roughness:1}));P.rotation.x=-Math.PI/2,P.position.y=-.005,s.add(P);const g=[],w=(t,r,l,o)=>g.push(t,.012,r,l,.012,o);w(-10,-5,10,-5),w(-10,5,10,5),w(-10,-5,-10,5),w(10,-5,10,5),w(-6.95,-5,-6.95,5),w(6.95,-5,6.95,5),w(-6.95,0,6.95,0);const C=new ie;C.setAttribute("position",new oe(g,3));const ke=new ge(C,new ee({color:Lt})),be=g.length/3;C.setDrawRange(0,0),s.add(ke);const he=new m(new K(10,.88,40,4),new R({color:14674175,wireframe:!0,transparent:!0,opacity:.55}));he.rotation.y=Math.PI/2,he.position.set(0,.44,0),s.add(he);const Te=new m(new ve(.04,.06,10),new R({color:16777215}));Te.position.set(0,.9,0),s.add(Te),[-5.1,5.1].forEach(t=>{const r=new m(new Ie(.05,.05,.95),new I({color:10135236}));r.position.set(0,.47,t),s.add(r)});const He=new wt({color:10274047,transparent:!0,opacity:.12,roughness:.05,metalness:0,side:we,depthWrite:!1}),We=new ee({color:12572415,transparent:!0,opacity:.55}),je=new ee({color:4214906,transparent:!0,opacity:.55}),Ce=(t,r,l,o,u,b)=>{const j=new K(t,r),y=new m(j,He);y.position.set(l,o,u),y.rotation.y=b,s.add(y);const z=new ge(new Ct(j),We);z.position.copy(y.position),z.rotation.y=b,s.add(z)},ue=(t,r,l,o,u,b,j=.25)=>{const y=[];for(let S=-t/2;S<=t/2+1e-6;S+=j)y.push(S,-r/2,0,S,r/2,0);for(let S=-r/2;S<=r/2+1e-6;S+=j)y.push(-t/2,S,0,t/2,S,0);const z=new ie;z.setAttribute("position",new oe(y,3));const me=new ge(z,je);me.position.set(l,o,u),me.rotation.y=b,s.add(me)};[-10,10].forEach(t=>{for(let r=0;r<5;r++)Ce(2,3,t,1.5,-4+r*2,Math.PI/2);ue(10,1,t,3.5,0,Math.PI/2,.33),[-5,5].forEach(r=>{for(let l=0;l<2;l++)Ce(2,3,t-Math.sign(t)*(1+l*2),1.5,r,0);ue(4,1,t-Math.sign(t)*2,3.5,r,0,.33)})}),[-5,5].forEach(t=>ue(12,3,0,1.5,t,0,.33));const Se=new I({color:1778752,metalness:.6,roughness:.4});for(const t of[-10,-8,-6,-2,2,6,8,10])for(const r of[-5,5]){const l=new m(new ve(.08,4,.08),Se);l.position.set(t,2,r),s.add(l)}const _e=[];for(const[t,r]of[[-11,-7],[11,-7],[-11,7],[11,7]]){const l=new m(new Ie(.06,.08,8),Se);l.position.set(t,4,r),s.add(l);const o=new m(new ve(.9,.35,.5),new R({color:16777215}));o.position.set(t,8.1,r),o.lookAt(0,0,0),s.add(o);const u=new Le(new Ne({map:xe(),color:13623551,transparent:!0,depthWrite:!1,blending:L}));u.scale.set(e?5:2.6,e?5:2.6,1),u.position.copy(o.position),s.add(u),_e.push(u);const b=new xt(15266047,30,40,.7,.6,1.4);b.position.set(t,8,r),b.target.position.set(t*.3,0,r*.3),s.add(b,b.target)}const fe=new m(new Mt(.16,24,16),new I({color:te,emissive:te,emissiveIntensity:.55,roughness:.6}));s.add(fe);const q=new Le(new Ne({map:xe(),color:te,transparent:!0,depthWrite:!1,blending:L,opacity:.8}));q.scale.set(1.3,1.3,1),s.add(q);const D=new m(new Oe(.2,20),new R({color:0,transparent:!0,opacity:.35}));D.rotation.x=-Math.PI/2,D.position.y=.015,s.add(D);const A=40,E=new Float32Array(A*3),Y=new Float32Array(A*3),Q=new ie;Q.setAttribute("position",new Ge(E,3)),Q.setAttribute("color",new Ge(Y,3));const ye=new bt(Q,new ee({vertexColors:!0,transparent:!0,opacity:.9,blending:L}));s.add(ye);const J=[];for(let t=0;t<6;t++){const r=new m(new Tt(.15,.22,40),new R({color:te,transparent:!0,opacity:0,depthWrite:!1,blending:L,side:we}));r.rotation.x=-Math.PI/2,r.position.y=.02,r.userData.t=1,s.add(r),J.push(r)}const Z=[];for(let t=0;t<3;t++){const r=new m(new Oe(1.2,32),new R({map:xe(),color:13624575,transparent:!0,opacity:0,depthWrite:!1,blending:L,side:we}));r.rotation.y=Math.PI/2,r.userData.t=1,s.add(r),Z.push(r)}let Ke=0,Xe=0,V=0;const Pe=(t,r)=>{if(r){const l=Z[Xe++%Z.length];l.position.set(Math.sign(t.x)*9.8,t.y,t.z),l.userData.t=0,V=.12}else{const l=J[Ke++%J.length];l.position.x=t.x,l.position.z=t.z,l.userData.t=0}};let B=[],F=0,U=-1;const v=(t,r)=>t+Math.random()*(r-t);function Re(t){U=-U;const r=new d(U*v(4,8.5),.08,v(-3.8,3.8)),l=Math.random()<.5,o=[];if(o.push({a:t.clone(),b:r,h:v(1.6,3.2),d:v(.9,1.2),floor:!0}),l){const u=new d(U*9.85,v(1,1.8),r.z+v(-1.5,1.5)),b=new d(U*v(6.5,8),v(.8,1.2),u.z+v(-1,1));o.push({a:r,b:u,h:.9,d:.45,glass:!0},{a:u,b,h:.5,d:.55})}else{const u=new d(U*v(8,9.4),v(.8,1.3),r.z+v(-1.2,1.2));o.push({a:r,b:u,h:1.1,d:.55})}return o}B=Re(new d(-8.5,1,0));const x=new d;for(let t=0;t<A;t++)E.set([-8.5,1,0],t*3);let M=null,De=null;e||(M=new At(n),M.addPass(new Et(s,i)),De=new O(new T(512,512),.7,.45,.72),M.addPass(De),M.addPass(new Ut));let _=a?1:-1,Ae=0,Ee=0,Be=0,k=1,H=1,Fe=!0,ce=0,de=performance.now(),$=0;const qe=new d(0,21,17),Ye=new d(-15.5,2.3,1.2),Je=new d(0,0,0),Ze=new d(2,.9,0),W=new d,Ue=new d,$e=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;function pe(){const t=p.getBoundingClientRect();k=Math.max(1,t.width),H=Math.max(1,t.height),n.setSize(k,H,!1),M&&M.setSize(k,H),i.aspect=k/H,i.fov=k/H<.8?64:42,i.updateProjectionMatrix()}function ze(t){if(ce=requestAnimationFrame(ze),!Fe)return;const r=Math.min(.05,(t-de)/1e3);if(de=t,$+=r,a)x.set(3,1.4,.5);else{let o=B[0];for(F+=r/o.d;F>=1;)F-=1,o.floor&&Pe(o.b,!1),o.glass&&Pe(o.b,!0),B.shift(),B.length||(B=Re(o.b)),o=B[0];x.lerpVectors(o.a,o.b,F),x.y+=o.h*4*F*(1-F)}fe.position.copy(x),q.position.copy(x),D.position.x=x.x,D.position.z=x.z,D.material.opacity=.4/(1+x.y),E.copyWithin(3,0,(A-1)*3),E[0]=x.x,E[1]=x.y,E[2]=x.z;for(let o=0;o<A;o++){const u=1-o/A;Y[o*3]=.85*u,Y[o*3+1]=.95*u,Y[o*3+2]=.29*u}Q.attributes.position.needsUpdate=!0,Q.attributes.color.needsUpdate=!0,_e.forEach((o,u)=>o.material.opacity=.75+Math.sin($*2+u)*.08),_<0?C.setDrawRange(0,0):_<1?(_=Math.min(1,_+r/1.8),C.setDrawRange(0,Math.floor(be*(1-Math.pow(1-_,3))/2)*2)):C.setDrawRange(0,be),fe.visible=q.visible=ye.visible=_>.6,J.forEach(o=>{if(o.userData.t<1){o.userData.t=Math.min(1,o.userData.t+r*1.6);const u=o.userData.t;o.scale.setScalar(1+u*6),o.material.opacity=(1-u)*.9}}),Z.forEach(o=>{o.userData.t<1&&(o.userData.t=Math.min(1,o.userData.t+r*2.2),o.material.opacity=(1-o.userData.t)*.9,o.scale.setScalar(1+o.userData.t))}),V*=.86;const l=$e(Ae);W.lerpVectors(qe,Ye,l),Ue.lerpVectors(Je,Ze,l),a||(W.x+=Math.sin($*.15)*1.2*(1-l)+Ee*1.4,W.y+=Be*.8,W.z+=Math.cos($*.12)*.8*(1-l)),i.position.copy(W),V>.002&&(i.position.x+=(Math.random()-.5)*V,i.position.y+=(Math.random()-.5)*V),i.lookAt(Ue),M?M.render():n.render(s,i)}return pe(),addEventListener("resize",pe),ce=requestAnimationFrame(ze),{setProgress(t){Ae=Math.max(0,Math.min(1,t))},setPointer(t,r){Ee=t,Be=r},setRunning(t){Fe=t,t&&(de=performance.now())},dispose(){cancelAnimationFrame(ce),removeEventListener("resize",pe),M&&M.dispose&&M.dispose(),n.dispose()},intro(){_<0&&(_=0)}}}let se;function xe(){if(se)return se;const p=document.createElement("canvas");p.width=p.height=64;const e=p.getContext("2d"),a=e.createRadialGradient(32,32,0,32,32,32);return a.addColorStop(0,"rgba(255,255,255,1)"),a.addColorStop(.25,"rgba(255,255,255,.5)"),a.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=a,e.fillRect(0,0,64,64),se=new St(p),se}export{Ot as createCourt};
