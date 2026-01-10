import { ApolloDriver, ApolloDriverConfig } from "@nestjs/apollo";
import { GraphQLModule } from "@nestjs/graphql";
import { join } from "path";
import { Module } from "@nestjs/common";
import { BookModule } from "./books/book.module"
import { TypeOrmModule } from "@nestjs/typeorm";
import { AuthModule } from "./auth/auth.module";
import { ConfigModule, ConfigService } from '@nestjs/config';
import authConfig from "../config/authConfig";
import appConfig from "../config/appConfig";
import {validationSchema} from '../config/validation'

@Module({
imports: [
// congfig
ConfigModule.forRoot({
isGlobal:true,
load:[authConfig, appConfig],
envFilePath:'.development.env', // read file from enviroment variable
validationSchema,
}),


// Graphql
GraphQLModule.forRootAsync<ApolloDriverConfig>({
driver: ApolloDriver,
inject:[ConfigService],
useFactory:(config:ConfigService)=>({
autoSchemaFile: join(process.cwd(), 'schema.gql'),
context: ({ req,res }) => ({ req, res }),
 playground:config.get('app.env') !=="production",
sortSchema: true
}),
}),
                
 // Database
TypeOrmModule.forRootAsync({
inject:[ConfigService],
useFactory:(config: ConfigService)=>({
type:'sqlite',
database:'bookdb.sqlite',
entities:[__dirname + '/**/*.model{.ts,.js}'],
synchronize:true,
}),
}),

// Feature Modules
AuthModule,
BookModule
],
})
export class AppModule { }