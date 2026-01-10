import { Resolver, Query, Mutation, Args, Int, Context } from "@nestjs/graphql";
import { BookService } from "./book.service";
import { Book } from "./book.model";
import { CreateBookInput } from "./dto/create_book.input";
import { UpdateBookInput } from "./dto/updateBook.input";
import { UseGuards } from "@nestjs/common";
import { GqlAuthGuard } from "../auth/auth.gql-auth.guard";
import { RolesGuard } from "../auth/roleDecorator/role.guard";
//, RolesGuard
 @UseGuards(GqlAuthGuard)
@Resolver(()=>Book)
export class BookResolver{
constructor(private readonly bookService:BookService){}
// get all books
@Query(()=>[Book], {name:'books'})
 async books(@Context() context):Promise<Book[]>{
  const user = context.req.context
  console.log("User:", user);
  console.log(" User Email:", user?.email); 
  console.log(" User ID:", user?.userId);
 return this.bookService.findAll();
 };



// Get book by sing book by ID 
  @Query(() => Book, { name: 'book' })
 
  async book(@Args('id', { type: () => Int }) id:number,
  @Context() context
  ): Promise<Book> {
     const user = context.req.user;
    console.log("User requesting book:", user?.userId);
    return this.bookService.findOne(id);
  }

       // Add new book
@Mutation(()=>Book)
async createBook(@Args('input')  input:CreateBookInput,
@Context() context
):Promise<Book>{
  const user = context.req.user
 console.log(`User with the ID: ${user?.userId} has added as book`)
 return this.bookService.create(input);
}


// update book

@Mutation(()=>Book)
async  updateBook(@Args('input') input:UpdateBookInput,

@Context() context):Promise<Book>{
  const user = context.req.user;
  console.log(`User with the Id: ${user?.userId} has updated the book`);
 return this.bookService.update(input);
}
           
 @Mutation(()=>Boolean)
async deleteBook(@Args('id', {type:()=>Int}) id:number,
@Context() context
):Promise<boolean>{
  const user = context.req.user;
  console.log("User that delete the book", user);
 return this.bookService.delete(id);
}

}