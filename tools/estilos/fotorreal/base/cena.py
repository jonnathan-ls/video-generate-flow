# Saigon 15 s no estilo "filmagem real" (Blender/Cycles). Laboratório.
# uso: blender -b -P cena.py -- --shot 1 --aspect 16x9 --spp 64 --out dir [--from N --to M] [--still N]
import bpy, math, sys, argparse, random
from mathutils import Vector, Euler

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument('--shot', type=int, default=1)
ap.add_argument('--aspect', default='16x9')
ap.add_argument('--spp', type=int, default=64)
ap.add_argument('--out', default='out')
ap.add_argument('--from', dest='f0', type=int, default=0)
ap.add_argument('--to', dest='f1', type=int, default=0)
ap.add_argument('--still', type=int, default=0)
ap.add_argument('--scale', type=int, default=100)
A = ap.parse_args(argv)
V = A.aspect == '9x16'
PH = '/home/jonnathan/projects/ai-youtube-channel/tools/midia/polyhaven/'
FPS = 30
SHOTS = {1: (0.0, 4.9), 2: (4.9, 8.8), 3: (8.8, 12.8), 4: (12.8, 15.0)}
t0, t1 = SHOTS[A.shot]
NF = round(t1 * FPS) - round(t0 * FPS)
def lf(t):  # tempo global (s) -> quadro local
    return round(t * FPS) - round(t0 * FPS) + 1

random.seed(7 + A.shot)
bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.render.fps = FPS
S.frame_start, S.frame_end = 1, NF

# ---------------- render ----------------
S.render.engine = 'CYCLES'
pr = bpy.context.preferences.addons['cycles'].preferences
pr.compute_device_type = 'OPTIX'; pr.get_devices()
for d in pr.devices: d.use = d.type == 'OPTIX'
S.cycles.device = 'GPU'
S.cycles.samples = A.spp
S.cycles.adaptive_threshold = 0.02
S.cycles.use_denoising = True
S.cycles.denoiser = 'OPENIMAGEDENOISE'
S.cycles.denoising_use_gpu = True
S.cycles.max_bounces = 6; S.cycles.diffuse_bounces = 3; S.cycles.glossy_bounces = 3
S.cycles.transmission_bounces = 4; S.cycles.volume_bounces = 0
S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False
S.cycles.blur_glossy = 1.0
S.cycles.seed = 0; S.cycles.use_animated_seed = True
S.render.use_motion_blur = True; S.render.motion_blur_shutter = 0.5
S.render.resolution_x, S.render.resolution_y = (1080, 1920) if V else (1920, 1080)
S.render.resolution_percentage = A.scale
S.render.image_settings.file_format = 'PNG'
S.render.image_settings.color_depth = '8'
S.view_settings.view_transform = 'AgX'
S.view_settings.look = 'AgX - Medium High Contrast'
S.render.film_transparent = False

# ---------------- materiais ----------------
def tex_node(nt, path, cs='sRGB'):
    n = nt.nodes.new('ShaderNodeTexImage')
    n.image = bpy.data.images.load(path, check_existing=True)
    n.image.colorspace_settings.name = cs
    n.projection = 'BOX'; n.projection_blend = 0.25
    return n

def pbr(name, tex=None, scale=1.0, tint=None, rough=None, metal=0.0, dirt=0.25, base=(0.5, 0.5, 0.5)):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; b = nt.nodes['Principled BSDF']
    b.inputs['Metallic'].default_value = metal
    if tex:
        tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (scale, scale, scale)
        nt.links.new(tc.outputs['Object'], mp.inputs['Vector'])
        d = tex_node(nt, PH + tex + '_diff_2k.jpg'); nt.links.new(mp.outputs[0], d.inputs[0])
        col = d.outputs['Color']
        if tint:
            mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.blend_type = 'MULTIPLY'
            mx.inputs['Factor'].default_value = 1.0
            nt.links.new(col, mx.inputs[6]); mx.inputs[7].default_value = (*tint, 1)
            col = mx.outputs[2]
        # sujeira de baixa frequência: quebra a repetição
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.35
        nz.inputs['Detail'].default_value = 6
        nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
        ramp = nt.nodes.new('ShaderNodeValToRGB')
        ramp.color_ramp.elements[0].position = 0.35; ramp.color_ramp.elements[1].position = 0.75
        nt.links.new(nz.outputs['Fac'], ramp.inputs[0])
        dm = nt.nodes.new('ShaderNodeMix'); dm.data_type = 'RGBA'; dm.blend_type = 'MULTIPLY'
        mf = nt.nodes.new('ShaderNodeMath'); mf.operation = 'MULTIPLY'; mf.inputs[1].default_value = dirt
        nt.links.new(ramp.outputs['Color'], mf.inputs[0]); nt.links.new(mf.outputs[0], dm.inputs['Factor'])
        nt.links.new(col, dm.inputs[6]); dm.inputs[7].default_value = (0.35, 0.3, 0.24, 1)
        nt.links.new(dm.outputs[2], b.inputs['Base Color'])
        r = tex_node(nt, PH + tex + '_rough_2k.jpg', 'Non-Color'); nt.links.new(mp.outputs[0], r.inputs[0])
        if rough is not None:
            rm = nt.nodes.new('ShaderNodeMath'); rm.operation = 'MULTIPLY'; rm.inputs[1].default_value = rough
            nt.links.new(r.outputs['Color'], rm.inputs[0]); nt.links.new(rm.outputs[0], b.inputs['Roughness'])
        else:
            nt.links.new(r.outputs['Color'], b.inputs['Roughness'])
        n = tex_node(nt, PH + tex + '_nor_2k.jpg', 'Non-Color'); nt.links.new(mp.outputs[0], n.inputs[0])
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = 1.0
        nt.links.new(n.outputs['Color'], nm.inputs['Color']); nt.links.new(nm.outputs[0], b.inputs['Normal'])
    else:
        b.inputs['Roughness'].default_value = 0.5 if rough is None else rough
        tc = nt.nodes.new('ShaderNodeTexCoord')
        nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.6; nz.inputs['Detail'].default_value = 8
        nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
        dm = nt.nodes.new('ShaderNodeMix'); dm.data_type = 'RGBA'; dm.blend_type = 'MULTIPLY'
        mf = nt.nodes.new('ShaderNodeMath'); mf.operation = 'MULTIPLY'; mf.inputs[1].default_value = dirt
        nt.links.new(nz.outputs['Fac'], mf.inputs[0]); nt.links.new(mf.outputs[0], dm.inputs['Factor'])
        dm.inputs[6].default_value = (*base, 1); dm.inputs[7].default_value = (0.45, 0.42, 0.36, 1)
        nt.links.new(dm.outputs[2], b.inputs['Base Color'])
        bm = nt.nodes.new('ShaderNodeBump'); bm.inputs['Strength'].default_value = 0.15
        nz2 = nt.nodes.new('ShaderNodeTexNoise'); nz2.inputs['Scale'].default_value = 40
        nt.links.new(tc.outputs['Object'], nz2.inputs['Vector']); nt.links.new(nz2.outputs['Fac'], bm.inputs['Height'])
        nt.links.new(bm.outputs[0], b.inputs['Normal'])
    return m

