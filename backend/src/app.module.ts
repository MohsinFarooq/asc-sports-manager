/* eslint-disable prettier/prettier */
import { forwardRef,Module } from '@nestjs/common';
import { PrismaService } from './prisma/prisma.service';
import { ParticipantService } from './participant/participant.service';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { AdminModule } from './admin/admin.module';
import { ScheduleModule } from '@nestjs/schedule';
import { StudentModule } from './student/student.module';
import { InventoryModule } from './inventory/inventory.module';
import { ExpenseModule } from './expense/expense.module';
import { EventModule } from './event/event.module';
import { ValidateRequestModule } from './validate-request/validate-request.module';
import { ParticipantController } from './participant/participant.controller';
import{ParticipantModule} from './participant/participant.module'


@Module({
  imports: [
    PrismaModule,
    AuthModule,
    ConfigModule.forRoot({ isGlobal: true }),
    AdminModule,
    ScheduleModule.forRoot(),
    StudentModule,
    InventoryModule,
    ExpenseModule,
    EventModule,
    ValidateRequestModule,
    ParticipantModule
    
  ],
  controllers: [AppController],
  providers: [AppService,],
})
export class AppModule {}
