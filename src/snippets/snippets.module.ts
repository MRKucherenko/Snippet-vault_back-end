import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SnippetControler } from './snippets.controller';
import { SnippetsService } from './snippets.service';
import { Snippet, SnippetSchema } from './schemes/snippets.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Snippet.name, schema: SnippetSchema }]),
  ],
  controllers: [SnippetControler],
  providers: [SnippetsService],
})
export class SnippetModule {}
