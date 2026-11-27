import { Router } from "express"
import v1Router from "./v1Router.js"

const router = Router()

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" })
})

router.use("/v1", v1Router)

export default router
