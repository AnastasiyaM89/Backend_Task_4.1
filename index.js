const express = require("express");
const chalk = require("chalk");
const path = require("path");
const {
  addNote,
  getNotes,
  removeNote,
  updateNote,
} = require("./notes.controller");

const port = 3000;
const app = express();

app.set("view engine", "ejs");
app.set("views", "pages");

app.use(express.static(path.resolve(__dirname, "public")));
app.use(
  express.urlencoded({
    extended: true,
  })
);
app.use(express.json());

app.get("/", async (req, res) => {
  res.render("index", {
    title: "Express App",
    notes: await getNotes(),
    created: false,
  });
});

app.post("/", async (req, res) => {
  if (req.body.title) {
    await addNote(req.body.title);
  }
  res.redirect("/");
});

app.delete("/:id", async (req, res) => {
  await removeNote(req.params.id);
  res.redirect("/");
});

app.put("/:id", async (req, res) => {
  const updatedNote = await updateNote(req.params.id, req.body.title);
  res.json(updatedNote);
});

app.listen(port, () => {
  console.log(chalk.green(`Server has been started on port ${port}...`));
});
