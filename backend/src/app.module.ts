import { Module } from '@nestjs/common';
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
import { ParticipantModule } from './participant/participant.module';
import { SubmitParticipantModule } from './submit-participant/submit-participant.module';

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
    ParticipantModule,
    SubmitParticipantModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
