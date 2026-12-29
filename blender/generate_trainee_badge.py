"""
generate_trainee_badge.py
=========================

Generates a realistic SAAK trainee ID badge as a .blend scene and exports a
production-ready .glb. Works both headlessly on Linux (pip `bpy`) and inside
Blender on Windows/macOS.

Usage:

    # Linux headless, using pip bpy (Blender 4.x / 5.x)
    python3 generate_trainee_badge.py

    # Local Blender on Windows
    blender --background --python generate_trainee_badge.py

    # Or: open Blender → Text Editor → open this file → Run Script

Outputs:
    out/badge.blend         # editable scene
    out/badge.glb           # optimized glTF Binary — drop into public/models/

Material notes
--------------
The card is modelled as matte translucent-looking WHITE plastic with a
clearcoat, NOT a transmissive material. Real-time transmission in
Three.js needs an HDRI environment to look right, and this scene is
designed to render correctly in a browser WITHOUT one. The result on
the page reads as a clean frosted PVC badge; an HDRI can be swapped in
later to add true transmission without regenerating the GLB.

Orientation
-----------
Built Z-up in Blender, badge standing upright with face-normal along -Y.
When glTF-exported with yup conversion the badge faces +Z, which is the
natural direction the Three.js default camera (at +Z looking at origin)
sees it.
"""

from __future__ import annotations

import math
import sys
from pathlib import Path

import bpy

# --------------------------------------------------------------------------
# Paths + palette
# --------------------------------------------------------------------------
HERE = Path(__file__).resolve().parent
OUT = HERE / "out"
OUT.mkdir(exist_ok=True)

NAVY = (0.098, 0.239, 0.439, 1.0)      # #193D70
NAVY_DARK = (0.027, 0.094, 0.184, 1.0) # #07182F
GREEN = (0.020, 0.529, 0.365, 1.0)     # #05875D
BONE_WHITE = (0.980, 0.980, 0.973, 1.0)  # #FAFAF8


# --------------------------------------------------------------------------
# Scene reset
# --------------------------------------------------------------------------
def reset_scene() -> None:
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for store in (
        bpy.data.meshes,
        bpy.data.materials,
        bpy.data.images,
        bpy.data.curves,
        bpy.data.armatures,
        bpy.data.actions,
        bpy.data.lights,
        bpy.data.cameras,
    ):
        for block in list(store):
            store.remove(block)


# --------------------------------------------------------------------------
# Materials
# --------------------------------------------------------------------------
def _bsdf(mat: bpy.types.Material) -> bpy.types.Node:
    mat.use_nodes = True
    return mat.node_tree.nodes["Principled BSDF"]


