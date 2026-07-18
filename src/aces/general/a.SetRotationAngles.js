export const config = {
  "highlight": true,
  "listName": "Set rotation angles",
  "displayText": "{my} Set rotation to [b]{0}, {1}, {2}[/b]",
  "description": "Set the 3D rotation euler angles (degrees).",
  "params": [
    {
      "id": "angle-x",
      "name": "Angle X",
      "desc": "X angle in degrees.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "angle-y",
      "name": "Angle Y",
      "desc": "Y angle in degrees.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "angle-z",
      "name": "Angle Z",
      "desc": "Z angle in degrees.",
      "type": "number",
      "initialValue": "0"
    }
  ]
};

export const expose = true;

export default function (x, y, z) {
  this._xAngle = x;
  this._yAngle = y;
  this._zAngle = z;
  this._markDirty();
};
