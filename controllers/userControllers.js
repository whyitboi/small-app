import { body, validationResult, matchedData } from "express-validator";
import * as db from "../db/queries.js";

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
export const getUsername = async (req, res) => {
  const usernames = await db.getAllUsernames();
  // console.log(`Usernames:`, usernames);
  res.render("index", { title: "Usernames", usernames: usernames });
};

export const getNewUsername = (req, res) => {
  res.render("new", { title: "New Username" });
};

export const postNewUsername = [
  validateUsername,
  async (req, res) => {
    const errors = validationResult(req);
    // console.log(req.body.userName);

    if (!errors.isEmpty()) {
      return res.status(400).render("new", {
        title: "New Username",
        errors: errors.array(),
        userName: req.body,
      });
    }
    const { userName } = matchedData(req);
    await db.insertUsernames(userName);
    res.redirect("/");
  },
];

export const posttUsernameBySearchString = async (req, res) => {
  const query = (req.body.search ?? "").toLowerCase();
  const usernames = await db.searchUsernames(query);
  res.render("index", { title: "Search usernames", usernames });
};