def make_card_plastic() -> bpy.types.Material:
    """
    Opaque frosted-white PVC with a plastic clearcoat sheen. Opaque — any
    blend-mode alpha would show the back faces as dark under flat Three.js
    lighting without an HDRI, which is NOT what a frosted badge looks like.
    """
    mat = bpy.data.materials.new(name="CardPlastic")
    bsdf = _bsdf(mat)
    bsdf.inputs["Base Color"].default_value = (0.96, 0.965, 0.97, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.35
    for key in ("Coat Weight", "Clearcoat"):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = 0.8
            break
    if "Coat Roughness" in bsdf.inputs:
        bsdf.inputs["Coat Roughness"].default_value = 0.1
    bsdf.inputs["Alpha"].default_value = 1.0
    mat.blend_method = "OPAQUE"
    return mat


def make_brushed_metal() -> bpy.types.Material:
    mat = bpy.data.materials.new(name="BrushedMetal")
    bsdf = _bsdf(mat)
    bsdf.inputs["Base Color"].default_value = (0.80, 0.82, 0.84, 1.0)
    bsdf.inputs["Metallic"].default_value = 1.0
    bsdf.inputs["Roughness"].default_value = 0.30
    if "Anisotropic" in bsdf.inputs:
        bsdf.inputs["Anisotropic"].default_value = 0.6
    return mat


def make_navy_fabric() -> bpy.types.Material:
    mat = bpy.data.materials.new(name="NavyFabric")
    bsdf = _bsdf(mat)
    nt = mat.node_tree
    bsdf.inputs["Base Color"].default_value = NAVY
    bsdf.inputs["Roughness"].default_value = 0.82
    for key in ("Sheen Weight", "Sheen"):
        if key in bsdf.inputs:
            bsdf.inputs[key].default_value = 0.65
            break
    noise = nt.nodes.new("ShaderNodeTexNoise")
    noise.inputs["Scale"].default_value = 180.0
    noise.inputs["Detail"].default_value = 3.0
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.08
    nt.links.new(noise.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    return mat


def make_navy_text() -> bpy.types.Material:
    mat = bpy.data.materials.new(name="NavyText")
    bsdf = _bsdf(mat)
    bsdf.inputs["Base Color"].default_value = NAVY_DARK
    bsdf.inputs["Roughness"].default_value = 0.6
    return mat


def make_green_accent() -> bpy.types.Material:
    mat = bpy.data.materials.new(name="GreenAccent")
    bsdf = _bsdf(mat)
    bsdf.inputs["Base Color"].default_value = GREEN
    bsdf.inputs["Roughness"].default_value = 0.5
    return mat


# --------------------------------------------------------------------------
# Geometry — standing upright in Blender, face-normal along -Y
# --------------------------------------------------------------------------
def make_card(parent: bpy.types.Object) -> bpy.types.Object:
    """Rounded rectangle, standing upright. Width X, height Z, thickness Y."""
    W, H, T = 1.00, 1.55, 0.03

    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.95))
    card = bpy.context.object
    card.name = "Badge_Card"
    card.scale = (W / 2, T / 2, H / 2)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)

    bev = card.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.03
    bev.segments = 6
    bev.limit_method = "ANGLE"
    bev.angle_limit = math.radians(30)
    bpy.ops.object.modifier_apply(modifier="Bevel")
    for p in card.data.polygons:
        p.use_smooth = True

    # Clip slot
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.18))
    slot = bpy.context.object
    slot.scale = (0.17, 0.08, 0.02)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bool_mod = card.modifiers.new(name="SlotCut", type="BOOLEAN")
    bool_mod.operation = "DIFFERENCE"
    bool_mod.object = slot
    bpy.context.view_layer.objects.active = card
    bpy.ops.object.modifier_apply(modifier="SlotCut")
    bpy.data.objects.remove(slot, do_unlink=True)

    card.data.materials.append(make_card_plastic())
    card.parent = parent
    return card


def add_face_text(parent: bpy.types.Object) -> None:
    """
    SAAK wordmark + "TRAINEE" label, flush against the card face. Blender's
    default font does not shape Arabic, so we use Latin for "TRAINEE" and
    swap to the proper shaped Arabic glyph in Three.js where needed. The
    wordmark stays as Latin "SAAK" in both locales.
    """
    navy_mat = make_navy_text()

    # SAAK wordmark — top-right of the card face
    bpy.ops.object.text_add(location=(0.20, -0.019, -0.52))
    saak = bpy.context.object
    saak.name = "Badge_Text_SAAK"
    saak.data.body = "SAAK"
    saak.data.size = 0.18
    saak.data.extrude = 0.004
    saak.data.align_x = "CENTER"
    saak.rotation_euler = (math.pi / 2, 0, 0)
    saak.data.materials.append(navy_mat)
    saak.parent = parent

    # TRAINEE label — centre, small caps
    bpy.ops.object.text_add(location=(0.0, -0.019, -1.55))
    tr = bpy.context.object
    tr.name = "Badge_Text_Trainee"
    tr.data.body = "TRAINEE"
    tr.data.size = 0.085
    tr.data.extrude = 0.004
    tr.data.align_x = "CENTER"
    tr.rotation_euler = (math.pi / 2, 0, 0)
    tr.data.materials.append(navy_mat)
    tr.parent = parent


