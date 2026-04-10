
import { Controller, Get } from '@nestjs/common';

@Controller('cursos')
export class CursosController {
  @Get()
  findAll(): string {
    return 'Essa ação devolve todos os cursos';
  }
}
