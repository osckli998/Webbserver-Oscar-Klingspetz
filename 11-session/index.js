const express = require("express");
const app = express();
const port = 3000;
const morgan = require("morgan");
const session = require("express-session");

app.set("view engine", "pug");
app.set("views", "veiws");

app.get("/", (req, res) => {
  console.log("Sessions");
});

const sessionConfig = {
  secret: "fågel råger",
  resave: false,
  saveUninitialized: true,
  cookie: { maxAge: 540000 },
};

app.use(session(sessionConfig));
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get("/session-demo", (req, res) => {
  if (req.session.views) {
    req.session.views++;
  } else {
    req.session.views = 1;
  }

  res.render("sessionCount", { views: req.session.views });
});

app.get("/hello", (req, res) => {
  res.render("hello");
});

app.post("/hello", (req, res) => {
  req.session.username = req.body.username;
});

app.get("/kill-session", (req, res) => {
  req.session.destroy;
  res.redirect("/", { views: req.session.views });
});

app.listen(port, () => {
  console.log(`Servern körs på ${port}`);
});
