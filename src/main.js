
const collectAllData = require("./collector");

(async () => {
  try {
    console.log("Starting EnergyGrid telemetry collection...");
    const data = await collectAllData();
    console.log("Finished successfully!");
    console.log("Total devices fetched:", data.length);
  } catch (error) {
    console.error("Error:", error.message);
  }
})();

