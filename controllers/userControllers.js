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
//Allows the controller decide what path to use
export const getUsername = async (req, res) => {
  const searchQuery = req.query.search?.trim();
  const usernames = searchQuery
    ? await db.searchUsernames(searchQuery)
    : await db.getAllUsernames();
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
        userName: req.body.userName,
      });
    }
    const { userName } = matchedData(req);
    await db.insertUsernames(userName);
    res.redirect("/");
  },
];
export const getDelete = (req, res) => {
  res.render("delete", { title: "Delete usernames" });
};
export const postDelete = async (req, res) => {
  //db.query here
  if (req.body.delete === "true") {
    await db.deletAllUsernames();
  }
  res.redirect("/");
};
