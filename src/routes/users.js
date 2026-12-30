
const express = require('express');

const router = express.Router();

const users = [
  { id: 1, name: 'Bikram', role: 'DevOps Engineer' },
  { id: 2, name: 'Alex', role: 'Developer' },
];

// Get all users
router.get('/', (req, res) => {
  res.json({
    success: true,
    data: users,
  });
});

// Get user by ID
router.get('/:id', (req, res) => {
  const user = users.find((u) => u.id === Number(req.params.id));

  if (!user) {
    return res.status(404).json({
      success: false,
      message: 'User not found',
    });
  }

  res.json({
    success: true,
    data: user,
  });
});

module.exports = router;