def add_green_accent(parent: bpy.types.Object) -> None:
    """
    Two green brand marks on the card face, scaled to sit within the card
    bounds. A small disc to the lower-left and a slim diagonal bar that
    reads as the SAAK accent — simple, flat, printed-graphic feel.
    """
    green = make_green_accent()

    # Small green disc, lower-left of the face, inside the card
    bpy.ops.mesh.primitive_circle_add(
        vertices=48, radius=0.18, location=(-0.24, -0.019, -1.10), fill_type="NGON"
    )
    disc = bpy.context.object
    disc.name = "Badge_GreenDisc"
    disc.rotation_euler = (math.pi / 2, 0, 0)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=False)
    disc.data.materials.append(green)
    disc.parent = parent

    # Slim diagonal green bar as the SAAK accent, upper-left of the card
    bpy.ops.mesh.primitive_cube_add(size=1, location=(-0.24, -0.019, -0.82))
    bar = bpy.context.object
    bar.name = "Badge_GreenBar"
    bar.scale = (0.26, 0.003, 0.05)
    bar.rotation_euler = (0, math.radians(-28), 0)
    bpy.ops.object.transform_apply(location=False, rotation=True, scale=True)
    bar.data.materials.append(green)
    bar.parent = parent


def make_clip(parent: bpy.types.Object) -> None:
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.08))
    plate = bpy.context.object
    plate.name = "Badge_Clip"
    plate.scale = (0.22, 0.09, 0.06)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    bev = plate.modifiers.new(name="Bevel", type="BEVEL")
    bev.width = 0.015
    bev.segments = 4
    bpy.ops.object.modifier_apply(modifier="Bevel")
    for p in plate.data.polygons:
        p.use_smooth = True

    bpy.ops.mesh.primitive_cylinder_add(
        radius=0.012, depth=0.52, location=(0, 0, -0.08)
    )
    pin = bpy.context.object
    pin.name = "Badge_Clip_Pin"
    pin.rotation_euler = (0, math.pi / 2, 0)
    for p in pin.data.polygons:
        p.use_smooth = True

    metal = make_brushed_metal()
    plate.data.materials.append(metal)
    pin.data.materials.append(metal)
    plate.parent = parent
    pin.parent = parent


def make_lanyard(parent: bpy.types.Object) -> None:
    """
    Two fabric straps going up and off-frame, as if the badge hangs around
    the neck of the viewer. Each strap is a Bezier curve lofted along a
    rectangular profile so the fabric reads as a real woven strap, not a
    line. One shared profile is reused for both straps.
    """
    # Shared cross-section profile — 1.6 cm wide × 1 mm thick strap
    profile_data = bpy.data.curves.new(name="LanyardProfile", type="CURVE")
    profile_data.dimensions = "2D"
    pspline = profile_data.splines.new(type="POLY")
    pspline.points.add(3)
    half_w, half_t = 0.08, 0.005
    pspline.points[0].co = (-half_w, -half_t, 0, 1)
    pspline.points[1].co = ( half_w, -half_t, 0, 1)
    pspline.points[2].co = ( half_w,  half_t, 0, 1)
    pspline.points[3].co = (-half_w,  half_t, 0, 1)
    pspline.use_cyclic_u = True
    profile_obj = bpy.data.objects.new("LanyardProfile", profile_data)
    bpy.context.collection.objects.link(profile_obj)
    profile_obj.parent = parent
    profile_obj.hide_render = True
    profile_obj.hide_viewport = True

    fabric = make_navy_fabric()

    # Left strap: from the clip's left end, going up and back-left, exiting
    # the top of the frame.
    left_pts = [
        (-0.18, 0.00, 0.00),
        (-0.30, -0.02, 0.35),
        (-0.42, -0.05, 0.70),
        (-0.58, -0.08, 1.20),
    ]
    _spawn_strap("Badge_Lanyard_Left", left_pts, profile_obj, parent, fabric)

    # Right strap: mirror of the left, exiting up and back-right
    right_pts = [
        ( 0.18, 0.00, 0.00),
        ( 0.30, -0.02, 0.35),
        ( 0.42, -0.05, 0.70),
        ( 0.58, -0.08, 1.20),
    ]
    _spawn_strap("Badge_Lanyard_Right", right_pts, profile_obj, parent, fabric)