def facade(name, wall=(0.8, 0.78, 0.72)):
    """Fachada com janelas: grade de tijolo procedural (janela escura, parede no rejunte), cor variando por prédio."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; b = nt.nodes['Principled BSDF']
    tc = nt.nodes.new('ShaderNodeTexCoord'); oi = nt.nodes.new('ShaderNodeObjectInfo')
    br = nt.nodes.new('ShaderNodeTexBrick'); br.offset = 0.0; br.squash = 1.0
    br.inputs['Scale'].default_value = 1.0; br.inputs['Mortar Size'].default_value = 0.85
    br.inputs['Brick Width'].default_value = 3.0; br.inputs['Row Height'].default_value = 3.2
    br.inputs['Color1'].default_value = (0.03, 0.035, 0.04, 1); br.inputs['Color2'].default_value = (0.07, 0.065, 0.06, 1)
    nt.links.new(tc.outputs['Object'], br.inputs['Vector'])
    ramp = nt.nodes.new('ShaderNodeValToRGB'); el = ramp.color_ramp.elements
    el[0].color = (*wall, 1); el[1].color = (0.62, 0.6, 0.55, 1)
    e2 = el.new(0.5); e2.color = (0.85, 0.8, 0.66, 1)
    nt.links.new(oi.outputs['Random'], ramp.inputs[0])
    nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 0.4; nz.inputs['Detail'].default_value = 8
    nt.links.new(tc.outputs['Object'], nz.inputs['Vector'])
    dm = nt.nodes.new('ShaderNodeMix'); dm.data_type = 'RGBA'; dm.blend_type = 'MULTIPLY'
    nt.links.new(nz.outputs['Fac'], dm.inputs['Factor']); nt.links.new(ramp.outputs['Color'], dm.inputs[6])
    dm.inputs[7].default_value = (0.55, 0.5, 0.42, 1)
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'
    nt.links.new(br.outputs['Fac'], mx.inputs['Factor'])  # Fac=1 no rejunte (parede)
    nt.links.new(br.outputs['Color'], mx.inputs[6]); nt.links.new(dm.outputs[2], mx.inputs[7])
    nt.links.new(mx.outputs[2], b.inputs['Base Color'])
    rr = nt.nodes.new('ShaderNodeMapRange'); rr.inputs['To Min'].default_value = 0.15; rr.inputs['To Max'].default_value = 0.9
    nt.links.new(br.outputs['Fac'], rr.inputs[0]); nt.links.new(rr.outputs[0], b.inputs['Roughness'])
    return m

def glass_dark():
    m = bpy.data.materials.new('vidro'); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (0.02, 0.025, 0.03, 1)
    b.inputs['Roughness'].default_value = 0.05; b.inputs['Metallic'].default_value = 0.0
    b.inputs['Specular IOR Level'].default_value = 0.9
    return m

# ---------------- geometria ----------------
def _fin(o, mat, bevel, seg=3):
    if mat: o.data.materials.append(mat)
    if bevel > 0:
        md = o.modifiers.new('bev', 'BEVEL'); md.width = bevel; md.segments = seg
        md.limit_method = 'ANGLE'; md.harden_normals = False
    for p in o.data.polygons: p.use_smooth = True
    o.data.shade_smooth() if hasattr(o.data, 'shade_smooth') else None
    if bevel > 0:
        ws = o.modifiers.new('wn', 'WEIGHTED_NORMAL'); ws.keep_sharp = True
    return o

def box(name, size, loc, mat=None, bevel=0.02, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name; o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if parent: o.parent = parent
    return _fin(o, mat, bevel)

def cyl(name, r, depth, loc, mat=None, rot=(0, 0, 0), verts=32, bevel=0.01, parent=None):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=depth, vertices=verts, location=loc, rotation=rot)
    o = bpy.context.object; o.name = name
    if parent: o.parent = parent
    return _fin(o, mat, bevel, 2)

def sph(name, r, loc, scale=(1, 1, 1), mat=None, parent=None):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=loc, segments=48, ring_count=24)
    o = bpy.context.object; o.name = name; o.scale = scale
    bpy.ops.object.transform_apply(scale=True)
    if parent: o.parent = parent
    return _fin(o, mat, 0)

def empty(name, loc=(0, 0, 0), parent=None):
    o = bpy.data.objects.new(name, None); o.location = loc
    S.collection.objects.link(o)
    if parent: o.parent = parent
    return o

def key(o, f, **kw):
    for k, v in kw.items():
        setattr(o, k, v); o.keyframe_insert(k, frame=f)

def ease(o):
    if o.animation_data and o.animation_data.action:
        for fc in o.animation_data.action.fcurves:
            for k in fc.keyframe_points: k.interpolation = 'BEZIER'

# ---------------- mundo: luz fotografada + céu ----------------
def world(hdri, strength=1.0, rotz=0.0, sun_el=30, sun_az=120, sun_str=3.5, haze=(0.78, 0.8, 0.82)):
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True; nt = w.node_tree
    bg = nt.nodes['Background']
    env = nt.nodes.new('ShaderNodeTexEnvironment')
    env.image = bpy.data.images.load(PH + hdri)
    tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
    mp.inputs['Rotation'].default_value = (0, 0, math.radians(rotz))
    nt.links.new(tc.outputs['Generated'], mp.inputs[0]); nt.links.new(mp.outputs[0], env.inputs[0])
    nt.links.new(env.outputs['Color'], bg.inputs['Color'])
    bg.inputs['Strength'].default_value = strength * 0.55
    # câmera vê um céu físico com névoa (sem a cidade europeia do HDRI); a luz vem do HDRI
    sky = nt.nodes.new('ShaderNodeTexSky'); sky.sky_type = 'NISHITA'
    sky.sun_elevation = math.radians(sun_el); sky.sun_rotation = math.radians(sun_az)
    sky.air_density = 1.6; sky.dust_density = 4.0; sky.sun_disc = False
    bg2 = nt.nodes.new('ShaderNodeBackground'); bg2.inputs['Strength'].default_value = 0.18
    nt.links.new(sky.outputs[0], bg2.inputs[0])
    lp = nt.nodes.new('ShaderNodeLightPath'); mix = nt.nodes.new('ShaderNodeMixShader')
    nt.links.new(lp.outputs['Is Camera Ray'], mix.inputs[0])
    nt.links.new(bg.outputs[0], mix.inputs[1]); nt.links.new(bg2.outputs[0], mix.inputs[2])
    sep = nt.nodes.new('ShaderNodeSeparateXYZ'); nt.links.new(tc.outputs['Generated'], sep.inputs[0])
    mz = nt.nodes.new('ShaderNodeMath'); mz.operation = 'MAXIMUM'; mz.inputs[1].default_value = 0.03
    nt.links.new(sep.outputs['Z'], mz.inputs[0])
    cb = nt.nodes.new('ShaderNodeCombineXYZ')
    nt.links.new(sep.outputs['X'], cb.inputs[0]); nt.links.new(sep.outputs['Y'], cb.inputs[1]); nt.links.new(mz.outputs[0], cb.inputs[2])
    nm = nt.nodes.new('ShaderNodeVectorMath'); nm.operation = 'NORMALIZE'; nt.links.new(cb.outputs[0], nm.inputs[0])
    mp2 = nt.nodes.new('ShaderNodeMapping'); mp2.inputs['Rotation'].default_value = (0, 0, math.radians(rotz))
    nt.links.new(nm.outputs[0], mp2.inputs[0])
    env2 = nt.nodes.new('ShaderNodeTexEnvironment'); env2.image = bpy.data.images.load(PH + 'kloofendal_48d_partly_cloudy_puresky_2k.hdr')
    nt.links.new(mp2.outputs[0], env2.inputs[0])
    bgc = nt.nodes.new('ShaderNodeBackground'); bgc.inputs['Strength'].default_value = strength * 0.55
    nt.links.new(env2.outputs['Color'], bgc.inputs[0])
    mix2 = nt.nodes.new('ShaderNodeMixShader'); nt.links.new(lp.outputs['Is Camera Ray'], mix2.inputs[0])
    nt.links.new(bg.outputs[0], mix2.inputs[1]); nt.links.new(bgc.outputs[0], mix2.inputs[2])
    nt.links.new(mix2.outputs[0], nt.nodes['World Output'].inputs[0])
    sun = bpy.data.lights.new('sol', 'SUN'); sun.energy = sun_str * 1.7; sun.angle = math.radians(1.2)
    sun.color = (1.0, 0.93, 0.82)
    so = bpy.data.objects.new('sol', sun); S.collection.objects.link(so)
    so.rotation_euler = Euler((math.radians(90 - sun_el), 0, math.radians(sun_az + 90)))
    S.world.mist_settings.start = 15; S.world.mist_settings.depth = 220
    S.world.mist_settings.falloff = 'QUADRATIC'
    return haze

def expo(ev): S.view_settings.exposure = ev

def aim_sun(c, el, side):
    fwd = c.rotation_euler.to_matrix() @ Vector((0, 0, -1))
    h = Vector((fwd.x, fwd.y, 0)).normalized()
    a = math.radians(side); h = Vector((h.x * math.cos(a) - h.y * math.sin(a), h.x * math.sin(a) + h.y * math.cos(a), 0))
    e = math.radians(el); travel = (-h) * math.cos(e) + Vector((0, 0, -math.sin(e)))
    bpy.data.objects['sol'].rotation_euler = travel.to_track_quat('-Z', 'Y').to_euler()

def compositor(haze, mist=0.55):
    S.view_layers[0].use_pass_mist = True
    S.view_layers[0].use_pass_environment = True
    S.render.film_transparent = True
    S.use_nodes = True; nt = S.node_tree
    for n in list(nt.nodes): nt.nodes.remove(n)
    rl = nt.nodes.new('CompositorNodeRLayers'); co = nt.nodes.new('CompositorNodeComposite')
    # névoa atmosférica (umidade de Saigon) pela distância
    mx = nt.nodes.new('CompositorNodeMixRGB'); mx.blend_type = 'MIX'
    mm = nt.nodes.new('CompositorNodeMath'); mm.operation = 'MULTIPLY'; mm.inputs[1].default_value = mist
    nt.links.new(rl.outputs['Mist'], mm.inputs[0]); nt.links.new(mm.outputs[0], mx.inputs[0])
    nt.links.new(rl.outputs['Image'], mx.inputs[1]); mx.inputs[2].default_value = (*haze, 1)
    sa = nt.nodes.new('CompositorNodeSetAlpha'); sa.mode = 'REPLACE_ALPHA'
    nt.links.new(mx.outputs[0], sa.inputs[0]); nt.links.new(rl.outputs['Alpha'], sa.inputs[1])
    ao = nt.nodes.new('CompositorNodeAlphaOver')
    nt.links.new(rl.outputs['Env'], ao.inputs[1]); nt.links.new(sa.outputs[0], ao.inputs[2])
    # brilho nas altas luzes (lente real)
    gl = nt.nodes.new('CompositorNodeGlare'); gl.glare_type = 'FOG_GLOW'; gl.inputs['Threshold'].default_value = 1.2
    gl.inputs['Strength'].default_value = 0.12
    nt.links.new(ao.outputs[0], gl.inputs[0])
    # distorção de lente + aberração cromática
    ld = nt.nodes.new('CompositorNodeLensdist'); ld.inputs['Fit'].default_value = True
    ld.inputs['Distortion'].default_value = -0.018; ld.inputs['Dispersion'].default_value = 0.012
    nt.links.new(gl.outputs[0], ld.inputs[0])
    nt.links.new(ld.outputs[0], co.inputs[0])

def camera(lens, fstop, focus_obj=None, focus_dist=10):
    cd = bpy.data.cameras.new('cam'); cd.lens = lens; cd.sensor_width = 24.9  # Super 35
    cd.sensor_fit = 'HORIZONTAL'
    if V:
        cd.sensor_fit = 'VERTICAL'; cd.sensor_height = 24.9
    cd.dof.use_dof = True; cd.dof.aperture_fstop = fstop; cd.dof.aperture_blades = 7
    cd.dof.focus_distance = focus_dist
    if focus_obj: cd.dof.focus_object = focus_obj
    cd.clip_end = 2000
    c = bpy.data.objects.new('cam', cd); S.collection.objects.link(c); S.camera = c
    return c

def handheld(c, amp_rot=0.004, amp_loc=0.01, scale=22):
    # operador de câmera: ruído lento na rotação e posição
    c.keyframe_insert('rotation_euler', frame=1); c.keyframe_insert('location', frame=1)
    for fc in c.animation_data.action.fcurves:
        md = fc.modifiers.new('NOISE'); md.scale = scale
        md.strength = amp_rot * 2 if fc.data_path == 'rotation_euler' else amp_loc * 2
        md.phase = random.uniform(0, 100)

def look(c, frm, to):
    d = Vector(to) - Vector(frm)
    c.location = frm; c.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()

def ground(name, size, mat, loc=(0, 0, 0)):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc)
    g = bpy.context.object; g.name = name; g.scale = (size[0], size[1], 1)
    bpy.ops.object.transform_apply(scale=True)
    g.data.materials.append(mat); return g

def city_blocks(center, radius, n, mat, avoid=None, hmin=6, hmax=22):
    for i in range(n):
        a = random.uniform(0, 2 * math.pi); r = random.uniform(radius * 0.55, radius)
        x, y = center[0] + r * math.cos(a), center[1] + r * math.sin(a)
        if avoid and avoid(x, y): continue
        w, d, h = random.uniform(8, 18), random.uniform(8, 18), random.uniform(hmin, hmax)
        box(f'pred{i}', (w, d, h), (x, y, h / 2), mat, bevel=0.08, rot=(0, 0, random.uniform(-0.2, 0.2)))


_LEAF = {}
def leaf_proto():
    if 'o' in _LEAF: return _LEAF['o']
    m = bpy.data.materials.new('folha'); m.use_nodes = True; nt = m.node_tree
    b = nt.nodes['Principled BSDF']; b.inputs['Base Color'].default_value = (0.06, 0.14, 0.03, 1)
    b.inputs['Roughness'].default_value = 0.55
    tr = nt.nodes.new('ShaderNodeBsdfTranslucent'); tr.inputs['Color'].default_value = (0.2, 0.35, 0.04, 1)
    mx = nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value = 0.3
    nt.links.new(b.outputs[0], mx.inputs[1]); nt.links.new(tr.outputs[0], mx.inputs[2])
    nt.links.new(mx.outputs[0], nt.nodes['Material Output'].inputs[0])
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 0)); o = bpy.context.object; o.name = 'folha_proto'; o.hide_render = True
    o.scale = (0.16, 0.08, 1); bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(m)
    _LEAF['o'] = o; return o

def tree(name, x, y, h, bark):
    cyl(name + 'tr', 0.22, h, (x, y, h / 2), bark, verts=12)
    for j in range(3):
        g = cyl(name + f'g{j}', 0.08, 2.5, (x, y, h - 0.6), bark, rot=(random.uniform(-0.7, 0.7), random.uniform(-0.7, 0.7), 0), verts=8, bevel=0)
    leaf = leaf_proto()
    for j in range(9):
        a = random.uniform(0, 6.28); rr_ = random.uniform(0.4, 2.6)
        bpy.ops.mesh.primitive_ico_sphere_add(radius=random.uniform(0.9, 1.6), subdivisions=2,
            location=(x + rr_ * math.cos(a), y + rr_ * math.sin(a), h + random.uniform(-0.8, 1.8)))
        e = bpy.context.object; e.name = name + f'c{j}'; e.scale = (random.uniform(0.8, 1.4), random.uniform(0.8, 1.4), random.uniform(0.5, 0.9))
        e.show_instancer_for_render = False
        ps = e.modifiers.new('p', 'PARTICLE_SYSTEM').particle_system.settings
        ps.type = 'HAIR'; ps.count = 1300; ps.emit_from = 'VOLUME'; ps.render_type = 'OBJECT'
        ps.instance_object = leaf; ps.particle_size = 0.8; ps.size_random = 0.7
        ps.use_advanced_hair = True; ps.use_rotations = True; ps.rotation_mode = 'NOR'
        ps.rotation_factor_random = 1.0; ps.phase_factor_random = 2.0

# ======================= MODELOS =======================
def ch46(root_loc):
    """CH-46 Sea Knight (USMC): rotores em tandem, ~13,7 m de fuselagem, verde-oliva."""
    olive = pbr('oliva', 'green_metal_rust', scale=0.5, tint=(0.55, 0.62, 0.42), rough=0.9, metal=0.3, dirt=0.35)
    darkm = pbr('preto', None, base=(0.03, 0.03, 0.03), rough=0.6)
    blade = pbr('pa', None, base=(0.05, 0.05, 0.045), rough=0.55)
    root = empty('heli', root_loc)
    box('fus', (11.6, 2.2, 2.3), (0, 0, 1.75), olive, bevel=0.55, parent=root)
    box('nariz', (2.4, 2.1, 1.7), (6.3, 0, 1.55), olive, bevel=0.7, parent=root)
    box('cabine', (1.6, 2.0, 0.9), (6.2, 0, 2.55), glass_dark(), bevel=0.35, parent=root)
    box('torre_tras', (3.6, 1.5, 1.6), (-4.6, 0, 3.4), olive, bevel=0.5, parent=root)
    box('torre_frente', (1.8, 1.0, 0.7), (5.2, 0, 3.05), olive, bevel=0.3, parent=root)
    box('dorso', (8.0, 1.0, 0.45), (0.2, 0, 3.0), olive, bevel=0.2, parent=root)
    for s in (-1, 1):
        box(f'sponson{s}', (3.4, 0.9, 1.0), (-1.6, s * 1.45, 0.95), olive, bevel=0.35, parent=root)
        cyl(f'roda_t{s}', 0.42, 0.28, (-1.9, s * 1.55, 0.42), darkm, rot=(math.pi / 2, 0, 0), parent=root)
        cyl(f'roda_f{s}', 0.33, 0.22, (4.4, s * 0.8, 0.33), darkm, rot=(math.pi / 2, 0, 0), parent=root)
        box(f'janelas{s}', (4.0, 0.05, 0.35), (1.8, s * 1.1, 2.15), glass_dark(), bevel=0.1, parent=root)
        box(f'escape{s}', (1.4, 0.5, 0.5), (-3.8, s * 0.95, 3.0), darkm, bevel=0.15, parent=root)
    hubs = []
    for i, (hx, hz, dirn) in enumerate([(5.3, 3.6, 1), (-4.9, 4.45, -1)]):
        hub = empty(f'hub{i}', (hx, 0, hz), parent=root)
        cyl(f'mastro{i}', 0.18, 0.5, (hx, 0, hz - 0.2), darkm, parent=root)
        for k in range(3):
            b = box(f'pa{i}{k}', (7.6, 0.56, 0.06), (3.8 + 0.25, 0, 0), blade, bevel=0.02)
            pivot = empty(f'piv{i}{k}', (0, 0, 0), parent=hub)
            pivot.rotation_euler = (0, math.radians(-2.5), 2 * math.pi * k / 3)
            b.parent = pivot
        hubs.append((hub, dirn))
    return root, hubs

def spin(hubs, rps=4.4):
    for hub, dirn in hubs:
        hub.rotation_euler = (0, 0, 0); hub.keyframe_insert('rotation_euler', index=2, frame=1)
        hub.rotation_euler = (0, 0, dirn * 2 * math.pi * rps * 10); hub.keyframe_insert('rotation_euler', index=2, frame=1 + 300)
        for k in hub.animation_data.action.fcurves[0].keyframe_points: k.interpolation = 'LINEAR'

def t54(root_loc, mat):
    """Tanque T-54/Type 59: casco 6 m, torre em cúpula, canhão de 100 mm, 5 rodas grandes por lado."""
    darkm = pbr('lagarta', 'worn_asphalt', scale=2.0, tint=(0.25, 0.24, 0.22), rough=0.95, dirt=0.5)
    root = empty('tanque', root_loc)
    box('casco', (6.0, 3.25, 0.95), (0, 0, 0.95), mat, bevel=0.06, parent=root)
    box('glacis', (1.5, 3.2, 0.5), (3.05, 0, 1.1), mat, bevel=0.05, rot=(0, math.radians(30), 0), parent=root)
    box('topo', (5.2, 2.2, 0.15), (-0.2, 0, 1.48), mat, bevel=0.03, parent=root)
    tur = sph('torre', 1.18, (0.6, 0, 1.6), scale=(1.15, 1.0, 0.55), mat=mat, parent=root)
    cyl('escotilha', 0.32, 0.18, (0.3, 0.45, 2.25), mat, parent=root)
    cyl('metralhadora', 0.04, 1.0, (0.4, -0.5, 2.35), darkm, rot=(0, math.pi / 2, 0), parent=root)
    box('mantelete', (0.6, 0.6, 0.5), (1.85, 0, 1.75), mat, bevel=0.12, parent=root)
    cyl('canhao', 0.085, 4.6, (4.3, 0, 1.78), mat, rot=(0, math.pi / 2, 0), parent=root)
    for s in (-1, 1):
        box(f'lagarta{s}', (6.3, 0.58, 0.95), (0, s * 1.38, 0.5), darkm, bevel=0.12, parent=root)
        box(f'paralama{s}', (6.4, 0.65, 0.05), (0, s * 1.42, 1.02), mat, bevel=0.01, parent=root)
        for k in range(5):
            cyl(f'roda{s}{k}', 0.41, 0.2, (-2.3 + k * 1.15, s * 1.7, 0.45), mat, rot=(math.pi / 2, 0, 0), parent=root)
        box(f'caixa{s}', (1.2, 0.4, 0.35), (0.8, s * 1.45, 1.25), mat, bevel=0.04, parent=root)
        cyl(f'tambor{s}', 0.3, 0.9, (-3.3, s * 0.7, 1.35), mat, rot=(0, math.pi / 2, 0), parent=root)
    return root

def m16(name, loc, rot, mat):
    r = empty(name, loc); r.rotation_euler = rot
    P = dict(parent=r)
    box(name + 'sup', (0.24, 0.046, 0.055), (0, 0, 0.02), mat, 0.007, **P)
    box(name + 'inf', (0.19, 0.042, 0.05), (-0.01, 0, -0.03), mat, 0.007, **P)
    box(name + 'alca', (0.15, 0.026, 0.014), (-0.01, 0, 0.088), mat, 0.005, **P)
    for x in (-0.07, 0.055): box(name + f'poste{x}', (0.03, 0.022, 0.04), (x, 0, 0.066), mat, 0.006, **P)
    cyl(name + 'guarda', 0.03, 0.30, (0.27, 0, 0.012), mat, rot=(0, math.pi / 2, 0), verts=3, bevel=0.009, **P)
    cyl(name + 'anel', 0.033, 0.02, (0.125, 0, 0.012), mat, rot=(0, math.pi / 2, 0), verts=24, bevel=0.003, **P)
    box(name + 'massa', (0.022, 0.016, 0.085), (0.43, 0, 0.035), mat, 0.004, rot=(0, math.radians(-8), 0), **P)
    cyl(name + 'cano', 0.0095, 0.24, (0.54, 0, 0.012), mat, rot=(0, math.pi / 2, 0), verts=16, bevel=0, **P)
    cyl(name + 'quebra', 0.012, 0.055, (0.68, 0, 0.012), mat, rot=(0, math.pi / 2, 0), verts=16, bevel=0.002, **P)
    box(name + 'coronha', (0.25, 0.04, 0.075), (-0.235, 0, -0.012), mat, 0.012, rot=(0, math.radians(3), 0), **P)
    box(name + 'chapa', (0.015, 0.045, 0.13), (-0.36, 0, -0.02), mat, 0.006, **P)
    box(name + 'punho', (0.035, 0.032, 0.095), (-0.075, 0, -0.085), mat, 0.008, rot=(0, math.radians(-22), 0), **P)
    box(name + 'guarda_gat', (0.08, 0.012, 0.006), (-0.03, 0, -0.07), mat, 0.002, **P)
    box(name + 'carregador', (0.062, 0.022, 0.12), (0.04, 0, -0.105), mat, 0.004, rot=(0, math.radians(6), 0), **P)
    return r

# ======================= TOMADAS =======================
if A.shot == 1:
    # 29 de abril: telhado em Saigon, CH-46 decola em "evacuam" (3,48 s)
    haze = world('rooftop_day_2k.hdr', 0.9, rotz=40, sun_el=24, sun_az=95, sun_str=4.0, haze=(0.8, 0.79, 0.76))
    conc = pbr('concreto', 'concrete_floor_worn_001', scale=0.25, dirt=0.4)
    plaster = pbr('reboco', 'white_plaster_rough_01', scale=0.3, tint=(0.96, 0.94, 0.9), dirt=0.3)
    ground('laje', (40, 40), conc)
    for s in (-1, 1):
        box(f'mureta_x{s}', (40, 0.25, 1.0), (0, s * 20, 0.5), plaster, 0.03)
        box(f'mureta_y{s}', (0.25, 40, 1.0), (s * 20, 0, 0.5), plaster, 0.03)
    SX, SY = 2.0, -13.0
    box('casa_maquinas', (4, 4, 3.2), (SX, SY, 1.6), plaster, 0.04)
    cyl('caixa_dagua', 1.3, 2.2, (SX, SY, 4.3), pbr('caixa', 'green_metal_rust', 0.6, (0.6, 0.6, 0.6), 0.9, 0.4), verts=32)
    # escada de metal até a casa de máquinas
    metal = pbr('ferro', None, base=(0.08, 0.08, 0.075), rough=0.5); metal.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0.8
    for s in (-1, 1):
        cyl(f'trilho{s}', 0.025, 3.6, (SX + 2.4, SY + s * 0.25, 1.75), metal, rot=(0, math.radians(-18), 0), verts=10)
    for k in range(10):
        z = 0.2 + k * 0.335
        cyl(f'degrau{k}', 0.018, 0.5, (SX + 2.4 - (z - 1.75) * math.tan(math.radians(18)), SY, z), metal, rot=(math.pi / 2, 0, 0), verts=8)
    # malas deixadas no telhado
    bag = pbr('lona', 'worn_asphalt', 3, (0.55, 0.45, 0.3), 1.0, 0, 0.3)
    for k, (x, y) in enumerate([(SX + 3.6, SY + 2.2), (SX + 4.3, SY + 2.6), (SX + 3.4, SY + 3.0)]):
        box(f'mala{k}', (0.6, 0.35, 0.42), (x, y, 0.21), bag, 0.06, rot=(0, 0, random.uniform(-0.6, 0.6)))
    # cidade em volta (prédios baixos, anos 70)
    city_blocks((0, 0), 260, 70, facade('fach1'), avoid=lambda x, y: abs(x) < 40 and abs(y) < 40, hmin=8, hmax=30)
    heli, hubs = ch46((4.5, -1.5, 0)); heli.rotation_euler = (0, 0, math.radians(200)); spin(hubs)
    up = lf(3.48)
    key(heli, 1, location=Vector((4.5, -1.5, 0)))
    key(heli, up, location=Vector((4.5, -1.5, 0.0)))
    key(heli, up + 10, location=Vector((4.5, -1.6, 0.9)))
    key(heli, NF, location=Vector((6.0, -7.5, 9.5)))
    key(heli, up, rotation_euler=Euler((0, 0, math.radians(200))))
    key(heli, NF, rotation_euler=Euler((math.radians(-3), math.radians(7), math.radians(196))))
    ease(heli)
    tgt = empty('alvo', (4.5, -1.5, 2.2)); tgt.parent = heli; tgt.location = (0, 0, 2.2)
    c = camera(24 if not V else 20, 4.0, focus_obj=tgt)
    if V: look(c, (-12.5, 13.5, 1.15), (3.5, -2.0, 3.2))
    else: look(c, (-14.0, 11.0, 1.1), (3.5, -1.0, 2.6))
    r0 = c.rotation_euler.copy()
    key(c, 1, rotation_euler=r0)
    key(c, up, rotation_euler=r0)
    r1 = r0.copy(); r1.x += math.radians(14); r1.z += math.radians(-4)
    key(c, NF, rotation_euler=r1)
    key(c, 1, location=c.location.copy()); key(c, NF, location=c.location + Vector((0.5, -0.4, 0.05)))
    ease(c); handheld(c, 0.006, 0.015, 18)
    aim_sun(c, 18, 28); expo(-0.6)
    compositor(haze, 0.3)

elif A.shot == 2:
    # 30 de abril: tanque derruba o portão do palácio em "palácio" (7,96 s)
    haze = world('wide_street_02_2k.hdr', 1.0, rotz=-30, sun_el=35, sun_az=110, sun_str=4.2, haze=(0.82, 0.8, 0.76))
    road = pbr('asfalto', 'road_damaged', scale=0.18, dirt=0.35)
    conc = pbr('calcada', 'concrete_floor_worn_001', scale=0.3, dirt=0.4)
    plaster = pbr('reboco', 'white_plaster_rough_01', scale=0.3, tint=(0.96, 0.94, 0.9), dirt=0.3)
    grass = pbr('grama', None, base=(0.1, 0.17, 0.04), rough=0.95, dirt=0.8)
    ground('avenida', (160, 160), road, (0, 60, 0))
    ground('patio', (160, 60), conc, (0, -30, 0.02))
    # muro baixo + grade, portão de ferro no meio (abertura de 6,4 m)
    iron = pbr('ferro', None, base=(0.05, 0.055, 0.05), rough=0.45); iron.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0.85
    for s in (-1, 1):
        box(f'pilar{s}', (0.8, 0.8, 3.2), (s * 3.6, 0, 1.6), plaster, 0.03)
        box(f'muro{s}', (36, 0.5, 0.8), (s * 22, 0, 0.4), plaster, 0.03)
        for k in range(70):
            cyl(f'grade{s}{k}', 0.025, 1.8, (s * (4.4 + k * 0.5), 0, 1.7), iron, verts=8, bevel=0)
        box(f'trilho_grade{s}', (36, 0.06, 0.06), (s * 22, 0, 2.5), iron, 0.01)
    leaves = []
    for s in (-1, 1):
        hinge = empty(f'dobradica{s}', (s * 3.2, 0, 0))
        for k in range(14):
            cyl(f'barra{s}{k}', 0.028, 2.6, (-s * (0.12 + k * 0.22), 0, 1.45), iron, verts=8, bevel=0, parent=hinge)
        for z in (0.25, 1.4, 2.7):
            box(f'trav{s}{z}', (3.2, 0.07, 0.09), (-s * 1.6, 0, z), iron, 0.01, parent=hinge)
        leaves.append((hinge, s))
    # prédios do outro lado da avenida + árvores-tamarindo simplificadas
    city_blocks((0, 110), 120, 45, facade('fach2'), avoid=lambda x, y: y < 40, hmin=6, hmax=24)
    bark = pbr('casca', 'worn_asphalt', 4, (0.45, 0.38, 0.3), 1.0, 0, 0.3)
    for k in range(-5, 6):
        for yy in (14, 34):
            x = k * 9 + random.uniform(-1, 1)
            if abs(x) < 6 and yy == 14: continue
            tree(f'arv{k}_{yy}', x, yy, random.uniform(6, 8), bark)
    ground('gramado', (60, 30), grass, (0, -28, 0.03))
    olive = pbr('oliva_t', 'green_metal_rust', scale=0.4, tint=(0.3, 0.42, 0.18), rough=0.9, metal=0.2, dirt=0.4)
    tank = t54((0, 30, 0), olive); tank.rotation_euler = (0, 0, -math.pi / 2)
    hit = lf(7.96)
    yhit = 3.3 + 0.2
    key(tank, 1, location=Vector((0.6, yhit + (hit - 1) * 0.24, 0)))
    key(tank, hit, location=Vector((0.0, yhit, 0)))
    key(tank, NF, location=Vector((0.0, yhit - (NF - hit) * 0.11, 0)))
    for fc in tank.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = 'LINEAR'
    # canhão sobe e desce um pouco com o solavanco
    key(tank, hit - 1, rotation_euler=Euler((0, 0, -math.pi / 2)))
    key(tank, hit + 3, rotation_euler=Euler((0, math.radians(-2.2), -math.pi / 2)))
    key(tank, hit + 10, rotation_euler=Euler((0, math.radians(0.6), -math.pi / 2)))
    key(tank, hit + 16, rotation_euler=Euler((0, 0, -math.pi / 2)))
    for hinge, s in leaves:
        key(hinge, hit - 1, rotation_euler=Euler((0, 0, 0)))
        key(hinge, hit + 6, rotation_euler=Euler((0, 0, s * math.radians(-62))))
        key(hinge, hit + 14, rotation_euler=Euler((math.radians(-s * 4), 0, s * math.radians(-95))))
        key(hinge, hit + 18, rotation_euler=Euler((math.radians(-s * 3), 0, s * math.radians(-88))))
        key(hinge, NF, rotation_euler=Euler((math.radians(-s * 3), 0, s * math.radians(-91))))
        ease(hinge)
    foc = empty('foco', (0, 3.2, 1.6))
    c = camera(32 if not V else 26, 2.8, focus_obj=foc)
    if V: look(c, (2.2, -13.0, 1.0), (0.2, 8, 1.9))
    else: look(c, (3.0, -14.0, 1.05), (0, 8, 1.8))
    key(c, 1, location=c.location.copy()); key(c, NF, location=c.location + Vector((-0.6, -0.9, 0)))
    ease(c); handheld(c, 0.005, 0.012, 16)
    # tranco na câmera no impacto
    fcx = [fc for fc in c.animation_data.action.fcurves if fc.data_path == 'rotation_euler'][0]
    c.keyframe_insert('rotation_euler', index=0, frame=hit)
    c.rotation_euler.x += math.radians(0.9); c.keyframe_insert('rotation_euler', index=0, frame=hit + 2)
    c.rotation_euler.x -= math.radians(1.2); c.keyframe_insert('rotation_euler', index=0, frame=hit + 5)
    c.rotation_euler.x += math.radians(0.3); c.keyframe_insert('rotation_euler', index=0, frame=hit + 9)
    aim_sun(c, 22, -15)
    compositor(haze, 0.35)

elif A.shot == 3:
    # Palácio da Independência (1966): fachada modernista com a "cortina de pedra"; drone aproximando
    haze = world('wide_street_02_2k.hdr', 1.0, rotz=60, sun_el=40, sun_az=150, sun_str=4.0, haze=(0.83, 0.82, 0.79))
    plaster = pbr('reboco_p', None, base=(0.78, 0.77, 0.73), rough=0.85, dirt=0.35)
    conc = pbr('calcada', 'concrete_floor_worn_001', scale=0.2, dirt=0.35)
    road = pbr('asfalto', 'road_damaged', scale=0.15, dirt=0.3)
    grass = pbr('grama', None, base=(0.1, 0.17, 0.04), rough=0.95, dirt=0.8)
    ground('chao', (400, 400), road)
    ground('gramado', (120, 70), grass, (0, -45, 0.02))
    ground('esplanada', (90, 14), conc, (0, -6, 0.03))
    box('podio', (82, 22, 2.6), (0, 6, 1.3), plaster, 0.05)
    for k in range(10):
        box(f'degrau{k}', (24, 0.4, 2.6 - k * 0.26), (0, -5.2 - k * 0.4, (2.6 - k * 0.26) / 2), plaster, 0.01)
    box('corpo', (72, 18, 12), (0, 8, 2.6 + 6), plaster, 0.05)
    for z in (2.6 + 0.2, 2.6 + 4.2, 2.6 + 8.2, 2.6 + 12.0):
        box(f'laje{z}', (76, 21, 0.45), (0, 7.2, z), plaster, 0.04)
    # cortina de pedra: hastes verticais na frente da fachada
    glass = glass_dark()
    box('vidracas', (70, 0.2, 11.2), (0, -0.9, 2.6 + 6), glass, 0.0)
    for k in range(-60, 61):
        for zi in range(3):
            cyl(f'haste{k}_{zi}', 0.17, 3.5, (k * 0.58, -3.0, 2.6 + 2.2 + zi * 4.0), plaster, verts=12, bevel=0)
    box('cobertura', (40, 14, 2.2), (0, 9, 2.6 + 12 + 1.3), plaster, 0.05)
    cyl('mastro', 0.12, 9, (0, 2.0, 2.6 + 12 + 2.4 + 4.5), pbr('mastro_m', None, base=(0.7, 0.7, 0.7), rough=0.3))
    city_blocks((0, 40), 230, 60, facade('fach3'), avoid=lambda x, y: abs(x) < 70 and -80 < y < 40, hmin=8, hmax=26)
    foc = empty('foco', (0, -3, 9))
    c = camera(35 if not V else 28, 5.6, focus_obj=foc)
    p0 = Vector((-58, -88, 15)) if not V else Vector((-45, -85, 14)); p1 = Vector((-40, -60, 9.5)) if not V else Vector((-30, -58, 9))
    look(c, p0, (0, 0, 9)); r0 = c.rotation_euler.copy()
    key(c, 1, location=p0, rotation_euler=r0)
    look(c, p1, (0, 0, 10)); r1 = c.rotation_euler.copy()
    key(c, NF, location=p1, rotation_euler=r1)
    for fc in c.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = 'BEZIER'; kp.easing = 'EASE_IN_OUT'
    handheld(c, 0.0015, 0.05, 40)  # drone: deriva lenta, sem tremor de mão
    aim_sun(c, 32, 140)
    compositor(haze, 0.4)

elif A.shot == 4:
    # fuzis no chão em "deporem as armas" (13,8–14,6 s); câmera baixa e perto
    haze = world('wide_street_02_2k.hdr', 1.0, rotz=100, sun_el=38, sun_az=140, sun_str=4.0, haze=(0.82, 0.8, 0.77))
    asph = pbr('asfalto', 'worn_asphalt', scale=0.6, dirt=0.35)
    ground('chao', (60, 60), asph)
    gun = pbr('arma', None, base=(0.018, 0.018, 0.017), rough=0.62)
    gun.node_tree.nodes['Principled BSDF'].inputs['Metallic'].default_value = 0.1
    helm = pbr('capacete', 'green_metal_rust', 1.5, (0.4, 0.45, 0.3), 1.0, 0.1, 0.3)
    # já no chão
    m16('f0', (0.25, 0.25, 0.04), (math.pi / 2, 0, math.radians(25)), gun)
    m16('f1', (-0.35, 0.55, 0.04), (math.pi / 2, 0, math.radians(-12)), gun)
    sph('cap0', 0.15, (-0.8, 0.95, 0.0), (1.1, 1.25, 0.75), helm)
    sph('cap1', 0.15, (0.9, 1.3, 0.0), (1.1, 1.25, 0.75), helm)
    # caem (sem mãos: entram por cima do quadro)
    drops = [(lf(13.8), (0.0, -0.1), 8), (lf(14.05), (0.55, 0.15), -20), (lf(14.3), (-0.5, 0.05), 40), (lf(14.6), (0.15, 0.45), -5)]
    for i, (fr, (x, y), yaw) in enumerate(drops):
        g = m16(f'q{i}', (x, y, 1.6), (math.pi / 2 + 0.6, 0.3, math.radians(yaw)), gun)
        key(g, max(1, fr - 9), location=Vector((x, y, 1.6)), rotation_euler=Euler((math.pi / 2 + 0.6, 0.3, math.radians(yaw))))
        key(g, fr, location=Vector((x, y, 0.06)), rotation_euler=Euler((math.pi / 2 + 0.1, 0.05, math.radians(yaw + 6))))
        key(g, fr + 3, location=Vector((x + 0.02, y, 0.11)), rotation_euler=Euler((math.pi / 2 - 0.05, 0.0, math.radians(yaw + 9))))
        key(g, fr + 6, location=Vector((x + 0.03, y, 0.04)), rotation_euler=Euler((math.pi / 2, 0, math.radians(yaw + 10))))
        for fc in g.animation_data.action.fcurves:
            pts = fc.keyframe_points
            if len(pts) >= 2: pts[0].interpolation = 'BEZIER'; pts[0].easing = 'EASE_IN'
            for kp in list(pts)[1:]: kp.interpolation = 'BEZIER'
    foc = empty('foco', (0.1, 0.1, 0.05))
    peb = pbr('pedra', 'concrete_floor_worn_001', 4, (0.75, 0.72, 0.66), 1.0, 0, 0.5)
    for k in range(260):
        x, y = random.uniform(-1.6, 1.8), random.uniform(-2.0, 1.8)
        r_ = random.uniform(0.004, 0.018)
        o = sph(f'peb{k}', r_, (x, y, r_ * 0.3), (random.uniform(0.8, 1.6), random.uniform(0.7, 1.3), 0.6), peb)
    dry = pbr('folha_seca', None, base=(0.32, 0.22, 0.1), rough=0.8, dirt=0.6)
    for k in range(45):
        box(f'fs{k}', (random.uniform(0.05, 0.09), random.uniform(0.025, 0.04), 0.002), (random.uniform(-1.5, 1.8), random.uniform(-1.9, 1.8), 0.003), dry, 0.0, rot=(random.uniform(-0.2, 0.2), random.uniform(-0.2, 0.2), random.uniform(0, 6.3)))
    c = camera(75 if not V else 60, 2.2, focus_obj=foc)
    p0 = Vector((1.9, -2.2, 0.16)) if not V else Vector((1.6, -2.0, 0.3))
    look(c, p0, (0.05, 0.25, 0.0)); r0 = c.rotation_euler.copy()
    key(c, 1, location=p0, rotation_euler=r0)
    p1 = p0 + Vector((-0.7, 0.2, 0.05)); look(c, p1, (0.0, 0.25, 0.0))
    key(c, NF, location=p1, rotation_euler=c.rotation_euler.copy())
    ease(c); handheld(c, 0.003, 0.004, 20)
    aim_sun(c, 26, 55)
    compositor(haze, 0.15)

import os
os.makedirs(A.out, exist_ok=True)
if A.still:
    S.frame_set(A.still)
    S.render.filepath = f'{A.out}/s{A.shot}_{A.aspect}_still{A.still:03d}.png'
    bpy.ops.render.render(write_still=True)
else:
    S.frame_start = A.f0 or 1; S.frame_end = A.f1 or NF
    S.render.filepath = f'{A.out}/s{A.shot}_{A.aspect}_'
    S.render.use_overwrite = False; S.render.use_placeholder = True
    bpy.ops.render.render(animation=True)
