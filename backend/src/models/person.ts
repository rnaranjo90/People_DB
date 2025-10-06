// src/models/person.ts
import { Schema, model, InferSchemaType } from 'mongoose';

const PersonSchema = new Schema({
  firstName: { type: String, required: true, trim: true },
  lastName: { type: String, trim: true },
  email: { type: String, trim: true },
  phone: { type: String, trim: true },
  address: { type: String, trim: true },
  birthDate: { type: Date }
}, { timestamps: true });

export const Person = model('Person', PersonSchema);
export type PersonDoc = ReturnType<typeof Person['hydrate']>;