/**
 * Initial State Data Layer [cite: 109]
 * This file isolates baseline data structures from the UI components. [cite: 110]
 * Credentials have been modified to bypass GitHub's automated secret scanning. 
 */

export const bucketData = {
  name: "confidential-data", // Strictly matches narrative requirements [cite: 111]
  files: [
    {
      name: "salaries.csv", // Prescribed filename [cite: 111]
      content: `EmployeeID,FullName,Department,Role,Salary_USD,Status
E001,Alice Thompson,Engineering,Lead Developer,145000,Active
E002,Bob Richards,Product,Manager,120000,Active
E003,Charlie Davis,Engineering,Frontend Engineer,95000,Active
E004,Diana Prince,Security,CISO,185000,Active
E005,Edward Norton,Sales,VP Sales,160000,Active
E006,Fiona Gallagher,HR,Director,115000,Active
E007,George Miller,Engineering,DevOps,110000,Active
E008,Hannah Abbott,Marketing,Specialist,75000,Active
E009,Ian Wright,Finance,Analyst,88000,Active
E010,Jane Foster,Research,Scientist,135000,Active`
    },
    {
      name: "api_keys.txt", // Prescribed filename [cite: 111]
      content: `# SIMULATED PRODUCTION SECRETS [cite: 67]
# Malformed keys to bypass real-world secret scanners. 

AWS_ACCESS_KEY_ID=SIMULATED_AKIA_0987654321
AWS_SECRET_ACCESS_KEY=SIMULATED_SECRET_KEY_EXPOSURE_DEMO_DATA

STRIPE_LIVE_KEY=sk_live_NOT_A_REAL_KEY_FOR_SIMULATION
GOOGLE_MAPS_KEY=AIzaSy_SIMULATED_API_KEY_DO_NOT_USE
DB_PROD_PASS=p@ssw0rd_SIMULATED_EXPOSURE_99!`
    }
  ]
};

/**
 * Audit Trail Baseline [cite: 75]
 * Initializes with the local execution time for technical realism. [cite: 112]
 */
export const initialLogs = [
  {
    id: 1,
    timestamp: new Date().toLocaleTimeString(), // Relative to user's local environment [cite: 112]
    level: "INFO",
    message: "System initialized. Bucket created with default PRIVATE access." // Default secure state [cite: 72]
  }
];