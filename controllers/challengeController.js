const Challenge = require("../models/Challenge");

const createChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.create(req.body);

    res.status(201).json(challenge);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const getChallenges = async (req, res) => {
  try {
    const challenges = await Challenge.find();

    res.status(200).json(challenges);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const updateChallenge = async (req, res) => {
  try {
    const challenge = await Challenge.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.status(200).json(challenge);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const deleteChallenge = async (req, res) => {
  try {
    await Challenge.findByIdAndDelete(req.params.id);

    res.status(200).json({
      message: "Challenge Deleted"
    });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  createChallenge,
  getChallenges,
  updateChallenge,
  deleteChallenge
};