import { SequelizeModuleOptions } from "@nestjs/sequelize";



export const databaseConfig:SequelizeModuleOptions ={
    dialect:'postgres',
    host:'localhost',
    port:5432,
    username:'postgres',
    password:'root',
    database:'finance-platform',
    autoLoadModels:true,
    synchronize:false,
    logging:false
}