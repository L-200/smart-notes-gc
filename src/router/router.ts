import { Router } from "express"

const router = Router()

router.get("/", (req, res) => {
  res.send("Hello world 67!")
})

router.get("/about", (req, res) => {
  res.send("Página about 2")
})

export default router
