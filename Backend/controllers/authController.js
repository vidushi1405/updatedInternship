// const User = require('../models/User');
// const bcrypt = require('bcryptjs');
// const jwt = require('jsonwebtoken');

// // REASON: Logic for registering a new user.
// exports.register = async (req, res) => {
//     const { name, email, password } = req.body;
//     try {
//         let user = await User.findOne({ email });
//         if (user) {
//             return res.status(400).json({ msg: 'User already exists!' });
//         }
//         user = new User({ name, email, password });
//         await user.save();
//         const payload = { user: { id: user.id, role: user.role } };
//         const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5d' });
//         res.status(201).json({ token });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

// // REASON: Logic for logging in a user, using your secure password check.
// exports.login = async (req, res) => {
//     const { email, password } = req.body;
//     try {
//         const user = await User.findOne({ email });
//         if (!user || !(await bcrypt.compare(password, user.password))) {
//             return res.status(400).json({ msg: "Invalid credentials" });
//         }
//         const payload = { user: { id: user.id, role: user.role } };
//         const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5d' });
//         res.status(200).json({ token });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

// // REASON: Logic for the feature that checks if a user's email exists.
// exports.checkUser = async (req, res) => {
//     try {
//         const user = await User.findOne({ email: req.params.email });
//         res.json({ exists: !!user });
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server error');
//     }
// };

// // REASON: Logic for getting the current user's profile details.
// exports.getUserProfile = async (req, res) => {
//     try {
//         const user = await User.findById(req.user.id).select('-password');
//         if (!user) {
//             return res.status(404).json({ msg: 'User not found' });
//         }
//         res.json(user);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };

// // REASON: Logic for updating the current user's profile.
// exports.updateUserProfile = async (req, res) => {
//     const { name, email } = req.body;
//     try {
//         const user = await User.findById(req.user.id);
//         if (!user) {
//             return res.status(404).json({ msg: 'User not found' });
//         }
//         user.name = name || user.name;
//         user.email = email || user.email;
//         const updatedUser = await user.save();
//         res.json(updatedUser);
//     } catch (err) {
//         console.error(err.message);
//         res.status(500).send('Server Error');
//     }
// };
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// REASON: Logic for registering a new user.
exports.register = async (req, res) => {
    const { name, email, password,adminCode } = req.body;
    try {
        let user = await User.findOne({ email });
        if (user) {
            return res.status(400).json({ msg: 'User already exists!' });
        }
        user = new User({ name, email, password });
        await user.save();
        const payload = { user: { id: user.id, role: user.role } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5d' });
        res.status(201).json({ token });
    // Determine the role
       
     } catch (err) {
        console.error("--- 🚨 REGISTER ERROR 🚨 ---", err);
        res.status(500).send('Server Error');
    }
};

// ✅ REASON: MODIFIED to add console.log checkpoints for debugging the server error.
exports.login = async (req, res) => {
    // We added console.log() checkpoints to trace the code
    console.log("--- 1. Login request received. ---"); 
    const { email, password } = req.body;
    console.log(`--- 2. Attempting to log in with email: ${email} ---`);

    try {
        console.log("--- 3. Searching for user in database... ---");
        const user = await User.findOne({ email });
        
        if (!user) {
            console.log("--- ❌ FAILURE: User not found in database. ---");
            return res.status(400).json({ msg: "Invalid credentials" });
        }
        console.log(`--- 4. User found: ${user.name}. Comparing passwords... ---`);

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            console.log("--- ❌ FAILURE: Passwords do not match. ---");
            return res.status(400).json({ msg: "Invalid credentials" });
        }
        console.log("--- 5. Passwords match. Creating JWT... ---");

        const payload = { user: { id: user.id, role: user.role } };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5d' });
        
        console.log("--- ✅ 6. SUCCESS: JWT created. Sending response. ---");

        // This sends the user object back, which is needed for role-based redirection
        res.status(200).json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role
            }
        });

    } catch (err) {
        // This will now print the full error object to the console
        console.error("--- 🚨 CRITICAL ERROR IN LOGIN CATCH BLOCK 🚨 ---", err);
        res.status(500).send('Server Error');
    }
};

// REASON: Logic for the feature that checks if a user's email exists.
exports.checkUser = async (req, res) => {
    try {
        const user = await User.findOne({ email: req.params.email });
        res.json({ exists: !!user });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server error');
    }
};

// REASON: Logic for getting the current user's profile details.
exports.getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        res.json(user);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// REASON: Logic for updating the current user's profile.
exports.updateUserProfile = async (req, res) => {
    const { name, email } = req.body;
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ msg: 'User not found' });
        }
        user.name = name || user.name;
                user.email = email || user.email;
                const updatedUser = await user.save();
                res.json(updatedUser);
            } catch (err) {
                console.error(err.message);
                res.status(500).send('Server Error');
            }
        };