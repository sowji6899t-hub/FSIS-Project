import User from '../models/User.js';

export const getUsers = async (req, res) => {
  try {
    const role = req.query.role;
    const users = await User.find(role ? { role } : {}).select('-password');
    res.status(200).json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
