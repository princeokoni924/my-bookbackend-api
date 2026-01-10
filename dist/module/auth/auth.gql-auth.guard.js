"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GqlAuthGuard = void 0;
const common_1 = require("@nestjs/common");
const passport_1 = require("@nestjs/passport");
const graphql_1 = require("@nestjs/graphql");
let GqlAuthGuard = class GqlAuthGuard extends (0, passport_1.AuthGuard)('jwt') {
    getRequest(context) {
        const ctx = graphql_1.GqlExecutionContext.create(context);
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
    handleRequest(err, user, info) {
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
            throw err || new common_1.UnauthorizedException('Authentication failed');
        }
        return user;
    }
};
exports.GqlAuthGuard = GqlAuthGuard;
exports.GqlAuthGuard = GqlAuthGuard = __decorate([
    (0, common_1.Injectable)()
], GqlAuthGuard);
//# sourceMappingURL=auth.gql-auth.guard.js.map