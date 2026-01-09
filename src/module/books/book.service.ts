import { Injectable,NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Book } from "./book.model";
import { CreateBookInput } from "./dto/create_book.input";
import { UpdateBookInput } from "./dto/updateBook.input";



@Injectable()
export class BookService {
constructor(
 @InjectRepository(Book)
private readonly bookRepository: Repository<Book>,
) { }

// get all books
async findAll(): Promise<Book[]> {
 return this.bookRepository.find();
}

 // Get book by ID
  async findOne(id: number): Promise<Book> {
    const book = await this.bookRepository.findOneBy({ id });
    if (!book) {
      throw new NotFoundException(`Book with ID ${id} not found`);
    }
    return book;
  }


// add book
async create(input: CreateBookInput): Promise<Book> {
const book = this.bookRepository.create(input);
return this.bookRepository.save(book);
}


// update book
async update(input: UpdateBookInput): Promise<Book> {
 const book = await this.bookRepository.findOneBy({ id: input.id });
 if (!book) {
 throw new NotFoundException('Book not found');
 }
Object.assign(book, input);
return this.bookRepository.save(book);
}

// delete book
async delete(id: number): Promise<boolean> {
 const book = await this.bookRepository.findOneBy({ id });

   if (!book) {
throw new NotFoundException('Book not found');
 }
 await this.bookRepository.remove(book);
return true;
}
}