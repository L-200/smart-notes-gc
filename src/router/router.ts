import { Router } from "express"
import noteRouter from "../resources/note/note.router.js"

const router = Router()

router.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" })
})

router.use("/notes", noteRouter)
router.use("/v1/notes", noteRouter)

export default router
