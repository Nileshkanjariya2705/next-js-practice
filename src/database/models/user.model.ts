import { AllowNull, AutoIncrement, BelongsTo, Column, CreatedAt, DataType, ForeignKey, Model, PrimaryKey, Table, UpdatedAt } from "sequelize-typescript";
import { Role } from "./role.model";

@Table({
    tableName:'users',
    underscored:true,
    timestamps:true,
})
export class User extends Model<User>{

    @Column({
        type:DataType.INTEGER,
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        field:'user_id'
    })
    userId:string;

    @Column({
        type:DataType.STRING,
        allowNull:false,
        field:'full_name'
    })
    fullName:string

    @Column({
        type:DataType.STRING,
        allowNull:false,
        field:'email'
    })
    email:string

    @Column({
        type:DataType.STRING,
        allowNull:false,
        field:'mobile_number'
    })
    mobileNumber:string

    @Column({
        type:DataType.STRING,
        allowNull:false,
        field:'password'
    })
    password:string

    @ForeignKey(()=>Role)
    @Column({
        type:DataType.INTEGER,
        allowNull:false,
        field:'role_id'
    })
    roleId:number

    @BelongsTo(()=>Role,{
        onUpdate:'CASCADE',
        onDelete:'RESTRICT'
    })
    role:Role

    // @CreatedAt
    // @Column({
    //     type:DataType.DATE,
    //     allowNull:false,
    //     field:'created_at'
    // })
    // createdAt:Date

    // @UpdatedAt
    // @Column({
    //     type:DataType.DATE,
    //     allowNull:false,
    //     field:'updated_at'
    // })
    // updatedAt:Date

}