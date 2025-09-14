import express from "express";

const articleInfo = [
  { name: "learn-react", upvotes: 0, comments: [] },
  { name: "learn-node", upvotes: 0, comments: [] },
  { name: "learn-mongo", upvotes: 0, comments: [] },
];

const app = express();

app.use(express.json());

app.post("/api/articles/:name/upvote", (req, res) => {
  const article = articleInfo.find((a) => a.name === req.params.name);
  article.upvotes += 1;

  res.json(article);
});

app.post("/api/articles/:name/comments", (req, res) => {
  const { name } = req.params;
  const { postedBy, text } = req.body;

  const article = articleInfo.find((a) => a.name === name);

  article.comments.push({ postedBy, text });

  res.json(article);
});

// app.get("/hello", function (req, res) {
//   res.send("Hello from GET!");
// });

// app.get("/hello/:name", function (req, res) {
//   res.send("Hello, " + req.params.name + " from GET!");
// });

// app.post("/hello", function (req, res) {
//   res.send("Hello, " + req.body.name + " from POST!");
// });

app.listen(8000, function () {
  console.log("Example app listening on port 8000!");
});
