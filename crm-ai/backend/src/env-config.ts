import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class DatabaseConfig {
  HOST!: string;
  PORT!: number;
  USER!: string;
  PASSWORD!: string;
  NAME!: string;
}

class OpenAIConfig {
  API_KEY!: string;
  MODEL: string = 'gpt-4-turbo';
}

export class EnvConfig {
  @Type(() => DatabaseConfig)
  @ValidateNested()
  readonly database!: DatabaseConfig;

  @Type(() => OpenAIConfig)
  @ValidateNested()
  readonly openai!: OpenAIConfig;

  readonly NODE_ENV: 'development' | 'production' | 'test' = 'development';
  readonly PORT: number = 3000;
  readonly JWT_SECRET!: string;
}

export const envConfig = (): EnvConfig => ({
  database: {
    HOST: process.env.DB_HOST || 'localhost',
    PORT: parseInt(process.env.DB_PORT || '5432', 10),
    USER: process.env.DB_USER || 'crm_user',
    PASSWORD: process.env.DB_PASSWORD || 'crm_password',
    NAME: process.env.DB_NAME || 'crm_db',
  },
  openai: {
    API_KEY: process.env.OPENAI_API_KEY || '',
    MODEL: process.env.OPENAI_MODEL || 'gpt-4-turbo',
  },
  NODE_ENV: (process.env.NODE_ENV as any) || 'development',
  PORT: parseInt(process.env.PORT || '3000', 10),
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-key',
});
