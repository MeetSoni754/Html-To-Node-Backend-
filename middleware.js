function verify(req, res, next) {
  const movie = req.body;

  const fields = [
    typeof movie.ID === "number",
    typeof movie.Name === "string",
    typeof movie.Rating === "number",
    typeof movie.Description === "string",
    typeof movie.Genre === "string",
    Array.isArray(movie.Cast)
  ];

  const result = fields.every((item) => item);

  if (!result) {
    return res.status(400).json({
      message: "bad request. some data is incorrect."
    });
  }

  next();
}

module.exports = verify;