def _spawn_strap(name, pts, profile_obj, parent, material):
    curve_data = bpy.data.curves.new(name=f"{name}_Curve", type="CURVE")
    curve_data.dimensions = "3D"
    spline = curve_data.splines.new(type="BEZIER")
    spline.bezier_points.add(len(pts) - 1)
    for p, (x, y, z) in zip(spline.bezier_points, pts):
        p.co = (x, y, z)
        p.handle_left_type = "AUTO"
        p.handle_right_type = "AUTO"
    curve_data.bevel_mode = "OBJECT"
    curve_data.bevel_object = profile_obj

    strap = bpy.data.objects.new(name, curve_data)
    bpy.context.collection.objects.link(strap)
    strap.data.materials.append(material)
    strap.parent = parent
    return strap


# --------------------------------------------------------------------------
# Animation — natural swing
# --------------------------------------------------------------------------
def animate_swing(root: bpy.types.Object, frames: int = 120) -> None:
    scene = bpy.context.scene
    scene.frame_start = 1
    scene.frame_end = frames
    scene.render.fps = 30

    amp = math.radians(2.5)

    for f in (1, frames):
        root.rotation_euler = (0, 0, 0)
        root.keyframe_insert(data_path="rotation_euler", frame=f)
    quarter = frames // 4
    root.rotation_euler = (0, amp, 0)
    root.keyframe_insert(data_path="rotation_euler", frame=quarter)
    root.rotation_euler = (0, -amp, 0)
    root.keyframe_insert(data_path="rotation_euler", frame=quarter * 3)

    action = root.animation_data.action if root.animation_data else None
    if action is None:
        return
    fcurves_iters = []
    if hasattr(action, "fcurves") and action.fcurves:
        fcurves_iters.append(action.fcurves)
    elif hasattr(action, "layers"):
        for layer in action.layers:
            for strip in layer.strips:
                for slot in action.slots:
                    cbag = strip.channelbag(slot) if hasattr(strip, "channelbag") else None
                    if cbag is not None:
                        fcurves_iters.append(cbag.fcurves)
    for fcurves in fcurves_iters:
        for fcurve in fcurves:
            for kp in fcurve.keyframe_points:
                kp.interpolation = "BEZIER"


# --------------------------------------------------------------------------
# Preview lighting (for the .blend; not exported)
# --------------------------------------------------------------------------
def setup_preview_lights_and_cam() -> None:
    bpy.ops.object.light_add(type="AREA", location=(2.5, -2.5, 3.0))
    key = bpy.context.object
    key.data.energy = 1200
    key.data.size = 2.5
    key.rotation_euler = (math.radians(50), math.radians(15), math.radians(30))

    bpy.ops.object.light_add(type="AREA", location=(-2.5, -1.5, 1.6))
    rim = bpy.context.object
    rim.data.energy = 500
    rim.data.size = 2.0
    rim.data.color = (0.8, 0.86, 1.0)

    bpy.ops.object.camera_add(location=(0, -4.2, 0.2))
    cam = bpy.context.object
    cam.rotation_euler = (math.radians(85), 0, 0)
    bpy.context.scene.camera = cam


# --------------------------------------------------------------------------
# Build + export
# --------------------------------------------------------------------------
def build() -> bpy.types.Object:
    reset_scene()

    bpy.ops.object.empty_add(type="PLAIN_AXES", location=(0, 0, 0))
    root = bpy.context.object
    root.name = "Badge_Root"

    make_card(root)
    add_green_accent(root)
    add_face_text(root)
    make_clip(root)
    make_lanyard(root)

    animate_swing(root)
    setup_preview_lights_and_cam()
    return root


def export(root: bpy.types.Object) -> None:
    blend_path = OUT / "badge.blend"
    glb_path = OUT / "badge.glb"

    bpy.ops.wm.save_as_mainfile(filepath=str(blend_path))

    bpy.ops.object.select_all(action="DESELECT")

    def _select(obj):
        obj.select_set(True)
        for child in obj.children:
            _select(child)

    _select(root)
    bpy.context.view_layer.objects.active = root

    bpy.ops.export_scene.gltf(
        filepath=str(glb_path),
        export_format="GLB",
        use_selection=True,
        export_apply=True,
        export_animations=True,
        export_frame_range=True,
        export_materials="EXPORT",
        export_image_format="AUTO",
        export_yup=True,
    )

    print(f"[badge] wrote {blend_path}")
    print(f"[badge] wrote {glb_path} ({glb_path.stat().st_size} bytes)")


if __name__ == "__main__":
    root = build()
    export(root)
