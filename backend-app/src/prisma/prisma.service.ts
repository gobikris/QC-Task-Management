import { Injectable, OnModuleInit } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    const connectionString = process.env.DATABASE_URL || "postgresql://postgres.ullrovmymptgsbbwuldd:qtDi6o0eMQbB2pVu@aws-1-ap-south-1.pooler.supabase.com:5432/postgres";
    
    if (!connectionString) {
      throw new Error('DATABASE_URL environment variable is not set');
    }

    // Create a pg pool using the connection string
    const pool = new Pool({
      connectionString,
    });

    // Create the adapter using the pool
    const adapter = new PrismaPg(pool);

    super({
      adapter,
      log: process.env.NODE_ENV === 'development'
           ? ['query', 'error', 'warn']
           : ['error'],
    });
  }

  async onModuleInit() {
    await this.$connect();
  }
}