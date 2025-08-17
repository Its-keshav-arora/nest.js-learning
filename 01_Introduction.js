// To Install nest.js CLI : npm i -g @nestjs/cli
// To create a new project : nest new project-name

// There are 3 main components in of NestJs
// 1. Controllers    2. Providers  3. Modules

// npm run start:dev =>  just like nodemon, you don't have to restart server to get the updated changes.
// nest.js uses express as the default HTTP server. It's built over Express.js
// tsconfig.json : It's the typescript configuration file

// main.ts : The job of main.ts file is to load appModule and start the server.
// app.module.ts : There are classes exported that we use in the main.ts to load.
//                 Each module contains controllers & providers 
// app.controller.ts : Controllers handles incoming HTTP requests and return responses.
//                   : @Controller("")
// app.service.ts : Decorator @Injectable makes it provider. It has the function 
//                  that we call via controllers.

// If I add @Controller : The class becomes controller.
// If I add @Module : The class becomes Module.
// If I add @Injectable : The class becomes service.

// @Controller("/home") : defines the baseURL for all the request under this controller
// now every function under this controller will be prefixed by "/home/"
// @Get("hello") : Defines that function will be called on "/home/hello"

// Modules in nest.js
// A module is a class annonated with a @Module() docorator.
// Each application has a root module, which Nest uses as a starting point to resolve
// the application's structure and relationships.
// It's highly recommended to use multiple modules to organize your application components.
// The @Module() decorator provides metadata that Nest makes use of to organize 
// the application structure.

// The appModules is the root modules of the nest application and all other modules
// connects to appModules to get loaded. 

// How to connect multiple modules ?

// src/
//  ├── app.module.ts
//  ├── users/
//  │    ├── users.module.ts
//  │    ├── users.controller.ts
//  │    └── users.service.ts
//  ├── auth/
//  │    ├── auth.module.ts
//  │    ├── auth.controller.ts
//  │    └── auth.service.ts
//  └── orders/
//       ├── orders.module.ts
//       ├── orders.controller.ts
//       └── orders.service.ts

// Let say this is our strucutre : 

// users.module.ts 
import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  providers: [UsersService],
  controllers: [UsersController],
  exports: [UsersService],   // 👈 export so other modules can use it
})
export class UsersModule {}

// auth.modules.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module'; // 👈 import UsersModule

@Module({
  imports: [UsersModule],  // 👈 now AuthModule can use UsersService
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}

// orders.module.ts 
import { Module } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { OrdersController } from './orders.controller';
import { UsersModule } from '../users/users.module';

@Module({
  imports: [UsersModule],  // 👈 can also reuse UsersService here
  providers: [OrdersService],
  controllers: [OrdersController],
})
export class OrdersModule {}


// Root : app.module.ts 
import { Module } from '@nestjs/common';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { OrdersModule } from './orders/orders.module';

@Module({
  imports: [UsersModule, AuthModule, OrdersModule], // 👈 connect everything here
})
export class AppModule {}


// This is how, we do connect all our modules to the appModule for the use.

// What are Controllers in Nest.js ?
// A Controller's purpose is to receive specific requests for the application.
// A Controller then handles the request and returns the appropriate response.

// This is how we can send a post request to the server.
//   @Post() 
//   store() { // Store is just the function name, can be anything.
//     return "I am creating a new document"
//   }

// Here is the boilerplate code for the CRUD operations
import { Controller, Get, Post, Put, Patch, Delete, Param, Body } from '@nestjs/common';

// @Controller('users')  // base URL = /users
// export class UsersController {
  
//   // GET /users
//   @Get()
//   findAll() {
//     return "This will return all users";
//   }

//   // GET /users/:id
//   @Get(':id')
//   findOne(@Param('id') id: string) {   // Param gets you the ID from the URL.
//     return `This will return user with id: ${id}`;
//   }

//   // POST /users
//   @Post()
//   store(@Body() body: any) { // Body gets you the payload Body the user has given.
//     return {
//       message: "A new user will be created",
//       data: body,
//     };
//   }

//   // PUT /users/:id (replace entire record)
//   @Put(':id')
//   replace(@Param('id') id: string, @Body() body: any) {
//     return {
//       message: `This will replace user with id: ${id}`,
//       data: body,
//     };
//   }

//   // PATCH /users/:id (update part of record)
//   @Patch(':id')
//   update(@Param('id') id: string, @Body() body: any) {
//     return {
//       message: `This will update user with id: ${id}`,
//       changes: body,
//     };
//   }

//   // DELETE /users/:id
//   @Delete(':id')
//   remove(@Param('id') id: string) {
//     return {
//       message: `This will delete user with id: ${id}`,
//     };
//   }
// }


// The best thing Now we are going to discuss is Nest Cli
// We can craete controllers and modules directly using the CLI. 
// It automatically updates the imported things in AppModules and handle all the imports byDefault.
// enter : "nest" in the cmd to get all the details
// Create module directly using : "nest g mo module_name"
// Create Controller directly using : "nest g co user". Wow !! It's so useful !!

// What Controller does is : Just handles the incoming HTTP request and sends the
// response back to the client.
// It acts like the entry point of your API.
// It defines route ("/users" "/auth/login")
// It usually doesn't contain the business logic -- Instaed , It calls a service (where logic lives)

// It's not meaningful to write the whole logic in a controller (will make the code messy)
// So controllers calls the service to execute the required logic.

// What are Service Providers in Nest.js ?
// A provider in a NestJS is marked with @Injectable(). Providers are the re-usable
// pieces of logic that can be shared across controllers, other services or modules.

// What are providers ?
// Not All Providers are services but all Services are providers.
// A Provider in Nest.js is anything that can be injected into another class through
// Dependency Injection. Providers are plain JS that are declared as providers
// in a module.

// What is Dependency Injection ?
// when a class A uses some functionality of class B, then It is said class A has
// dependency of class B.
// To use class B we need to create it's object first
// const b = new B()
// But what If B also depends on class C, then we need another object and so on.
// So, transferring the task of creating the object to someone else and directly 
// using the dependency is called dependency Injection.

// Let's talk about Requets Payload
// We cannot do it like : Body as any , right ?
// we have to define the proper schema for each request we are getting
// here comes the main picture of DTO (Data Transfer Object)
// DTO : It's an object that defines how data will be sent or received in my application.
//       It often combines with validation to reject the bad input.

// one way we can do is : 
// @Post() 
//   store(@Body() body : {name: string, email : string}) { // This is the function Name , can be anything (createUser)
//     return body;
//   }

// but we have to do this in 2 files simultaneously, that is controller.ts and service.ts
// and It's again reduntant and that we don't want to do. So we will create a different
// class named .dto.ts to enter the validation and types of the incoming request validations.

// create that .dto.ts file in the module folder as well
// let say user is our module. create /dto folder in it.
// craete user-create.dto.ts and declare classes there.