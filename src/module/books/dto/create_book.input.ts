import { InputType, Field } from "@nestjs/graphql";
import { IsNotEmpty, IsString, Allow } from "class-validator";
@InputType()
export class CreateBookInput {
@Field()
@IsString()
@IsNotEmpty()
@Allow()
name!: string;

@Field()
@IsString()
@IsNotEmpty()
@Allow()
description!: string
}