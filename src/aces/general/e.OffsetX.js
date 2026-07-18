export const config = {
  "returnType": "number",
  "description": "Center offset X (legacy)."
};

export const expose = true;

export default function () {
  return this._xOffset;
};
