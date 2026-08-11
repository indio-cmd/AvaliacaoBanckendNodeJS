import express from "express"
import {
    celsiusFahnheit,
    celsiusKelvin,
    celsiusRankine,
    celsiusReaumur,
    fahnheitCelsius,
    kelvinCelsius
} from "../celsius/continhas.js"

const router = express.Router()
router.post("/celsius/fahrenheit", celsiusFahnheit)

router.post("/fahrenheit/celsius", fahnheitCelsius)

router.post("/celsius/kelvin", celsiusKelvin)

router.post("/kelvin/celsius", kelvinCelsius)

router.post("/celsius/reaumur", celsiusReaumur)

router.post("/celsius/rankine", celsiusRankine)
export default router