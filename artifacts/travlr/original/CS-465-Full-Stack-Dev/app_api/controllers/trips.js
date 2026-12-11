const mongoose = require('mongoose');
const Trip = mongoose.model('trips');

const tripsList = async (req, res) => {
  try { return res.status(200).json(await Trip.find({}).exec()); }
  catch (err) { return res.status(500).json({ message: err.message }); }
};

const tripsFindByCode = async (req, res) => {
  try {
    const trip = await Trip.findOne({ code: req.params.tripCode }).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    return res.status(200).json(trip);
  } catch (err) { return res.status(500).json({ message: err.message }); }
};

const tripsAddTrip = async (req, res) => {
  try {
    const existing = await Trip.findOne({ code: req.body.code }).exec();
    if (existing) return res.status(409).json({ message: 'A trip with that code already exists' });
    const trip = await Trip.create(req.body);
    return res.status(201).json(trip);
  } catch (err) { return res.status(400).json({ message: err.message }); }
};

const tripsUpdateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndUpdate(
      { code: req.params.tripCode },
      {
        name: req.body.name,
        length: req.body.length,
        start: req.body.start,
        resort: req.body.resort,
        perPerson: req.body.perPerson,
        image: req.body.image,
        description: req.body.description
      },
      { new: true, runValidators: true }
    ).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    return res.status(200).json(trip);
  } catch (err) { return res.status(400).json({ message: err.message }); }
};

const tripsDeleteTrip = async (req, res) => {
  try {
    const trip = await Trip.findOneAndDelete({ code: req.params.tripCode }).exec();
    if (!trip) return res.status(404).json({ message: 'Trip not found' });
    return res.status(204).send();
  } catch (err) { return res.status(500).json({ message: err.message }); }
};

module.exports = { tripsList, tripsFindByCode, tripsAddTrip, tripsUpdateTrip, tripsDeleteTrip };
