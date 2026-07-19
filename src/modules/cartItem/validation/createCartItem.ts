import zx from "@/utils/zodValidateEnahnce";



export const createCartItemSchema = zx.object({
    product:zx.requiredString("product"),
})


