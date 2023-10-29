import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  Headers,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto, SignupDto } from '../dto';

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
