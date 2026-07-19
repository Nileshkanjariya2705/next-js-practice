import { Column, CreatedAt, DataType, HasMany, Model, PrimaryKey, Table, UpdatedAt } from "sequelize-typescript";
import { User } from "./user.model";


@Table({
    tableName:'roles',
    underscored:true,
    timestamps:true
})
export class Role extends Model<Role>{
    @Column({
        type:DataType.INTEGER,
        allowNull:false,
        primaryKey:true,
        field:'role_Id'
    })
    role_id:number


    @Column({
        type:DataType.STRING,
        allowNull:false,
        field:'role_name'
    })
    role_name:string


    @HasMany(()=>User)
    users:User[]

    // @CreatedAt
    // @Column({
    //     type:DataType.DATE,
    //     field:'created_at'
    // })
    // createdAt:Date

    // @UpdatedAt
    // @Column({
    //     type:DataType.DATE,
    //     field:'updated_at'
    // })
    // updatedAt:Date
}