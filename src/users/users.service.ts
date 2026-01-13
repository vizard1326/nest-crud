import { Injectable } from '@nestjs/common';
import {InjectRepository} from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {User} from './user.entity';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private usersRepository:Repository<User>,
    ){}
    findAll(){
        return this.usersRepository.find();
    }
    create(user:Partial<User>){
        const newUser = this.usersRepository.create(user);
        return this.usersRepository.save(newUser);
    }
    async update(id:number,user:Partial<User>){
        await this.usersRepository.update(id,user);
        return this.usersRepository.findOneBy ({id});
    }
    async remove(id:number){
        await this.usersRepository.delete(id);
        return {deleted:true};
    }
}
