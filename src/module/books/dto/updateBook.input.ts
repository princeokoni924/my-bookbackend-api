import { InputType, Int, Field, PartialType } from "@nestjs/graphql";
import { CreateBookInput } from "./create_book.input";
@InputType()
export class UpdateBookInput extends PartialType(CreateBookInput) {
                @Field(() => Int)
                id?: number;
}