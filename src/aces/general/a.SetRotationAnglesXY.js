export const config = {
  "isDeprecated": true,
  "listName": "Set rotation angles XY",
  "displayText": "{my} Set rotation to [b]{0}, {1}[/b]",
  "description": "Deprecated: set the X and Y rotation angles.",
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
    }
  ]
};

export const expose = true;

export default function (x, y) {
  this._xAngle = x;
  this._yAngle = y;
  this._markDirty();
};
