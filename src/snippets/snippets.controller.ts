import {
  Get,
  Delete,
  Post,
  Param,
  Patch,
  Body,
  Query,
} from '@nestjs/common/decorators';
import { Controller } from '@nestjs/common';
import { Snippet } from './schemes/snippets.schema';
import { SnippetsService } from './snippets.service';
import {
  CreateSnippetDto,
  UpdateSnippetDto,
  GetSnippetsQueryDto,
} from './snippet.dto';

@Controller('snippet')
export class SnippetControler {
  constructor(private readonly snippetService: SnippetsService) {}

  @Get()
  getAllSnippets(@Query() query: GetSnippetsQueryDto) {
    return this.snippetService.getAllSnippets(query);
  }

  @Get(':id')
  getById(@Param('id') id: string): Promise<Snippet | null> {
    return this.snippetService.getById(id);
  }

  @Delete(':id')
  deleteSnippet(@Param('id') id: string): Promise<Snippet | null> {
    return this.snippetService.deleteSnippet(id);
  }

  @Patch(':id')
  updateSnippet(@Param('id') id: string, @Body() dto: UpdateSnippetDto) {
    return this.snippetService.updateSnippet(id, dto);
  }

  @Post()
  createSnippet(@Body() dto: CreateSnippetDto) {
    return this.snippetService.createSnippet(dto);
  }
}
