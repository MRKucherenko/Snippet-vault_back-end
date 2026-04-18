import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Snippet, SnippetDocument } from './schemes/snippets.schema';
import { GetSnippetsQueryDto } from './snippet.dto';

@Injectable()
export class SnippetsService {
  constructor(
    @InjectModel(Snippet.name)
    private snippetModel: Model<SnippetDocument>,
  ) {}
  async getAllSnippets(query: GetSnippetsQueryDto): Promise<{
    data: SnippetDocument[];
    total: number;
    page: number;
    limit: number;
  }> {
    const { q, type, page = 1, limit = 10, tag } = query;

    const filter: Record<string, any> = {};

    if (q) {
      filter.$or = [
        { title: { $regex: q, $options: 'i' } },
        { content: { $regex: q, $options: 'i' } },
      ];
    }

    if (type) filter.type = type;
    if (tag) filter.tags = tag;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.snippetModel.find(filter).skip(skip).limit(limit).exec(),
      this.snippetModel.countDocuments(filter).exec(),
    ]);

    return { data, total, page, limit };
  }

  async getById(id: string): Promise<SnippetDocument | null> {
    return this.snippetModel.findById(id).exec();
  }

  async updateSnippet(
    id: string,
    updateData: Partial<Snippet>,
  ): Promise<SnippetDocument | null> {
    return this.snippetModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
  }

  async deleteSnippet(id: string): Promise<SnippetDocument | null> {
    return this.snippetModel.findByIdAndDelete(id).exec();
  }

  async createSnippet(data: Partial<Snippet>): Promise<SnippetDocument> {
    return this.snippetModel.create(data);
  }
}
