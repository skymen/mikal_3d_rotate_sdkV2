export const config = {
  "returnType": "number",
  "description": "Y angle in degrees."
};

export const expose = true;

export default function () {
  return this._yAngle;
};
