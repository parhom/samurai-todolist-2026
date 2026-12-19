import { z } from "zod/v4"

export const todolistAttributesSchema = z.object({
  title: z.string(),
  addedAt: z.string(),
  order: z.number(),
})

export type TodolistAttributes = z.infer<typeof todolistAttributesSchema>

export const todolistSchema = todolistAttributesSchema.extend({
  id: z.string(),
})

export type Todolist = z.infer<typeof todolistSchema>
