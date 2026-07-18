export const config = {
  "highlight": true,
  "listName": "Rotate towards position",
  "displayText": "{my} Rotate towards [b]{0}, {1}, {2}[/b] (angles {3},{4},{5}, up {6},{7},{8})",
  "description": "Rotate to look at a 3D position, with additional euler offsets and an up vector.",
  "params": [
    {
      "id": "x",
      "name": "X",
      "desc": "Target X.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "y",
      "name": "Y",
      "desc": "Target Y.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "z",
      "name": "Z",
      "desc": "Target Z.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "angle-x",
      "name": "Angle X",
      "desc": "Additional X rotation (degrees).",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "angle-y",
      "name": "Angle Y",
      "desc": "Additional Y rotation (degrees).",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "angle-z",
      "name": "Angle Z",
      "desc": "Additional Z rotation (degrees).",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "up-x",
      "name": "Up X",
      "desc": "Up vector X.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "up-y",
      "name": "Up Y",
      "desc": "Up vector Y.",
      "type": "number",
      "initialValue": "0"
    },
    {
      "id": "up-z",
      "name": "Up Z",
      "desc": "Up vector Z.",
      "type": "number",
      "initialValue": "1"
    }
  ]
};

export const expose = true;

export default function (x, y, z, ax, ay, az, upX, upY, upZ) {
  this._rotateTowardsPosition(x, y, z, ax, ay, az, upX, upY, upZ);
};
