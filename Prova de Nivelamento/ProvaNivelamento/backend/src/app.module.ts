import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CursoController } from './curso/curso.controller';
import { CursoService } from './curso/curso.service';
import { DisciplinaController } from './disciplina/disciplina.controller';
import { DisciplinaService } from './disciplina/disciplina.service';

@Module({
  imports: [],
  controllers: [AppController, CursoController, DisciplinaController],
  providers: [AppService, CursoService, DisciplinaService],
})
export class AppModule {}
