export const config = {
  "listName": "Set center offset",
  "displayText": "{my} Set center offset to [i]{0}, {1}, {2}[/i]",
  "description": "Legacy rotation-center offset (unsupported by the native port; stored only).",
  "params": [
    {
      "id": "offset-x",
      "name": "Offset X",
      "desc": "X offset.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "offset-y",
      "name": "Offset Y",
      "desc": "Y offset.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "offset-z",
      "name": "Offset Z",
      "desc": "Z offset.",
      "type": "number",
      "initialValue": "0"
    }
  ]
};

export const expose = true;

export default function (x, y, z) {
  this._xOffset = x;
  this._yOffset = y;
  this._zOffset = z;
  this._warnUnsupported();
  this._markDirty();
};
