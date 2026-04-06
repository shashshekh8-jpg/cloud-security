export const bucketData = {
  name: "confidential-data",
  files: [
    {
      name: "salaries.csv",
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
      name: "api_keys.txt",
      content: `# PRODUCTION API KEYS - DO NOT DISTRIBUTE
# Last Updated: 2026-04-01

AWS_ACCESS_KEY_ID=AKIA2J4K5L6M7N8O9P0Q
AWS_SECRET_ACCESS_KEY=wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY

STRIPE_LIVE_SECRET_KEY=sk_live_51MzXkL2e3f4g5h6i7j8k9l0m1n2o3p4q
GOOGLE_MAPS_API_KEY=AIzaSyA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P
DB_PROD_PASS=p@ssw0rd_complex_99!`
    }
  ]
};

export const initialLogs = [
  {
    id: 1,
    timestamp: new Date().toLocaleTimeString(),
    level: "INFO",
    message: "System initialized. Bucket created with default PRIVATE access."
  }
];