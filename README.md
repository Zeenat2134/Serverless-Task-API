# Serverless Task Management API

A highly available, autoscaling RESTful API built with Node.js and the Serverless Framework. This project leverages AWS Lambda and API Gateway for serverless compute and routing, utilizing MongoDB as the sole database architecture for robust NoSQL storage. 

## 🚀 Features

* **Serverless Backend:** Engineered using AWS Lambda and HTTP API Gateway to create highly available, autoscaling endpoints.
* **NoSQL Database:** Integrated MongoDB Atlas for robust and scalable data storage.
* **Security First:** Implemented strict IAM roles and least-privilege access control policies across all AWS resources.
* **Automated CI/CD:** fully automated pipeline integrated with GitHub Actions for seamless production deployment on every push to the `main` branch.

## 🛠️ Tech Stack

* **Runtime:** Node.js (v20.x)
* **Framework:** Serverless Framework (v3)
* **Cloud Infrastructure:** AWS (Lambda, API Gateway, CloudWatch, IAM)
* **Database:** MongoDB Atlas (Mongoose ODM)
* **CI/CD:** GitHub Actions

## 📂 Project Structure

\`\`\`text
.
├── .github/workflows/
│   └── deploy.yml      # CI/CD deployment pipeline configuration
├── models/
│   └── Task.js         # Mongoose schema definition
├── db.js               # Cached MongoDB connection logic
├── handler.js          # AWS Lambda endpoint functions
├── serverless.yml      # Infrastructure as Code (IaC) & IAM policies
└── package.json        # Node.js dependencies
\`\`\`

## ⚙️ Environment Variables

To deploy this project, the following secrets must be configured in your GitHub repository (`Settings > Secrets and variables > Actions`):

* \`AWS_ACCESS_KEY_ID\`: Programmatic access key for AWS deployment.
* \`AWS_SECRET_ACCESS_KEY\`: Secret key paired with the Access Key ID.
* \`MONGODB_URI\`: Connection string for your MongoDB Atlas cluster.

## 📡 API Endpoints

Once deployed, the API exposes the following routes via AWS API Gateway:

### 1. Create a Task
* **URL:** \`/tasks\`
* **Method:** \`POST\`
* **Headers:** \`Content-Type: application/json\`
* **Body:**
  \`\`\`json
  {
    "title": "New Task Name",
    "description": "Details about the task",
    "status": "TODO"
  }
  \`\`\`

### 2. Get All Tasks
* **URL:** \`/tasks\`
* **Method:** \`GET\`
* **Response:** Returns an array of all task objects from MongoDB.

## 💻 Local Development

1. **Clone the repository:**
   \`\`\`bash
   git clone https://github.com/Zeenat2134/Serverless-Task-API.git
   cd Serverless-Task-API
   \`\`\`

2. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

3. **Deploy to AWS (Manual via CLI):**
   *Ensure you have the Serverless CLI installed globally (\`npm install -g serverless@3\`) and your AWS credentials configured locally.*
   \`\`\`bash
   serverless deploy --stage dev
   \`\`\`
