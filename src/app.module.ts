import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { NotesModule } from './notes/notes.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: 'admin',   // 👈 tu contraseña real
      database: 'securenotes',
      autoLoadEntities: true,
      synchronize: true, // ⚠️ solo en desarrollo
    }),
    AuthModule,
    NotesModule,
  ],
})
export class AppModule {}
