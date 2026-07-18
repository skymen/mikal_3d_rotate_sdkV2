export const config = {
  "returnType": "number",
  "description": "Center offset Y (legacy)."
};

export const expose = true;

export default function () {
  return this._yOffset;
};
