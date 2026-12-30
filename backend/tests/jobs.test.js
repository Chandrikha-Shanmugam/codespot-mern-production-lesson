const fs = require("fs/promises");
const os = require("os");
const path = require("path");
const productAdded = require("../src/jobs/productAdded");

test("the job writes the message to the outbox", async () => {
  const file = path.join(os.tmpdir(), `outbox-${process.pid}.log`);

  await productAdded({ data: { productId: "1", name: "Mic" } }, file);

  expect(await fs.readFile(file, "utf8")).toContain("New product: Mic (1)");
  await fs.rm(file);
});
