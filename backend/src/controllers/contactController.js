const Contact = require('../models/Contact');

const createContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const contactMsg = new Contact({
      name,
      email,
      message
    });

    await contactMsg.save();
    res.status(201).json({ message: 'Message sent successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

const getContactMessages = async (req, res) => {
  try {
    const messages = await Contact.find({}).sort({ createdAt: -1 });
    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  createContactMessage,
  getContactMessages
};
