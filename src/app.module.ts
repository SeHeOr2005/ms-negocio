import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BusModule } from './bus/bus.module';
import { RutaModule } from './ruta/ruta.module';
import { ProgramacionModule } from './programacion/programacion.module';
import { BoletoModule } from './boleto/boleto.module';
import { IncidenteModule } from './incidente/incidente.module';
import { MensajeModule } from './mensaje/mensaje.module';

@Module({
  imports: [BusModule, RutaModule, ProgramacionModule, BoletoModule, IncidenteModule, MensajeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
