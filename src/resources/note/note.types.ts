import { type Note } from "../../generated/prisma/client.js"

export type createNoteDto = Pick<Note, "title" | "content">
