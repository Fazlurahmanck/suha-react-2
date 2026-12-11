const fs = require("node:fs");
const path = require("node:path");

const blogOutput = path.resolve(__dirname, "../node_modules/.cache/suha-blog");

module.exports = function registerBlogRoutes(app) {
  app.get(/^\/blog(?:\/([a-z0-9-]+))?\/?$/, (req, res) => {
    const slug = req.params[0] || "";
    const file = path.join(blogOutput, "blog", slug, "index.html");
    if (!fs.existsSync(file)) return res.sendStatus(404);
    return res.sendFile(file);
  });

  app.get(/^\/blog-assets\/(site\.css|blog\.css|navigation\.js|filter\.js)$/, (req, res) => {
    res.sendFile(path.join(blogOutput, "blog-assets", req.params[0]));
  });
};
