import zx from "@/utils/zodValidateEnahnce";
   
const loginUserSchema = zx.object({
  email: zx.requiredString("email").email(),
  password: zx.requiredString("password").min(6),
});

export default loginUserSchema;
