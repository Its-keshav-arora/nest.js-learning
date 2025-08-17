import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [], // Instaed of importing all the controllers to the controllers section
               // You should create separate module for each set of controllers and 
               // Then you should import the module here.
  controllers: [AppController], // Register Array of controllers here to add all of them.
  providers: [AppService],
})
export class AppModule {}
