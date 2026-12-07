const express = require("express");
const app = express();
const port = 3000;
const morgan = require("morgan");
const session = require("express-session");

const sessionConfig = {
  secret: "fågel råger",
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 540000 },
};

app.set("view engine", "pug");
app.set("views", "views");

app.use(session(sessionConfig));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/", (req, res) => {
  console.log("Sessions");
  res.send("Sessions");
});

app.get("/session-demo", (req, res) => {
  if (req.session.views) {
    req.session.views++;
  } else {
    req.session.views = 1;
  }

  res.render("sessionCount", { views: req.session.views });
});

app.get("/hello", (req, res) => {
  const data = {
    username: req.session.username,
  };
  res.render("hello", data);
});

app.post("/hello", (req, res) => {
  req.session.username = req.body.username;
  res.redirect("/hello");
});

app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/");
});

app.get("/kill-session", (req, res) => {
  req.session.destroy();
  res.redirect("/", { views: req.session.views });
});

app.listen(port, () => {
  console.log(`Servern körs på ${port}`);
});
