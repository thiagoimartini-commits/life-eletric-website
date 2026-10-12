import * as migration_20261011_163413_initial from './20261011_163413_initial';
import * as migration_20261012_153221_analytics from './20261012_153221_analytics';
import * as migration_20261012_153451_remove_posts_media from './20261012_153451_remove_posts_media';
import * as migration_20261012_191520_remove_email_goals from './20261012_191520_remove_email_goals';
import * as migration_20261012_201801_remove_lead_email from './20261012_201801_remove_lead_email';

export const migrations = [
  {
    up: migration_20261011_163413_initial.up,
    down: migration_20261011_163413_initial.down,
    name: '20261011_163413_initial',
  },
  {
    up: migration_20261012_153221_analytics.up,
    down: migration_20261012_153221_analytics.down,
    name: '20261012_153221_analytics',
  },
  {
    up: migration_20261012_153451_remove_posts_media.up,
    down: migration_20261012_153451_remove_posts_media.down,
    name: '20261012_153451_remove_posts_media',
  },
  {
    up: migration_20261012_191520_remove_email_goals.up,
    down: migration_20261012_191520_remove_email_goals.down,
    name: '20261012_191520_remove_email_goals',
  },
  {
    up: migration_20261012_201801_remove_lead_email.up,
    down: migration_20261012_201801_remove_lead_email.down,
    name: '20261012_201801_remove_lead_email'
  },
];
