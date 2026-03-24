import { Injectable } from '@nestjs/common';
import { CreateSignatureDto } from './dto/create-signature.dto';
import { UpdateSignatureDto } from './dto/update-signature.dto';
import { Signature } from './entities/signature.entity';
import { Repository } from 'typeorm/browser/repository/Repository.js';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class SignaturesService {
  constructor(
    @InjectRepository(Signature)
    private repo: Repository<Signature>,
  ) {}

  create(createSignatureDto: CreateSignatureDto) {
    const signature = this.repo.create(createSignatureDto);
    return this.repo.save(signature);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: number) {
    return this.repo.findOneBy({ id });
  }

  update(id: number, updateSignatureDto: UpdateSignatureDto) {
    const signature = this.repo.create({ ...updateSignatureDto, id });
    return this.repo.save(signature);
  }

  remove(id: number) {
    return this.repo.delete(id);
  }
}
