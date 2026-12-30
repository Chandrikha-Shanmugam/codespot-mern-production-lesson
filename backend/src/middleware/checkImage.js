const fs = require("fs");

// the first bytes of each format we accept
const isImage = (b) =>
  (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) ||          // JPG
  b.toString("hex", 0, 8) === "89504e470d0a1a0a" ||             // PNG
  (b.toString("ascii", 0, 4) === "RIFF" &&
    b.toString("ascii", 8, 12) === "WEBP");                     // WEBP

const checkImage = (req, res, next) => {
  if (!req.file) return next();

  const bytes = Buffer.alloc(12);
  const handle = fs.openSync(req.file.path, "r");
  fs.readSync(handle, bytes, 0, 12, 0);
  fs.closeSync(handle);

  if (isImage(bytes)) return next();

  fs.unlinkSync(req.file.path);
  res.status(400).json({ message: "The file is not a real image" });
};

module.exports = checkImage;
