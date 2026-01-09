import { Resolver, Query, Mutation, Args, Int } from "@nestjs/graphql";
import { BookService } from "./book.service";
import { Book } from "./book.model";
import { CreateBookInput } from "./dto/create_book.input";
import { UpdateBookInput } from "./dto/updateBook.input";
import { UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "../auth/auth.gql-auth.guard";
import { RolesGuard } from "../auth/roleDecorator/role.guard";
//, RolesGuard
// @UseGuards(GqlAuthGuard)
@Resolver(()=>Book)
export class BookResolver{
constructor(private readonly bookService:BookService){}
// get all books
@Query(()=>[Book], {name:'books'})
 async findAll():Promise<Book[]>{
 return this.bookService.findAll();
 };



// Get book by ID 
  @Query(() => Book, { name: 'book' })
//   @Mutation(()=>Boolean)
  async findOne(@Args('id', { type: () => Int }) id:number): Promise<Book> {
    return this.bookService.findOne(id);
  }

       // Add new book
@UseGuards(GqlAuthGuard)
@Mutation(()=>Book)
async createBook(@Args('input') input:CreateBookInput):Promise<Book>{
 return this.bookService.create(input);
}


// update book
@UseGuards(GqlAuthGuard)
@Mutation(()=>Book)
async updateBook(@Args('input') input:UpdateBookInput):Promise<Book>{
 return this.bookService.update(input);
}

@UseGuards(GqlAuthGuard)            
 @Mutation(()=>Boolean)
async deleteBook(@Args('id', {type:()=>Int}) id:number):Promise<boolean>{
 return this.bookService.delete(id);
}

}