#!/usr/bin/env python3
"""gpu_mem.py - estimated GPU memory of a native tale while it plays (textures with mipmaps + geometry + render targets
+ the shadow map: the parts docs/THREEJS.md counts for the exported tales), at the iPad's drawing size 2360x1640.

    build/native_venv/bin/python tools/native/gpu_mem.py <tale> [SECONDS ...]

Read-only: serves threejs/public on a free port, opens the tale (?capture), seeks to each time and prints one JSON
line (totalMB, texMB, textures, rtMB, geoMB). lion_mouse Phase A: about 676 MB; exported tales 536-673 MB."""
import asyncio, json, sys
import os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from shoot import serve, open_tale

JS = r"""
(() => {
  const P = window.__papercraft, tex = new Map(), geos = new Set(), rts = new Map();
  let geo = 0;
  const texBytes = (t) => {
    const img = t.image || {}; const w = img.width || 0, h = img.height || 0;
    let b = img.data && img.data.byteLength ? img.data.byteLength : w * h * 4;
    const mip = t.generateMipmaps && t.minFilter !== 1006 && t.minFilter !== 1003 ? 4 / 3 : 1;
    return { b: b * mip, w, h };
  };
  const addTex = (t) => { if (t && t.isTexture && !tex.has(t.uuid) && !t.isRenderTargetTexture) tex.set(t.uuid, texBytes(t)); };
  const rtBytes = (rt) => {
    const w = rt.width, h = rt.height, ty = rt.texture ? rt.texture.type : 1009;
    const px = ty === 1016 ? 8 : ty === 1015 ? 16 : 4; const n = rt.textures ? rt.textures.length : 1;
    return w * h * px * n * (rt.samples > 1 ? rt.samples : 1) + (rt.depthBuffer ? w * h * 4 : 0);
  };
  const addRT = (rt) => { if (rt && (rt.isWebGLRenderTarget || rt.isRenderTarget) && !rts.has(rt.texture.uuid)) rts.set(rt.texture.uuid, rtBytes(rt)); };
  const scan = (o, d, seen) => {
    if (!o || typeof o !== 'object' || d > 4 || seen.has(o)) return; seen.add(o);
    if (o.isWebGLRenderTarget || o.isRenderTarget) { addRT(o); return; }
    if (o.isTexture || o.isObject3D || o.isMaterial || ArrayBuffer.isView(o)) { if (o.isMaterial) mat(o); return; }
    for (const k of Object.keys(o)) { try { scan(o[k], d + 1, seen); } catch (e) {} }
  };
  const mat = (m) => {
    for (const k in m) { const v = m[k]; if (v && v.isTexture) addTex(v); }
    if (m.uniforms) for (const u of Object.values(m.uniforms)) { const v = u && u.value; if (v && v.isTexture) addTex(v); if (Array.isArray(v)) v.forEach((x) => x && x.isTexture && addTex(x)); }
  };
  let meshes = 0, visible = 0;
  P.scene.traverse((o) => {
    if (o.isMesh || o.isPoints || o.isLine) { meshes++; if (o.visible) visible++; }
    const g = o.geometry;
    if (g && !geos.has(g.uuid)) { geos.add(g.uuid); for (const a of Object.values(g.attributes)) geo += a.array.byteLength; if (g.index) geo += g.index.array.byteLength; }
    if (o.instanceMatrix) geo += o.instanceMatrix.array.byteLength;
    const ms = Array.isArray(o.material) ? o.material : o.material ? [o.material] : [];
    ms.forEach(mat);
    if (o.isLight && o.shadow && o.shadow.map) addRT(o.shadow.map);
  });
  if (P.scene.background && P.scene.background.isTexture) addTex(P.scene.background);
  scan(P.post, 0, new Set());
  const sum = (m) => [...m.values()].reduce((a, v) => a + (v.b ?? v), 0);
  const big = [...tex.values()].sort((a, b) => b.b - a.b).slice(0, 5).map((v) => `${v.w}x${v.h}`);
  return { t: +P.time.toFixed(2), textures: tex.size, texMB: +(sum(tex) / 1e6).toFixed(1), geoMB: +(geo / 1e6).toFixed(1),
           rts: rts.size, rtMB: +(sum(rts) / 1e6).toFixed(1), totalMB: +((sum(tex) + geo + sum(rts)) / 1e6).toFixed(1),
           meshes, visible, biggest: big, heapMB: performance.memory ? +(performance.memory.usedJSHeapSize / 1e6).toFixed(0) : null };
})()
"""

async def main():
    from playwright.async_api import async_playwright
    srv, port = serve()
    async with async_playwright() as p:
        tale = sys.argv[1] if len(sys.argv) > 1 else 'lion_mouse'
        b, pg = await open_tale(p, port, tale, (1180, 820), ss=2, quiet=True)
        dur = await pg.evaluate('window.__tale.timeline.duration')
        print('duration', dur)
        times = [float(v) for v in sys.argv[2:]] or [1, dur * 0.25, dur * 0.5, dur * 0.75, dur - 1]
        for t in times:
            await pg.evaluate(f'window.__tale.seek({t})')
            print(json.dumps(await pg.evaluate(JS)))
        await b.close()
    srv.shutdown()

asyncio.run(main())
