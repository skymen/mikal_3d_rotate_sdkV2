export const config = {
  "returnType": "number",
  "description": "Scale Z (legacy)."
};

export const expose = true;

export default function () {
  return this._zScale;
};
