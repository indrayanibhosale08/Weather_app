const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth'); // Import the auth middleware
const User = require('../model/User');

//================================================================
// @route   POST /api/locations
// @desc    Add a new location to a user's saved list
// @access  Private
//================================================================
router.post('/', auth, async (req, res) => {
  const { locationName } = req.body;

  if (!locationName) {
    return res.status(400).json({ message: 'Location name is required' });
  }

  try {
    // The user's ID is available in req.user.id from the auth middleware
    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if the location is already saved (case-insensitive)
    if (user.savedLocation.some(loc => loc.toLowerCase() === locationName.toLowerCase())) {
      return res.status(400).json({ message: `${locationName} is already in your saved list.` });
    }

    // Add the new location and save the user document
    user.savedLocation.push(locationName);
    await user.save();

    res.status(201).json({
      message: `${locationName} saved successfully!`,
      savedLocation: user.savedLocation,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


//================================================================
// @route   GET /api/locations
// @desc    Get all saved locations for the logged-in user
// @access  Private
//================================================================
router.get('/', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('savedLocation');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.json(user.savedLocation);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

//================================================================
// @route   DELETE /api/locations/:locationName
// @desc    Remove a location from the user's saved list
// @access  Private
//================================================================
router.delete('/:locationName', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    const locationToRemove = decodeURIComponent(req.params.locationName);

    // Find the index of the location to remove
    const removeIndex = user.savedLocation.findIndex(
      loc => loc.toLowerCase() === locationToRemove.toLowerCase()
    );

    if (removeIndex === -1) {
      return res.status(404).json({ message: 'Location not found in your saved list' });
    }

    // Remove the location from the array
    user.savedLocation.splice(removeIndex, 1);
    await user.save();

    res.json({
      message: `${locationToRemove} was removed successfully.`,
      savedLocation: user.savedLocation,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});


module.exports = router;