import { Document } from 'mongoose';
import { Schema, Prop, SchemaFactory } from '@nestjs/mongoose';

export type SnippetDocument = Snippet & Document;

export enum SnippetType {
  LINK = 'link',
  NOTE = 'note',
  COMMAND = 'command',
}

@Schema({ versionKey: false, timestamps: true })
export class Snippet {
  @Prop({ required: true })
  title!: string;

  @Prop({ required: true })
  content!: string;

  @Prop({ type: [String] })
  tags!: string[];

  @Prop({ enum: SnippetType, required: true })
  type!: SnippetType;
}

export const SnippetSchema = SchemaFactory.createForClass(Snippet);
