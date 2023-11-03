import { Module } from '@nestjs/common';
import { ValidateRequestController } from './validate-request.controller';
import { ValidateRequestService } from './validate-request.service';
import {PrismaService} from "../prisma/prisma.service";

@Module({
  controllers: [ValidateRequestController],
  providers: [ValidateRequestService, PrismaService]
})
export class ValidateRequestModule {}
