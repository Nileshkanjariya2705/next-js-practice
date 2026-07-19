import { Injectable } from '@nestjs/common';
import { registerDto } from './dto/register.dto';
import { User } from '../../database/models/user.model';
import { AuthRepository } from './auth.repository';
import bcrypt from 'bcrypt'


@Injectable()
export class AuthService {

  constructor(private readonly authRepository:AuthRepository){}

  async create(registerDto: registerDto) {
     
    const isEmailExists=await
    this.authRepository.findByEmail(registerDto.email);
    if(isEmailExists){
      return 'email already exists';
    }
    const isMobileNumberExists=await
    this.authRepository.finByMobileNumber(registerDto.mobileNumber);
    if(isMobileNumberExists){
      return 'mobile number already exists';
    }

    
    const hashPassword=await bcrypt.hash(registerDto.password,10);

    const newUser=new User();
    newUser.fullName=registerDto.fullName;
    newUser.email=registerDto.email;
    newUser.mobileNumber=registerDto.mobileNumber;
    newUser.password=hashPassword;
    newUser.roleId=registerDto.roleId;

    return await this.authRepository.create(newUser)
    
    
    

  }



  findOne(id: number) {
    return `This action returns a #${id} auth`;
  }

  findAll=async()=>{
    return await this.authRepository.findAll()
  }

  // update(id: number, updateAuthDto: UpdateAuthDto) {
  //   return `This action updates a #${id} auth`;
  // }

  remove(id: number) {
    return `This action removes a #${id} auth`;
  }
}
