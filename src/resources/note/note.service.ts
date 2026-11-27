import { PrismaClient } from "../../generated/prisma/client.js"
import { PrismaMariaDb } from "@prisma/adapter-mariadb"

import getEnv from "../../utils/getEnv.js"
import type { createNoteDto, updateNoteDto } from "./note.types.js"

const env = getEnv()
const adapter = new PrismaMariaDb(env.DATABASE_URL)
const prisma = new PrismaClient({ adapter })

export const getNotes = async () => {
  return prisma.note.findMany()
}

export const createNotes = (data: createNoteDto) => {
  return prisma.note.create({ data })
}

export const getNote = async (id: string) => {
  return prisma.note.findUnique({ where: { id } })
}

export const updateNote = async (id: string, data: updateNoteDto) => {
  return prisma.note.update({ where: { id }, data })
}

export const deleteNote = async (id: string) => {
  return prisma.note.delete({ where: { id } })
}
