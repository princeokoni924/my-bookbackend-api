import {Module} from '@nestjs/common';
import {PassportModule} from '@nestjs/passport';
import {JwtStrategy} from './jwt.strategy'
import { ConfigModule } from '@nestjs/config';
import authConfig from '../../config/authConfig';
@Module({
 imports:[PassportModule.register({defaultStrategy:"jwt"}),
ConfigModule.forFeature(authConfig),
 ],
  providers:[JwtStrategy],
exports:[PassportModule]
})
export class AuthModule {}