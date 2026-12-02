import { movieRepository } from './features/movies/api/movieRepository';
import { genreRepository } from './features/genres/api/genreRepository';

movieRepository.getAll().then(console.log).catch(console.error);
genreRepository.getAll().then(console.log).catch(console.error);