export const config = {
  "returnType": "number",
  "description": "Z angle in degrees."
};

export const expose = true;

export default function () {
  return this._zAngle;
};
