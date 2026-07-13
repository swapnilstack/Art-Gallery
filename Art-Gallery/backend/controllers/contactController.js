const Contact = require("../models/Contact");

exports.createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const newMsg = await Contact.create({ name, email, message });

    res.status(201).json({
      success: true,
      message: "Message received successfully!",
      data: newMsg
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};
