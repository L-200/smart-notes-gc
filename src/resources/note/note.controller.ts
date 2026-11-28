import { type Request, type Response } from "express"
import { StatusCodes } from "http-status-codes"
import {
  createNotes,
  deleteNote,
  getNote,
  getNotes,
  updateNote,
} from "./note.service.js"
import type { createNoteDto, updateNoteDto } from "./note.types.js"

const index = async (req: Request, res: Response) => {
  try {
    const notes = await getNotes()
    res.status(200).json(notes)
  } catch (err) {
    console.log(err)
    res.status(500).send(err)
  }
}
const create = async (req: Request, res: Response) => {
  const data = req.body as createNoteDto
  try {
    const note = await createNotes(data)
    res.status(201).json(note)
  } catch (err) {
    console.log(err)
    res.status(500).send(err)
  }
}
const read = async (req: Request, res: Response) => {
  const id = req.params.id as string
  try {
    const note = await getNote(id)
    if (!note) {
      res.status(StatusCodes.NOT_FOUND).json({ message: "Nota não encontrada" })
      return
    }
    res.status(StatusCodes.OK).json(note)
  } catch (err) {
    console.log(err)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(err)
  }
}
const update = async (req: Request, res: Response) => {
  const id = req.params.id as string
  const data = req.body as updateNoteDto
  try {
    const oldNote = await getNote(id)
    if (!oldNote) {
      res
        .status(StatusCodes.NOT_FOUND)
        .json({ message: "Nota não pode ser atualizada porque não existe" })
      return
    }

    const note = await updateNote(id, data)
    res.status(StatusCodes.OK).json(note)
  } catch (error) {
    console.log(error)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(error)
  }
}
const remove = async (req: Request, res: Response) => {
  const id = req.params.id as string
  try {
    const existingNote = await getNote(id)
    if (!existingNote) {
      res.status(StatusCodes.NOT_FOUND).json({ message: "Nota não encontrada" })
      return
    }

    await deleteNote(id)
    res.status(StatusCodes.NO_CONTENT).send()
  } catch (err) {
    console.log(err)
    res.status(StatusCodes.INTERNAL_SERVER_ERROR).send(err)
  }
}

export default { index, create, read, update, remove }
