import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './users/entities/user.entity';
import { Track } from './tracks/entities/track.entity';
import { Rating } from './ratings/entities/rating.entity';
import { UsersModule } from './users/users.module';
import { TracksModule } from './tracks/tracks.module';
import { RatingsModule } from './ratings/ratings.module';
import { RecsModule } from './recs/recs.module';

@Module({
  imports: [
     ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        type: 'postgres',
        host: cfg.get('DB_HOST'),
        port: parseInt(cfg.get('DB_PORT')!, 10),
        username: cfg.get('DB_USER'),
        password: cfg.get('DB_PASS'),
        database: cfg.get('DB_NAME'),
        entities: [User, Track, Rating],
        synchronize: true, // em produção use migrations!
        logging: false,
      }),
    }),
    UsersModule, TracksModule, RatingsModule, RecsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
