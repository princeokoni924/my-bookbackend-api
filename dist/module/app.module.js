"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const apollo_1 = require("@nestjs/apollo");
const graphql_1 = require("@nestjs/graphql");
const path_1 = require("path");
const common_1 = require("@nestjs/common");
const book_module_1 = require("./books/book.module");
const typeorm_1 = require("@nestjs/typeorm");
const auth_module_1 = require("./auth/auth.module");
const config_1 = require("@nestjs/config");
const authConfig_1 = __importDefault(require("../config/authConfig"));
const appConfig_1 = __importDefault(require("../config/appConfig"));
const validation_1 = require("../config/validation");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            // congfig
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [authConfig_1.default, appConfig_1.default],
                envFilePath: '.development.env', // read file from enviroment variable
                validationSchema: // read file from enviroment variable
                validation_1.validationSchema,
            }),
            // Graphql
            graphql_1.GraphQLModule.forRootAsync({
                driver: apollo_1.ApolloDriver,
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    autoSchemaFile: (0, path_1.join)(process.cwd(), 'schema.gql'),
                    context: ({ req, res }) => ({ req, res }),
                    playground: config.get('app.env') !== "production",
                    sortSchema: true
                }),
            }),
            // Database
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (config) => ({
                    type: 'sqlite',
                    database: 'bookdb.sqlite',
                    entities: [__dirname + '/**/*.model{.ts,.js}'],
                    synchronize: true,
                }),
            }),
            // Feature Modules
            auth_module_1.AuthModule,
            book_module_1.BookModule
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map