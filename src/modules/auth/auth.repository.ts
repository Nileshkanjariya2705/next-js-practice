import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/sequelize";
import { User } from "../../database/models/user.model";
import { CreationAttributes } from "sequelize";

@Injectable()
export class AuthRepository{
    constructor(
    @InjectModel(User)
    public readonly userModel:typeof User
    ){}


    create = async (user: CreationAttributes<User>)=>{
        return await this.userModel.create(user)
    }

    findByEmail= async(email:string)=>{
        return await this.userModel.findOne({where:{email:email}})
    }

    finByMobileNumber= async(mobileNumber:string)=>{
        return await this.userModel.findOne({where:{mobileNumber:mobileNumber}})
    }
    findByUserId= async(userId:number)=>{
        return await this.userModel.findOne({where:{userId:userId}})
    }

    findAll=async()=>{
        return await this.userModel.findAll()
    }



}