import type { ClipTable } from './models/clip';
import type { PersonTable } from './models/person';

export interface Database {
  clip: ClipTable;
  person: PersonTable;
}
