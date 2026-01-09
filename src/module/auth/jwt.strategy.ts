import { Injectable } from "@nestjs/common";
import { PassportStrategy } from "@nestjs/passport";
import { ExtractJwt, Strategy } from "passport-jwt";
import * as jwksRsa from "jwks-rsa";


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
constructor(){
super({            
secretOrKeyProvider:jwksRsa.passportJwtSecret({
cache:true,
 rateLimit:true,
jwksRequestsPerMinute:5,
jwksUri:`${process.env.ISSUER_BASE_URL_DOMAIN}/.well-known/jwks.json`,
}),
jwtFromRequest:ExtractJwt.fromAuthHeaderAsBearerToken(),
issuer: `${process.env.ISSUER_BASE_URL_DOMAIN}/`,
audience: process.env.AUTH0_AUDIENCE,
algorithms:['RS256'],
});
}
 async validate(payload:any) {
return {
userId: payload.sub,
email: payload.email,
 permissions: payload.permissions|| [],
}
}
}