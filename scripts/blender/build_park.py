"""
Assemble a conceptual Atriwal park and export GLB + poster.

Run with Blender in background mode:

    blender --background --python scripts/blender/build_park.py

This is a concept layout, not a survey of the real property.
"""

from __future__ import annotations

import math
import os
from pathlib import Path

import bpy

ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = ROOT / "public" / "models" / "atriwal-park.glb"
POSTER_PATH = ROOT / "public" / "media" / "blender-poster.png"


def reset_scene() -> None:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.samples = 64
    scene.render.resolution_x = 1920
    scene.render.resolution_y = 1080
    scene.render.filepath = str(POSTER_PATH)
    scene.unit_settings.system = "METRIC"


def mat(name: str, color: tuple[float, float, float], roughness: float = 0.45, metallic: float = 0.0):
    material = bpy.data.materials.new(name)
    material.use_nodes = True
    bsdf = material.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    return material


def add_mesh(name: str, primitive: str, location, scale, material, rotation=(0.0, 0.0, 0.0)):
    getattr(bpy.ops.mesh, f"primitive_{primitive}_add")(location=location, rotation=rotation)
    obj = bpy.context.active_object
    obj.name = name
    obj.scale = scale
    if obj.data.materials:
        obj.data.materials[0] = material
    else:
        obj.data.materials.append(material)
    return obj


def slide_tower(origin, slide_mat, steel_mat):
    x, y, z = origin
    add_mesh("TowerCore", "cylinder", (x, y, z + 6.0), (1.1, 1.1, 6.0), steel_mat)
    for index, angle in enumerate((0.2, 1.4, 2.6, 4.0)):
        curve = bpy.data.curves.new(f"SlideCurve{index}", "CURVE")
        curve.dimensions = "3D"
        curve.bevel_depth = 0.42
        curve.bevel_resolution = 6
        spline = curve.splines.new("NURBS")
        spline.points.add(5)
        for i, point in enumerate(spline.points):
            t = i / 5
            px = x + math.cos(angle + t * 3.2) * (2.4 + t * 3.5)
            py = y + math.sin(angle + t * 3.2) * (2.4 + t * 3.5)
            pz = z + 11.2 - t * 10.4
            point.co = (px, py, pz, 1.0)
        spline.use_endpoint_u = True
        obj = bpy.data.objects.new(f"Slide{index}", curve)
        bpy.context.collection.objects.link(obj)
        obj.data.materials.append(slide_mat)
        add_mesh(
            f"SlideSupport{index}",
            "cylinder",
            (x + math.cos(angle) * 3.2, y + math.sin(angle) * 3.2, z + 4.0),
            (0.12, 0.12, 4.0),
            steel_mat,
        )


def pool(name, location, scale, water_mat, deck_mat):
    add_mesh(f"{name}Deck", "cube", (location[0], location[1], 0.08), (scale[0] + 1.4, scale[1] + 1.4, 0.08), deck_mat)
    water = add_mesh(name, "cube", (location[0], location[1], 0.18), scale, water_mat)
    water.data.materials[0].node_tree.nodes["Principled BSDF"].inputs["Transmission Weight"].default_value = 0.35


def ferris_wheel(origin, steel_mat, cabin_mat):
    x, y, z = origin
    add_mesh("WheelHub", "cylinder", (x, y, z + 8.0), (0.25, 0.25, 0.4), steel_mat, rotation=(math.radians(90), 0, 0))
    bpy.ops.mesh.primitive_torus_add(location=(x, y, z + 8.0), rotation=(math.radians(90), 0, 0), major_radius=6.2, minor_radius=0.12)
    rim = bpy.context.active_object
    rim.name = "WheelRim"
    rim.data.materials.append(steel_mat)
    add_mesh("WheelLegL", "cube", (x - 1.6, y, z + 4.0), (0.12, 0.12, 4.0), steel_mat)
    add_mesh("WheelLegR", "cube", (x + 1.6, y, z + 4.0), (0.12, 0.12, 4.0), steel_mat)
    for i in range(10):
        angle = (i / 10) * math.tau
        add_mesh(
            f"Cabin{i}",
            "cube",
            (x + math.cos(angle) * 6.2, y, z + 8.0 + math.sin(angle) * 6.2),
            (0.45, 0.35, 0.4),
            cabin_mat,
        )


