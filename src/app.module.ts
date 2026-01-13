import { Module } from '@nestjs/common';
// import { AppController } from './app.controller';
// import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
// import { PassThrough } from 'stream';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/user.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type:'postgres',
      host: '127.0.0.1',
      port:5432,
      username:'postgres',
      password:'Vizard1326@',
      database:'nest_crud',
      entities:[User],
      synchronize:true,
    }),
    UsersModule,
  ],
})
export class AppModule {}
