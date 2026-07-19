<img src="./src/icon.svg" width="100" /><br>
# Rotate 3D
<i>SDK v2 drop-in replacement for mikal_rotate_shape: applies the rotation natively via the engine quaternion instead of a draw-hook matrix rewrite.</i> <br>
### Version 2.0.0.0

[<img src="https://placehold.co/200x50/4493f8/FFF?text=Download&font=montserrat" width="200"/>](https://github.com/skymen/mikal_3d_rotate_sdkV2/releases/download/mikal_rotate_shape-2.0.0.0.c3addon/mikal_rotate_shape-2.0.0.0.c3addon)
<br>
<sub> [See all releases](https://github.com/skymen/mikal_3d_rotate_sdkV2/releases) </sub> <br>

#### What's New in 2.0.0.0
- **Added:** port to v2 in compat mode

<sub>[View full changelog](#changelog)</sub>

---
<b><u>Author:</u></b> skymen <br>
<sub>Made using [CAW](https://marketplace.visualstudio.com/items?itemName=skymen.caw) </sub><br>

## Table of Contents
- [Usage](#usage)
- [Examples Files](#examples-files)
- [Properties](#properties)
- [Actions](#actions)
- [Conditions](#conditions)
- [Expressions](#expressions)
---
## Usage
To build the addon, run the following commands:

```
npm i
npm run build
```

To run the dev server, run

```
npm i
npm run dev
```

## Examples Files

---
## Properties
| Property Name | Description | Type |
| --- | --- | --- |
| Angle X | Rotation around X in degrees. | float |
| Angle Y | Rotation around Y in degrees. | float |
| Angle Z | Rotation around Z in degrees (overridden by the instance 2D angle seed, like the original addon). | float |
| Offset X | Rotation center offset X (legacy; unsupported by the native port - a warning is logged if non-zero). | float |
| Offset Y | Rotation center offset Y (legacy; unsupported by the native port). | float |
| Offset Z | Rotation center offset Z (legacy; unsupported by the native port). | float |
| Scale X | Legacy 3D scale (unsupported by the native port - a warning is logged if not 1). | float |
| Scale Y | Legacy 3D scale (unsupported by the native port). | float |
| Scale Z | Legacy 3D scale (unsupported by the native port). | float |


---
## Actions
| Action | Description | Params
| --- | --- | --- |
| Enable frag light | Legacy fragment-lighting toggle (no-op in the native port). | Enable             *(boolean)* <br> |
| Enable quaternion | Toggle quaternion mode (otherwise the euler angles are used). | Enable             *(boolean)* <br> |
| Rotate towards position | Rotate to look at a 3D position, with additional euler offsets and an up vector. | X             *(number)* <br>Y             *(number)* <br>Z             *(number)* <br>Angle X             *(number)* <br>Angle Y             *(number)* <br>Angle Z             *(number)* <br>Up X             *(number)* <br>Up Y             *(number)* <br>Up Z             *(number)* <br> |
| Set center offset | Legacy rotation-center offset (unsupported by the native port; stored only). | Offset X             *(number)* <br>Offset Y             *(number)* <br>Offset Z             *(number)* <br> |
| Set quaternion | Set the rotation quaternion from a JSON array string [x,y,z,w] (enable quaternion mode to use it). | Quaternion             *(string)* <br> |
| Set rotation angles | Set the 3D rotation euler angles (degrees). | Angle X             *(number)* <br>Angle Y             *(number)* <br>Angle Z             *(number)* <br> |
| Set rotation angles XY | Deprecated: set the X and Y rotation angles. | Angle X             *(number)* <br>Angle Y             *(number)* <br> |
| Set scale | Legacy 3D scale (unsupported by the native port; stored only). | Scale X             *(number)* <br>Scale Y             *(number)* <br>Scale Z             *(number)* <br> |


---
## Conditions
| Condition | Description | Params
| --- | --- | --- |


---
## Expressions
| Expression | Description | Return Type | Params
| --- | --- | --- | --- |
| AngleX | X angle in degrees. | number |  | 
| AngleY | Y angle in degrees. | number |  | 
| AngleZ | Z angle in degrees. | number |  | 
| OffsetX | Center offset X (legacy). | number |  | 
| OffsetY | Center offset Y (legacy). | number |  | 
| OffsetZ | Center offset Z (legacy). | number |  | 
| Quaternion | The quaternion as a JSON array string (identity when quaternion mode is off). | string |  | 
| ScaleX | Scale X (legacy). | number |  | 
| ScaleY | Scale Y (legacy). | number |  | 
| ScaleZ | Scale Z (legacy). | number |  | 


---
## Changelog

**2.0.0.0**
- **Added:** port to v2 in compat mode

**0.0.0.0**
- **Added:** Initial release.
