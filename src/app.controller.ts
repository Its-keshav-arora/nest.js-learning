import { Controller, Get, Param, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';
import { CreateUserDto } from './user-create.dto';

@Controller() // It sets the baseURL for the controllers. 
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get() 
  getNamaste() : string {
    return this.appService.getNamaste();
  }

  @Get("/home") // It is the url above the baseURL to be called.
  getHello(): string {
    return this.appService.getHello();
  }

  @Get("/user") 
  getUser () : string {
    return "I am user Keshav Arora"; // No need to import always, this is not useful but another method to return the response.
  }

  @Post() 
  store(@Body() body : CreateUserDto) { // This is the function Name , can be anything (createUser)
    return body;
  }

  @Get('/checkUser/:userId') 
  getUsers(@Param('userId') userId : string) {
    return `Hello User with user Id : ${userId}`;
  }
}