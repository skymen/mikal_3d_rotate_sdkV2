export const config = {
  "returnType": "number",
  "description": "Scale Y (legacy)."
};

export const expose = true;

export default function () {
  return this._yScale;
};
