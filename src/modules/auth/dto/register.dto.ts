 import { IsEmail, IsInt, IsNotEmpty, IsOptional, IsString, Matches, MinLength } from "class-validator";
 
 
 export class registerDto{
    @IsString()
  @IsNotEmpty({ message: 'Full name is required' })
  fullName: string;

  @IsEmail({}, { message: 'Please provide a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  
  @IsString()
  // Matches optional basic global phone number structures (e.g., +123456789 or 1234567890)
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Please provide a valid mobile number' })
  mobileNumber: string;

  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(8, { message: 'Password must be at least 8 characters long' })
  password: string;

  @IsInt({ message: 'Role ID must be a valid integer ID number' })
  @IsNotEmpty({ message: 'Role ID is required' })
  roleId: number;
}