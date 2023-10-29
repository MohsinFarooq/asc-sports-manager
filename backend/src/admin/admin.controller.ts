import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Post,
} from '@nestjs/common';
import { AdminService } from './admin.service';
import { ModeratorDto } from '../dto';

@Controller('admin')
export class AdminController {
  constructor(private service: AdminService) {}

  @Post()
  createModerator(@Body() dto: ModeratorDto) {
    return this.service.createModerator(dto);
  }

  @Get()
  getModerators() {
    return this.service.getModerators();
  }

  @Delete()
  removeModerator(@Body('userName') userName: string) {
    return this.service.removeModerator(userName);
  }

  @HttpCode(HttpStatus.OK)
  @Post('login')
  login(@Body() dto: ModeratorDto) {
    return this.service.login(dto);
  }

  @HttpCode(HttpStatus.OK)
  @Post('authenticated')
  isAuthenticated(
    @Body('adminId') id: string,
    @Headers('authorization') adminToken: string,
  ) {
    return this.service.isAuthenticated(id, adminToken);
  }

  @HttpCode(HttpStatus.OK)
  @Post('is-admin')
  isAdmin(
    @Body('adminId') id: string,
    @Headers('authorization') adminToken: string,
  ) {
    return this.service.isAdmin(id, adminToken);
  }
}
