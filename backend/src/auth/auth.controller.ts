/* eslint-disable prettier/prettier */
import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Headers,
  UseGuards,
  Req,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, SignupDto } from '../dto';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private service: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post()
  login(@Body() dto: LoginDto) {
    return this.service.login(dto);
  }

  @Post('signup')
  signup(@Body() dto: SignupDto) {
    return this.service.signup(dto);
  }
  @Post('logout')
  async logOut(@Req() req) {
    console.log(req.user);
    
    };
  

  @HttpCode(HttpStatus.OK)
  @Post('check-email')
  checkUniqueEmail(@Body('email') email: string) {
    return this.service.checkUniqueEmail(email);
  }

  @HttpCode(HttpStatus.OK)
  @Post('authenticated')
  isAuthenticated(
    @Body('id') id: string,
    @Headers('authorization') accessToken: string,
  ) {
    return this.service.isAuthenticated(id, accessToken);
  }
}
