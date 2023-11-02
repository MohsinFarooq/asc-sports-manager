import { Module } from '@nestjs/common';
import { ValidateRequestController } from './validate-request.controller';
import { ValidateRequestService } from './validate-request.service';

@Module({
  controllers: [ValidateRequestController],
  providers: [ValidateRequestService]
})
export class ValidateRequestModule {}
