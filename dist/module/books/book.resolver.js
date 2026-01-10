"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookResolver = void 0;
const graphql_1 = require("@nestjs/graphql");
const book_service_1 = require("./book.service");
const book_model_1 = require("./book.model");
const create_book_input_1 = require("./dto/create_book.input");
const updateBook_input_1 = require("./dto/updateBook.input");
const common_1 = require("@nestjs/common");
const auth_gql_auth_guard_1 = require("../auth/auth.gql-auth.guard");
//, RolesGuard
let BookResolver = class BookResolver {
    constructor(bookService) {
        this.bookService = bookService;
    }
    // get all books
    async books(context) {
        const user = context.req.context;
        console.log("User:", user);
        console.log(" User Email:", user?.email);
        console.log(" User ID:", user?.userId);
        return this.bookService.findAll();
    }
    ;
    // Get book by sing book by ID 
    async book(id, context) {
        const user = context.req.user;
        console.log("User requesting book:", user?.userId);
        return this.bookService.findOne(id);
    }
    // Add new book
    async createBook(input, context) {
        const user = context.req.user;
        console.log(`User with the ID: ${user?.userId} has added as book`);
        return this.bookService.create(input);
    }
    // update book
    async updateBook(input, context) {
        const user = context.req.user;
        console.log(`User with the Id: ${user?.userId} has updated the book`);
        return this.bookService.update(input);
    }
    async deleteBook(id, context) {
        const user = context.req.user;
        console.log("User that delete the book", user);
        return this.bookService.delete(id);
    }
};
exports.BookResolver = BookResolver;
__decorate([
    (0, graphql_1.Query)(() => [book_model_1.Book], { name: 'books' }),
    __param(0, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookResolver.prototype, "books", null);
__decorate([
    (0, graphql_1.Query)(() => book_model_1.Book, { name: 'book' }),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.Int })),
    __param(1, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BookResolver.prototype, "book", null);
__decorate([
    (0, graphql_1.Mutation)(() => book_model_1.Book),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_book_input_1.CreateBookInput, Object]),
    __metadata("design:returntype", Promise)
], BookResolver.prototype, "createBook", null);
__decorate([
    (0, graphql_1.Mutation)(() => book_model_1.Book),
    __param(0, (0, graphql_1.Args)('input')),
    __param(1, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [updateBook_input_1.UpdateBookInput, Object]),
    __metadata("design:returntype", Promise)
], BookResolver.prototype, "updateBook", null);
__decorate([
    (0, graphql_1.Mutation)(() => Boolean),
    __param(0, (0, graphql_1.Args)('id', { type: () => graphql_1.Int })),
    __param(1, (0, graphql_1.Context)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BookResolver.prototype, "deleteBook", null);
exports.BookResolver = BookResolver = __decorate([
    (0, common_1.UseGuards)(auth_gql_auth_guard_1.GqlAuthGuard),
    (0, graphql_1.Resolver)(() => book_model_1.Book),
    __metadata("design:paramtypes", [book_service_1.BookService])
], BookResolver);
//# sourceMappingURL=book.resolver.js.map