def palm(location, trunk_mat, leaf_mat):
    x, y, z = location
    add_mesh(f"PalmTrunk{x}{y}", "cylinder", (x, y, z + 2.4), (0.16, 0.16, 2.4), trunk_mat)
    for i in range(6):
        angle = i * math.tau / 6
        add_mesh(
            f"PalmLeaf{x}{y}{i}",
            "cube",
            (x + math.cos(angle) * 1.1, y + math.sin(angle) * 1.1, z + 4.7),
            (1.3, 0.18, 0.05),
            leaf_mat,
            rotation=(0.4, 0.0, angle),
        )


def resort_block(location, wall_mat, roof_mat):
    x, y, z = location
    add_mesh(f"Resort{x}", "cube", (x, y, z + 1.6), (4.5, 2.6, 1.6), wall_mat)
    add_mesh(f"ResortRoof{x}", "cube", (x, y, z + 3.35), (4.8, 2.9, 0.18), roof_mat)


def setup_world():
    world = bpy.data.worlds.new("ParkWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes["Background"]
    bg.inputs[0].default_value = (0.55, 0.74, 0.92, 1.0)
    bg.inputs[1].default_value = 1.1
    sun = bpy.data.lights.new("Sun", "SUN")
    sun.energy = 4.5
    sun_obj = bpy.data.objects.new("Sun", sun)
    sun_obj.rotation_euler = (math.radians(48), math.radians(15), math.radians(35))
    bpy.context.collection.objects.link(sun_obj)
    cam_data = bpy.data.cameras.new("HeroCam")
    cam = bpy.data.objects.new("HeroCam", cam_data)
    cam.location = (22.0, -26.0, 14.0)
    cam.rotation_euler = (math.radians(68), 0.0, math.radians(38))
    bpy.context.collection.objects.link(cam)
    bpy.context.scene.camera = cam


def build():
    reset_scene()
    grass = mat("Grass", (0.27, 0.48, 0.24), 0.85)
    deck = mat("Deck", (0.82, 0.76, 0.66), 0.55)
    water = mat("Water", (0.05, 0.45, 0.58), 0.08, 0.0)
    steel = mat("Steel", (0.75, 0.78, 0.8), 0.28, 0.7)
    coral = mat("CoralSlide", (0.95, 0.38, 0.28), 0.32)
    gold = mat("GoldSlide", (0.96, 0.78, 0.32), 0.3)
    teal = mat("TealSlide", (0.05, 0.66, 0.72), 0.3)
    cabin = mat("Cabin", (0.95, 0.55, 0.28), 0.4)
    trunk = mat("Trunk", (0.38, 0.26, 0.16), 0.8)
    leaf = mat("Leaf", (0.18, 0.42, 0.2), 0.7)
    wall = mat("Wall", (0.93, 0.9, 0.84), 0.6)
    roof = mat("Roof", (0.18, 0.28, 0.36), 0.5)

    add_mesh("Ground", "cube", (0, 0, -0.15), (40, 40, 0.15), grass)
    slide_tower((-6.0, 4.0, 0.0), coral, steel)
    slide_tower((5.5, 6.5, 0.0), teal, steel)
    pool("WavePool", (0.0, -2.0, 0.0), (7.5, 4.5, 0.16), water, deck)
    pool("KidsPool", (-10.0, -8.0, 0.0), (3.2, 2.4, 0.12), water, deck)
    ferris_wheel((14.0, 2.0, 0.0), steel, cabin)
    for loc in ((-16, -4, 0), (-14, 8, 0), (10, -12, 0), (18, -8, 0), (-2, 14, 0)):
        palm(loc, trunk, leaf)
    resort_block((-18, 12, 0), wall, roof)
    resort_block((-10, 14, 0), wall, roof)
    add_mesh("Walkway", "cube", (0, -10, 0.05), (16, 1.1, 0.05), deck)
    setup_world()

    MODEL_PATH.parent.mkdir(parents=True, exist_ok=True)
    POSTER_PATH.parent.mkdir(parents=True, exist_ok=True)
    bpy.ops.export_scene.gltf(filepath=str(MODEL_PATH), export_format="GLB")
    bpy.ops.render.render(write_still=True)
    print(f"Exported {MODEL_PATH}")
    print(f"Rendered {POSTER_PATH}")


if __name__ == "__main__":
    build()
