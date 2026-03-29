const express = require('express');
const zod = require('zod');

const router = express.Router();

const signupSchema = zod.object({
  name: zod.string().min(2).max(100),
  email: zod.string().email(),
  password: zod.string().min(6).max(100)
});

router.post("/signup", (req, res) => {
  // Handle signup logic here
   const body = req.body;
   const { success } = signupSchema.safeParse(body);
   if (!success) {
     return res.status(400).json({ error: "Invalid input" });
   }

   const user = User.findOne({
        username: body.username
   })

   if(user._id) {
    return res.status(400).json({ error: "User already exists" });
   }

   const dbUser = await 

   
});

module.exports = router;