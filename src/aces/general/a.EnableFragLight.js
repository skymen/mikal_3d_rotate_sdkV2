export const config = {
  "listName": "Enable frag light",
  "displayText": "{my} Set frag light [i]{0}[/i]",
  "description": "Legacy fragment-lighting toggle (no-op in the native port).",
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
  this._fragLight = enable; // stored only; native rendering handles lighting
};
