import type { ClipTable } from './models/clip';
import type { PersonTable } from './models/person';
import type { SentenceTable } from './models/sentence';

export interface Database {
  clip: ClipTable;
  person: PersonTable;
  sentence:SentenceTable;
}
