import { Controller, Get, Param } from '@nestjs/common';
import { ValidateRequestService } from './validate-request.service';

@Controller('validate-request')
export class ValidateRequestController {
  constructor(private profileService: ValidateRequestService) {}

  @Get('request/:cus_reg')
  async validateProfile(@Param('cus_reg') cus_reg: string) {
    const cusRegExists = await this.profileService.ifCusRegExists(cus_reg);
    if (cusRegExists) {
      return { message: 'You are registered successfully' };
    } else {
      return { message: 'You are not a registered student.' };
    }
  }
}
