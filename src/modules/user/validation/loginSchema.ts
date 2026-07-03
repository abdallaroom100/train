import zx from "@/utils/zodValidateEnahnce";
   
const loginUserSchema = zx.object({
  email: zx.required("email").email(),
  password: zx.required("password").min(6),
});

export default loginUserSchema;
