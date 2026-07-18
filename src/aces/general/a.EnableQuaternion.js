export const config = {
  "listName": "Enable quaternion",
  "displayText": "{my} Set quaternion mode [i]{0}[/i]",
  "description": "Toggle quaternion mode (otherwise the euler angles are used).",
  "params": [
    {
      "id": "enable",
      "name": "Enable",
      "desc": "Enable.",
      "type": "boolean",
      "initialValue": "true"
    }
  ]
};

export const expose = true;

export default function (enable) {
  this._useQuaternion = enable;
  this._markDirty();
};
