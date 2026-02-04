const fetchBatch = require("./client");
const TimeLimiter = require("./limiter");

const limiter = new TimeLimiter(1000); // 1 request per second

function generateSerialNumbers() {
  return Array.from({ length: 500 }, (_, index) =>
    `SN-${index.toString().padStart(3, "0")}`
  );
}

function createBatches(list, batchSize) {
  const batches = [];
  for (let i = 0; i < list.length; i += batchSize) {
    batches.push(list.slice(i, i + batchSize));
  }
  return batches;
}

async function collectAllData() {
  const serialNumbers = generateSerialNumbers();
  const batches = createBatches(serialNumbers, 10);
  const aggregatedData = [];

  for (const batch of batches) {
    await limiter.wait();
    const data = await fetchBatch(batch);
    aggregatedData.push(...data);
  }

  return aggregatedData;
}

module.exports = collectAllData;

