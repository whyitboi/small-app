import { body, validationResult, matchedData } from "express-validator";

const validateUsername = [
  body("userName")
    .trim()
    .notEmpty()
    .withMessage(`Username cannot be empty`)
    .isAlpha()
    .withMessage("Username must only contain alphabets")
    .isLength({ min: 3, max: 10 })
    .withMessage(`Username must be at least 3 or at most 10 characters`),
];
export const getUsername = (req, res) => {
  res.render("index", { title: "Username" });
  console.log(`usernames will be logged here - wip`);
};

export const getNewUsername = (req, res) => {
  res.render("new", { title: "New Username" });
};

export const postNewUsername = [
  validateUsername,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("new", {
        title: "New Username",
        errors: errors.array(),
        username: req.body.userName,
      });
    }
    const { userName } = matchedData(req);
    console.log(`username to be saved: ${req.body.userName}`);
    res.redirect("/");
  },
];
