# Blender-exported GLB assets

Drop GLB files here. The app resolves them by exact filename:

- `badge.glb`        → Landing + Chapter 01 (trainee ID badge)
- `environment.glb`  → Chapter 03 (factory CNC + circuit board)
- `safety.glb`       → Chapter 04 (safety helmet + glasses)

While a file is absent, the corresponding HeroSlot renders an empty
state ("Awaiting Blender GLB") instead of any substitute. Add the GLB
and rebuild — no code change needed.

Recommended export settings (Blender → glTF 2.0):
- Format: glTF Binary (.glb)
- Transform: +Y Up
- Materials: Export, with KHR_materials_* extensions enabled
- Images: PNG or JPEG, 1024–2048 for hero objects
- Draco compression: on (speed/size trade-off)
- Animations: include only the idle loop
