//Registra el modelo Offer junto con los modelos existentes para que Sequelize cree la tabla al iniciar el backend.
import { DataTypes, type Model } from "sequelize";
import sequelizeConnection from '../conf/sequelize.connection.ts'

const sequelize = sequelizeConnection.getSequelize()

interface Offer extends Model{
    id: number;
    name: string;
    isUsed: boolean;
    code: string
    discountPercentage:number
    createdAt: Date
    updatedAt: Date
};


const Offer = sequelize.define<Offer>(
    'Offer', {
     id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING(255),
        allowNull: false,
        set(value: string) {
            this.setDataValue("name", value.trim())
        },
        validate: {
            notEmpty: true,
            len: [1, 255]
        }
    },
    code: {
        type: DataTypes.STRING(6),
        allowNull: false,
        unique: true,
        validate: {
            is: /^[0-9]{6}$/
        }
    },
    discountPercentage: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1,
            max: 100,
            isInt: true
        }
    },
    isUsed: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {timestamps: true});

export default Offer;