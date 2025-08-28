# Install express
npm i express

# Install nodemon globally
npm install -g nodemon

# Backtick
OPTION + } = `

# Install dotenv 
npm i dotenv

create configuration folder

route folder




task-manager-backend/
├─ src/
│  ├─ api/
│  │  ├─ routes/
│  │  └─ controllers/
│  ├─ services/
│  ├─ repositories/
│  ├─ models/           # prisma schema + generated types
│  ├─ jobs/             # BullMQ processors
│  ├─ workers/          # worker bootstrap
│  ├─ libs/
│  │  ├─ logger/
│  │  ├─ cache/
│  │  └─ metrics/
│  ├─ middlewares/
│  ├─ utils/
│  ├─ socket/
│  ├─ config/
│  └─ app.ts
├─ prisma/
│  └─ schema.prisma
├─ docker/
│  └─ Dockerfile
├─ k8s/
│  ├─ deployment.yaml
│  └─ hpa.yaml
├─ package.json
├─ tsconfig.json
└─ README.md






// practice memory
const express = require('express')

const app = express()

app.use(express.json())

const port = "3000"
app.get("", (req,res)=>{
    res.json({
        message:"hi"
    })
})
app.listen(3000, () => {
    console.log(`listen on port ${port}`)
})