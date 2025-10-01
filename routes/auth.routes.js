  // app.post(
  //   "/api/auth/signup",
  //   [
  //     verifySignUp.checkDuplicateUsernameOrEmail,
  //     verifySignUp.checkRolesExisted
  //   ],
  //   controller.signup
  // );

const express = require('express');
const router = express.Router();
const { verifySignUp } = require("../middleware");
const controller = require("../controller/auth.controller");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.post("/signup", controller.signup);
router.post("/signin", controller.signin);
router.post("/logout", controller.logout);
 
module.exports = router;