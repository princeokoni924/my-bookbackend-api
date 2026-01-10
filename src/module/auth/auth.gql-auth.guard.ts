import { ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { GqlExecutionContext } from '@nestjs/graphql';

@Injectable()
export class GqlAuthGuard extends AuthGuard('jwt') {
     getRequest(context: ExecutionContext) {
          const ctx = GqlExecutionContext.create(context);
          const request = ctx.getContext().req;
          const authHeader = request.headers?.authorization;
          console.log(' Authorization Header:', authHeader ? 'Present' : 'Missing');
          //return ctx.getContext().req;
          if (authHeader) {
               const tokenPreview = authHeader.substring(0, 20) + '...';
               console.log('Token preview:', tokenPreview);
          }
          return request;
     }
    
    handleRequest(err: any, user: any, info: any) {
    console.log(' Guard handleRequest called');
    console.log(' Error:', err);
    console.log(' User:', user);
    console.log('Info:', info);

    if (err) {
      console.error(' Full error object:', err);
    }
    
    if (info) {
      console.error(' Full info object:', info);
    }
    
    if (err || !user) {
      throw err || new UnauthorizedException('Authentication failed');
    }
    return user;
  }
     
}