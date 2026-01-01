require('dotenv').config();
const { Sequelize } = require('sequelize');
const fs = require('fs');
const path = require('path');
const {
  DB_USER,
  DB_PASSWORD,
  DB_HOST,
  DB_PORT = '5432',     // Valor por defecto si no está definido
  DB_NAME,
} = process.env;

const sequelize = new Sequelize({
  dialect: 'postgres',
  host: DB_HOST,
  port: DB_PORT,
  username: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  logging: false,
  native: false,
});

const basename = path.basename(__filename);
const modelDefiners = [];

// Cargamos todos los modelos
fs.readdirSync(path.join(__dirname, '/models'))
  .filter((file) => (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js'))
  .forEach((file) => {
    modelDefiners.push(require(path.join(__dirname, '/models', file)));
  });

// Injectamos la conexión a cada modelo
modelDefiners.forEach(model => model(sequelize));

// Capitalizamos nombres de modelos
let entries = Object.entries(sequelize.models);
let capsEntries = entries.map((entry) => [entry[0][0].toUpperCase() + entry[0].slice(1), entry[1]]);
sequelize.models = Object.fromEntries(capsEntries);

// Destructuring de modelos
const { Character, Occupation } = sequelize.models;

// Relación muchos a muchos
Character.belongsToMany(Occupation, { through: 'character_occupation', timestamps: false });
Occupation.belongsToMany(Character, { through: 'character_occupation', timestamps: false });

module.exports = {
  ...sequelize.models,
  conn: sequelize,
};