export const config = {
  "returnType": "number",
  "description": "Center offset Z (legacy)."
};

export const expose = true;

export default function () {
  return this._zOffset;
};
