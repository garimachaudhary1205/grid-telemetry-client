const axios = require("axios");
const crypto = require("crypto");

const API_URL = "http://localhost:3000/device/real/query";
const TOKEN = "interview_token_123";

function generateSignature(path, timestamp) {
  return crypto
    .createHash("md5")
    .update(path + TOKEN + timestamp)
    .digest("hex");
}

async function fetchBatch(serialNumbers, retries = 2) {
  const timestamp = Date.now().toString();
  const signature = generateSignature("/device/real/query", timestamp);
try {
    const response = await axios.post(
      API_URL,
      { sn_list: serialNumbers },
      {
        headers: {
          timestamp,
          signature
        }
      }
    );
    return response.data.data;
  } catch (error) {
    if (retries > 0 && error.response?.status === 429) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      return fetchBatch(serialNumbers, retries - 1);
    }
    throw error;
  }
}

module.exports = fetchBatch;
