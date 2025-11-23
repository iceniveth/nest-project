import { DataSource, DataSourceOptions } from 'typeorm';
import { config } from 'dotenv';

config(); // Load .env file

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT!, 10),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: ['dist/**/*.entity.js'], // Important: point to compiled JS files
  migrations: ['dist/db/migrations/*.js'],
  synchronize: false, // Never use TRUE in production
};

const dataSource = new DataSource(dataSourceOptions);
export default dataSource;
