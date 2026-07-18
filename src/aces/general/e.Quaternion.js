export const config = {
  "returnType": "string",
  "description": "The quaternion as a JSON array string (identity when quaternion mode is off)."
};

export const expose = true;

export default function () {
  if (this._useQuaternion) return JSON.stringify(this._quaternion);
  return JSON.stringify([0, 0, 0, 1]);
};
