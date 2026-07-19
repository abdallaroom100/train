import zx from "@/utils/zodValidateEnahnce";
   
const registerUserValidation = zx.object({
  name: zx.requiredString("name").min(3),
  email: zx.requiredString("email").email(),
  gender: zx.enum(["male", "female"],"gender must be (male) or (female)"),
  password: zx.requiredString("password").min(6),
});

export default registerUserValidation;
