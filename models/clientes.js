import { DataTypes } from "sequelize";
import { sequelize } from "./banco.js";

// criar tabela

export const Clientes = sequelize.define("clientes", {
    
    nome: {

        type: DataTypes.STRING,
        allowNull: false,
    },

    telefone: {

        type: DataTypes.DOUBLE,
        allowNull: false,
    },

    status: {

        type: DataTypes.BOOLEAN,
        allowNull: false,
    }
});
   
// Forcar a criacao do pr   oduto
   
Clientes.sync({force: false   })
   