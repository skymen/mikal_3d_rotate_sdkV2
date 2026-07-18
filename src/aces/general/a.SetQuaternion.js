export const config = {
  "listName": "Set quaternion",
  "displayText": "{my} Set quaternion to [i]{0}[/i]",
  "description": "Set the rotation quaternion from a JSON array string [x,y,z,w] (enable quaternion mode to use it).",
  "params": [
    {
      "id": "quaternion",
      "name": "Quaternion",
      "desc": "JSON array [x,y,z,w].",
      "type": "string",
      "initialValue": ""
    }
  ]
};

export const expose = true;

export default function (quaternion) {
  try {
    const q = JSON.parse(quaternion);
    if (Array.isArray(q) && q.length === 4) {
      this._quaternion = q;
      this._markDirty();
    }
  } catch (e) {}
};
