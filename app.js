const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

mongoose.connect("mongodb://127.0.0.1:27017/mobile");

const Mobile = mongoose.model("Mobile", {
    brand: String,
    model: String,
    ram: String,
    storage: String,
    price: Number
});

// Show all mobiles
app.get("/", async (req, res) => {
    let mobiles = await Mobile.find();
    res.render("home", { mobiles });
});

// Open Add Page
app.get("/add", (req, res) => {
    res.render("add");
});

// Add Mobile
app.post("/add", async (req, res) => {
    await Mobile.create(req.body);
    res.redirect("/");
});


app.get("/search", async (req, res) => {

    let mobiles = await Mobile.find({
        brand: req.query.brand
    });

    res.render("home", { mobiles });

});


app.get("/delete/:id", async (req, res) => {

    await Mobile.findByIdAndDelete(req.params.id);

    res.redirect("/");

});

app.listen(3001);




