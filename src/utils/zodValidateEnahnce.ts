import  {z} from "zod"


/**
 * zx is a zod validation  with some enhances 
 */
const zx = {
    ...z,
    required: (fieldName: string) =>
    z.string({
      error: `${fieldName} is required`,
    }),
  }

  export default zx