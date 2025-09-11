import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

// Importa *todos* tus modelos aquí para que Sequelize los conozca.
import { user_model } from '../models/user.model.js';
import { UserProfile } from '../models/user.profile.model.js';
import { Question } from '../models/question.model.js';
import { Answer } from '../models/answer.model.js';
import { Career } from '../models/career.model.js';
import { University } from '../models/university.model.js';
import { Recommendation } from '../models/recommendation.model.js';
import { Appointment } from '../models/appointment.model.js';

dotenv.config(); // Carga las variables de entorno para la base de datos

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false, // Configura a `true` si quieres ver las consultas SQL en consola
  }
);

export const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('Conexión exitosa con la BD desde database.js');

    // Sincroniza los modelos con la base de datos.
    // { alter: true } es seguro para desarrollo para actualizar esquemas sin perder datos.
    // ¡NUNCA uses { force: true } en producción a menos que sepas exactamente lo que haces!
    await sequelize.sync({ alter: true });
    console.log('Tablas y relaciones sincronizadas correctamente.');

  } catch (error) {
    console.error('Error al conectar o sincronizar con la BD:', error);
    throw error; // Propaga el error para que `app.js` lo pueda capturar
  }
};

export { sequelize }; // Exporta la instancia para que los modelos puedan usarla.