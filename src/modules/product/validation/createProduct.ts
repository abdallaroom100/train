import zx from "@/utils/zodValidateEnahnce";

export const createProductSchema = zx.object({
  name: zx.requiredString("name").min(3, "name field must be atleast 3 chars"),
  price: zx.requiredNumber("price"),
  stock: zx.number(),
  category: zx.array(
    zx.string().min(3, "category field must be atleast 3 chars"),
    {
      error: "category field must be an array",
    },
  ),
});
