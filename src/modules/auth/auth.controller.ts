import { Controller, Get, Post, Body, Patch, Param, Delete, Req, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { registerDto } from './dto/register.dto';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  async create(@Body() registerDto: registerDto,@Req() req:Request , @Res() res:Response) {
    
   try {
     const response=await this.authService.create(registerDto);

   return {
    message:'registration success fully',
    data:response,
   }


   } catch (error) {
      return{
      success:false,
      message:error.message,
     }
   }

    
  }

  @Get()
  async findAll(@Req() req:Request , @Res() res:Response) {
    
   try {
     const response=await this.authService.findAll();

    res.status(200).json({
      sucess:true,
      message:'retreive success fully',
      data:response,
    })


   } catch (error) {
     res.status(500).json({
      sucess:false,
      message:error.message,
     })
   }

    
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.authService.findOne(+id);
  }

  // @Patch(':id')
  // update(@Param('id') id: string, @Body() updateAuthDto: UpdateAuthDto) {
  //   return this.authService.update(+id, updateAuthDto);
  // }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.authService.remove(+id);
  }
}
