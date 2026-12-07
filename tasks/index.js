const express = require("express");
const app = express();
const port = 3000;
const morgan = require("morgan");
const session = require("express-session");
const sessionConfig = {
  secret: "fågel råger",
  resave: false,
  saveUnitialized: true,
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
  if (!req.session.tasks) {
    req.session.tasks = [];
  }

  const data = {
    tasks: req.session.tasks,
  };
  res.render("tasks", data);
});

app.post("/addTask", (req, res) => {
  const newTask = req.body.task;
  req.session.tasks.push(newTask);
  res.redirect("/");
});

app.post("/clearTasks", (req, res) => {
  req.session.tasks = [];
  res.redirect("/");
});

app.listen(port, () => {
  console.log("Servern är startad");
});
