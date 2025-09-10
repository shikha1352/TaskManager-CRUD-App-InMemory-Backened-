function validateTask(req, res, next) {
  const { title, description, status } = req.body;

  if (!title || !description) {
    return res.status(400).json({ message: "Title and description are required" });
  }

  if (status && !['To Do', 'In Progress', 'Completed'].includes(status)) {
    return res.status(400).json({ message: "Invalid status" });
  }

  next();
}

module.exports = { validateTask };
