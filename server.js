const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));


app.use(express.static(path.join(__dirname, "public")));


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

function getBmiCategory(bmi) {
  if (bmi < 18.5) return { label: "Underweight", cssClass: "underweight" };
  if (bmi < 24.9) return { label: "Normal weight", cssClass: "normal" };
  if (bmi < 29.9) return { label: "Overweight", cssClass: "overweight" };
  return { label: "Obese", cssClass: "obese" };
}


app.get("/", (req, res) => {
  res.render("index", {
    result: null,
    error: null,
    values: { weight: "", height: "" },
  });
});


app.post("/calculate-bmi", (req, res) => {
  const weight = Number(req.body.weight);
  const height = Number(req.body.height);

  if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
    return res.status(400).render("index", {
      result: null,
      error: "Please enter positive numbers for weight (kg) and height (m).",
      values: { weight: req.body.weight ?? "", height: req.body.height ?? "" },
    });
  }

  const bmi = weight / (height * height);
  const bmiRounded = Math.round(bmi * 10) / 10;

  const category = getBmiCategory(bmiRounded);

  return res.render("index", {
    result: { bmi: bmiRounded, category: category.label, cssClass: category.cssClass },
    error: null,
    values: { weight, height },
  });
});

app.listen(PORT, () => {
  console.log(`Server running: http://localhost:${PORT}`);
});
