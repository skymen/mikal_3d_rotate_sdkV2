export const config = {
  "listName": "Set scale",
  "displayText": "{my} Set scale to [i]{0}, {1}, {2}[/i]",
  "description": "Legacy 3D scale (unsupported by the native port; stored only).",
  "params": [
    {
      "id": "scale-x",
      "name": "Scale X",
      "desc": "X scale.",
      "type": "number",
      "initialValue": "1"
    },
    {
      "id": "scale-y",
      "name": "Scale Y",
      "desc": "Y scale.",
      "type": "number",
      "initialValue": "1"
    },
    {
      "id": "scale-z",
      "name": "Scale Z",
      "desc": "Z scale.",
      "type": "number",
      "initialValue": "1"
    }
  ]
};

export const expose = true;

export default function (x, y, z) {
  this._xScale = x;
  this._yScale = y;
  this._zScale = z;
  this._warnUnsupported();
  this._markDirty();
};
