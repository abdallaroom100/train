import { z } from "zod";

/**
 * zx is a zod validation  with some enhances
 */
const zx = {
  ...z,
  requiredString: (fieldName: string) =>
    z.string({
      error: `${fieldName} field is required`,
    }),

  requiredNumber: (fieldName: string) =>
    z.number({
      error: `${fieldName} field is required`,
    }),

  requiredBoolean: (fieldName: string) =>
    z.boolean({
      error: `${fieldName} field is required`,
    }),
};

export default zx;
