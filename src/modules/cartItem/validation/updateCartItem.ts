import zx from "@/utils/zodValidateEnahnce";




const updateCartItemSchema = zx.object({
  quantity:zx.requiredNumber("quantity").min(1,"the minimum quantity must be 1").positive()
})


export default updateCartItemSchema