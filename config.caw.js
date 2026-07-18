import {
  ADDON_CATEGORY,
  ADDON_TYPE,
  PLUGIN_TYPE,
  PROPERTY_TYPE,
} from "./template/enums.js";
import _version from "./version.js";
export const addonType = ADDON_TYPE.BEHAVIOR;
export const type = PLUGIN_TYPE.OBJECT;
export const id = "mikal_rotate_shape";
export const name = "Rotate 3D";
export const version = _version;
export const minConstructVersion = undefined;
export const author = "skymen";
export const website = "https://www.construct.net";
export const documentation = "https://www.construct.net";
export const description =
  "SDK v2 drop-in replacement for mikal_rotate_shape: applies the rotation natively via the engine quaternion instead of a draw-hook matrix rewrite.";
export const category = ADDON_CATEGORY.GENERAL;

export const hasDomside = false;
export const files = {
  extensionScript: {
    enabled: false, // set to false to disable the extension script
    watch: true, // set to true to enable live reload on changes during development
    targets: ["x86", "x64"],
    // you don't need to change this, the build step will rename the dll for you. Only change this if you change the name of the dll exported by Visual Studio
    name: "MyExtension",
  },
  fileDependencies: [],
  remoteFileDependencies: [
    // {
    //   src: "https://example.com/api.js", // Must use https:// or same-protocol // URLs. http:// is not allowed.
    //   type: "" // Optional: "" or "module". Empty string or omit for classic script.
    // }
  ],
  cordovaPluginReferences: [],
  cordovaResourceFiles: [],
};

// categories that are not filled will use the folder name
export const aceCategories = {};

export const info = {
  // icon: "icon.svg",
  // PLUGIN world only
  // defaultImageUrl: "default-image.png",
  Set: {
    // COMMON to all
    CanBeBundled: true,
    IsDeprecated: false,
    GooglePlayServicesEnabled: false,

    // BEHAVIOR only
    IsOnlyOneAllowed: false,

    // PLUGIN world only
    IsResizable: false,
    IsRotatable: false,
    Is3D: false,
    HasImage: false,
    IsTiled: false,
    SupportsZElevation: false,
    SupportsColor: false,
    SupportsEffects: false,
    MustPreDraw: false,

    // PLUGIN object only
    IsSingleGlobal: true,
  },
  // PLUGIN only
  AddCommonACEs: {
    Position: false,
    SceneGraph: false,
    Size: false,
    Angle: false,
    Appearance: false,
    ZOrder: false,
  },
};

export const properties = [
  // FROZEN ORDER — 4247 placed instances store these by id (source) and by
  // index 0-8 (export). Do not remove, reorder or rename.
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "angle-x",
    name: "Angle X",
    desc: "Rotation around X in degrees.",
    options: { initialValue: 0, interpolatable: true },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "angle-y",
    name: "Angle Y",
    desc: "Rotation around Y in degrees.",
    options: { initialValue: 0, interpolatable: true },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "angle-z",
    name: "Angle Z",
    desc: "Rotation around Z in degrees (overridden by the instance 2D angle seed, like the original addon).",
    options: { initialValue: 0, interpolatable: true },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "offset-x",
    name: "Offset X",
    desc: "Rotation center offset X (legacy; unsupported by the native port - a warning is logged if non-zero).",
    options: { initialValue: 0 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "offset-y",
    name: "Offset Y",
    desc: "Rotation center offset Y (legacy; unsupported by the native port).",
    options: { initialValue: 0 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "offset-z",
    name: "Offset Z",
    desc: "Rotation center offset Z (legacy; unsupported by the native port).",
    options: { initialValue: 0 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "scale-x",
    name: "Scale X",
    desc: "Legacy 3D scale (unsupported by the native port - a warning is logged if not 1).",
    options: { initialValue: 1 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "scale-y",
    name: "Scale Y",
    desc: "Legacy 3D scale (unsupported by the native port).",
    options: { initialValue: 1 },
  },
  {
    type: PROPERTY_TYPE.FLOAT,
    id: "scale-z",
    name: "Scale Z",
    desc: "Legacy 3D scale (unsupported by the native port).",
    options: { initialValue: 1 },
  },
];
