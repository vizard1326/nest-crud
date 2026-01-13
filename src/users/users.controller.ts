import { Controller,Get,Post,Put,Delete,Body,Param } from '@nestjs/common';
import {UsersService} from './users.service';
import {User} from './user.entity';
@Controller('users')
export class UsersController {
    constructor(private readonly usersService:UsersService){}
    @Get()
    findAll(){
        return this.usersService.findAll();        
    }
    @Post()
    create(@Body()user:Partial<User>){
        return this.usersService.create(user);
    }
    @Put(':id')
    update(@Param('id') id:number,@Body() user:Partial<User>){
        return this.usersService.update(id,user);
    }
    @Delete(':id')
    remove(@Param('id') id:number){
        return this.usersService.remove(id);
    }

}
