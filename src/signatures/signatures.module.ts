import { Module } from '@nestjs/common';
import { SignaturesService } from './signatures.service';
import { SignaturesController } from './signatures.controller';
import { UsersModule } from 'src/users/users.module';
import { DocumentsModule } from 'src/documents/documents.module';
import { Signature } from './entities/signature.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [
    UsersModule,
    DocumentsModule,
    TypeOrmModule.forFeature([Signature]),
  ],
  controllers: [SignaturesController],
  providers: [SignaturesService],
})
export class SignaturesModule {}
