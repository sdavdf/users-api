import { Injectable } from '@nestjs/common';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { Document } from './entities/document.entity';

@Injectable()
export class DocumentsService {
  constructor(
    @InjectRepository(Document)
    private repo: Repository<Document>,
  ) {}

  create(createDocumentDto: CreateDocumentDto) {
    const document = this.repo.create(createDocumentDto);
    return this.repo.save(document);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  update(id: number, updateDocumentDto: UpdateDocumentDto) {
    const document = this.repo.create({ ...updateDocumentDto, id });
    return this.repo.save(document);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
