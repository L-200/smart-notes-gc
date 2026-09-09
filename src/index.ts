import express from "express"
import helmet from "helmet"
import getEnv from "./utils/getEnv.js"
import router from "./router/router.js"

const app = express()
const env = getEnv()
const PORT = env.PORT

app.use(helmet())
app.use(router)

app.listen(PORT, () => console.log(`Server running on port ${PORT}`))
