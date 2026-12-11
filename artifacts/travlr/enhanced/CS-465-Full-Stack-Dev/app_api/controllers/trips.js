'use strict';
const mongoose = require('mongoose');
const { validateTrip, validateCode } = require('../utils/trip-validation');
const Trip = mongoose.model('trips');
const serverError = (res, err) => {
  console.error('Trip operation failed:', err);
  return res.status(500).json({ message: 'Unable to process trip request.' });
};
const invalidCode = (req, res) => !validateCode(req.params.tripCode) && !!res.status(400).json({ message: 'Invalid trip code.' });
const tripsList = async (req, res) => {
  try { return res.status(200).json(await Trip.find({}).exec()); }
  catch (err) { return serverError(res, err); }
};
const tripsFindByCode = async (req, res) => {
  if (invalidCode(req, res)) return;
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
    return trip ? res.status(200).json(trip) : res.status(404).json({ message: 'Trip not found.' });
  } catch (err) { return serverError(res, err); }
};
const tripsAddTrip = async (req, res) => {
  const parsed = validateTrip(req.body);
  if (parsed.error) return res.status(400).json({ message: parsed.error });
  try {
    if (await Trip.findOne({ code: parsed.value.code }).exec()) return res.status(409).json({ message: 'Trip code already exists.' });
    return res.status(201).json(await Trip.create(parsed.value));
  } catch (err) {
    if (err.code === 11000) return res.status(409).json({ message: 'Trip code already exists.' });
    if (err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid trip data.' });
    return serverError(res, err);
  }
};
const tripsUpdateTrip = async (req, res) => {
  if (invalidCode(req, res)) return;
  const parsed = validateTrip(req.body, { partial: true });
  if (parsed.error) return res.status(400).json({ message: parsed.error });
  if (parsed.value.code && parsed.value.code !== req.params.tripCode) return res.status(400).json({ message: 'Trip code cannot be changed.' });
  delete parsed.value.code;
  if (!Object.keys(parsed.value).length) return res.status(400).json({ message: 'No editable fields provided.' });
  try {
    const trip = await Trip.findOneAndUpdate({ code: req.params.tripCode }, { $set: parsed.value }, { new: true, runValidators: true }).exec();
    return trip ? res.status(200).json(trip) : res.status(404).json({ message: 'Trip not found.' });
  } catch (err) {
    if (err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid trip data.' });
    return serverError(res, err);
  }
};
const tripsDeleteTrip = async (req, res) => {
  if (invalidCode(req, res)) return;
  try {
    const trip = await Trip.findOneAndDelete({ code: req.params.tripCode }).exec();
    return trip ? res.status(204).send() : res.status(404).json({ message: 'Trip not found.' });
  } catch (err) { return serverError(res, err); }
};
module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };
