export const config = {
  "returnType": "number",
  "description": "Scale X (legacy)."
};

export const expose = true;

export default function () {
  return this._xScale;
};
