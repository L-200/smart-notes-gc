import "dotenv/config"
import { cleanEnv, port, str } from "envalid"

export default function getEnv() {
  return cleanEnv(process.env, {
    PORT: port({ default: 3333 }),
    CLAUDE_API: str({ default: "" }),
  })
}
