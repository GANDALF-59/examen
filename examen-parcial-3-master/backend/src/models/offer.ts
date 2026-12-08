//Registra el modelo Offer junto con los modelos existentes para que Sequelize cree la tabla al iniciar el backend.
import { DataTypes, type Model } from "sequelize";
import sequelizeConnection from '../conf/sequelize.connection.ts'

const sequelize = sequelizeConnection.getSequelize()

interface Offer extends Model{
    id: number;
    name: string;
    isUsed: boolean;
    code: string[6]
    discountPercentage:number
    createdAt: Date
    updatedAt: Date
};


const Category = sequelize.define<Offer>(
    'Offer', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull:false,
        unique: true,
    },
    isUsed: {
        type:DataTypes.BOOLEAN,
        defaultValue: false

    },
    code:{
        type: DataTypes.STRING,
        allowNull: false,
    },
    discountPercentage:{
        type: DataTypes.INTEGER,
        allowNull: false,   
    }
    
}, {timestamps: true});

export default Offer;