import { BadRequestException, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UsersService {
    constructor(private prisma:PrismaService){}
    async findAll(){
      return  this.prisma.user.findMany() 
    }
   async createUser(data: CreateUserDto ) {

    const existingUser = await this.prisma.user.findUnique({
        where: { email: data.email },
    });

    if (existingUser) {
        throw new BadRequestException('User already exists with this email');
    }

    return this.prisma.user.create({
        data,
    });

}

}
