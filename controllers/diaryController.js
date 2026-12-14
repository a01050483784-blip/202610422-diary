const Diary = require("../models/diaryModel");

const getDiaries = async (req, res, next) => {
  try {
    const diaries = await Diary.find().sort({ createdAt: -1 });
    res.render("index", { diaries });
  } catch (err) {
    next(err);
  }
};

const createDiary = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    await Diary.create({ title, content });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

const getEditDiary = async (req, res, next) => {
  try {
    const diary = await Diary.findById(req.params.id);
    res.render("edit", { diary });
  } catch (err) {
    next(err);
  }
};

const updateDiary = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    await Diary.findByIdAndUpdate(req.params.id, { title, content });
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

const deleteDiary = async (req, res, next) => {
  try {
    await Diary.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  getDiaries,
  createDiary,
  getEditDiary,
  updateDiary,
  deleteDiary
};