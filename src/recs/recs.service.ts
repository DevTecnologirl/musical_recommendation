import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { In, Not, Repository } from 'typeorm';
import { Track } from '../tracks/entities/track.entity';
import { Rating } from '../ratings/entities/rating.entity';

@Injectable()
export class RecsService {
  constructor(
    @InjectRepository(Track) private tracksRepo: Repository<Track>,
    @InjectRepository(Rating) private ratingsRepo: Repository<Rating>,
  ) {}

  async forUser(userId: number, limit = 10) {
    // notas do usuário
    const myRatings = await this.ratingsRepo.find({ where: { user: { id: userId } } });
    const ratedTrackIds = new Set(myRatings.map(r => r.track.id));

    // gêneros preferidos (média >= 4)
    const genreScores = new Map<string, number[]>();
    myRatings.forEach(r => {
      const genres = (r.track.genres ?? '').split(',').map(g => g.trim()).filter(Boolean);
      genres.forEach(g => {
        if (!genreScores.has(g)) genreScores.set(g, []);
        genreScores.get(g)!.push(r.score);
      });
    });

    const favGenres = Array.from(genreScores.entries())
      .map(([g, scores]) => [g, scores.reduce((a,b)=>a+b,0)/scores.length] as const)
      .filter(([_, avg]) => avg >= 4)
      .map(([g]) => g);

    // se não houver gêneros favoritos, recomenda top por média geral
    const candidateTracks = await this.tracksRepo.find({
      where: favGenres.length
        ? favGenres.map(g => ({ genres: In([g]) })) as any
        : {},
    });

    // filtra não avaliadas
    const notRated = candidateTracks.filter(t => !ratedTrackIds.has(t.id));

    // média global por track
    const allRatings = await this.ratingsRepo.find({ where: { track: Not(null) } });
    const byTrack = new Map<number, number[]>();
    allRatings.forEach(r => {
      if (!byTrack.has(r.track.id)) byTrack.set(r.track.id, []);
      byTrack.get(r.track.id)!.push(r.score);
    });

    const scored = notRated.map(t => {
      const scores = byTrack.get(t.id) ?? [];
      const avg = scores.length ? (scores.reduce((a,b)=>a+b,0) / scores.length) : 0;
      return { track: t, avg };
    });

    return scored.sort((a,b) => b.avg - a.avg).slice(0, limit).map(s => ({
      id: s.track.id, title: s.track.title, artist: s.track.artist, genres: s.track.genres, avgScore: s.avg
    }));
  }
}
