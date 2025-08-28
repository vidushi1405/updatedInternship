// const User = require('../models/User');
// // REASON: This function fetches all users from the database.
// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select('-password');
//     res.json(users);
//   } catch (err) {
//     res.status(500).send('Server Error');
//   }
// };

// // REASON: This function handles deleting a user by their ID.
// const deleteUser = async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id);
//     if (!user) {
//       return res.status(404).json({ msg: 'User not found' });
//     }
//     await user.deleteOne();
//     res.json({ msg: 'User removed successfully' });
//   } catch (err) {
//     res.status(500).send('Server Error');
//   }
// };

// // REASON: This function handles updating a user's role.
// const updateUserRole = async (req, res) => {
//     const { role } = req.body;
//     try {
//         const user = await User.findById(req.params.id);
//         if (!user) {
//             return res.status(404).json({ msg: 'User not found' });
//         }
//         user.role = role;
//         await user.save();
//         res.json({ msg: 'User role updated successfully' });
//     } catch (err) {
//         res.status(500).send('Server Error');
//     }
// };

// // ✅ FIXED: All functions are exported together in a single object.
// // This is a clear and reliable way to handle exports and will fix the 'undefined' error.
// module.exports = {
//     getAllUsers,
//     deleteUser,
//     updateUserRole
// };
// controllers/superadmincontroller.js
// const User = require('../models/User');

// const getAllUsers = async (req, res) => {
//   try {
//     const users = await User.find().select('-password');
//     res.json(users);
//   } catch (err) {
//     res.status(500).send('Server Error');
//   }
// };

// const updateUserRole = async (req, res) => {
//     const { role } = req.body;
//     try {
//         const user = await User.findById(req.params.id);
//         if (!user) {
//             return res.status(404).json({ msg: 'User not found' });
//         }
//         user.role = role;
//         await user.save();
//         res.json({ msg: 'User role updated successfully' });
//     } catch (err) {
//         res.status(500).send('Server Error');
//     }
// };

// module.exports = {
//     getAllUsers,
//     updateUserRole
// };

const updateUserRole = (req, res) => {
    res.send('Update User Role controller is working!');
};

module.exports = {
    updateUserRole
};