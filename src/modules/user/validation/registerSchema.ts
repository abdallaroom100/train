import zx from "@/utils/zodValidateEnahnce";
   
const registerUserValidation = zx.object({
  name: zx.required("name").min(3),
  email: zx.required("email").email(),
  gender: zx.enum(["male", "female"],"gender must be (male) or (female)"),
  password: zx.required("password").min(6),
});

export default registerUserValidation;
