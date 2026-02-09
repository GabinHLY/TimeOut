import { pgTable, serial, text, timestamp, integer, boolean, date, real, json } from 'drizzle-orm/pg-core'

export const teams = pgTable('teams', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    city: text('city'),
    color: text('color'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    email: text('email').unique().notNull(),
    password: text('password').notNull(),
    name: text('name').notNull(),
    teamId: integer('team_id').references(() => teams.id),
    role: text('role').default('COACH'), // COACH, ADMIN, PLAYER
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const seasons = pgTable('seasons', {
    id: serial('id').primaryKey(),
    teamId: integer('team_id').references(() => teams.id).notNull(),
    name: text('name').notNull(), // "2024-2025"
    startDate: date('start_date').notNull(),
    endDate: date('end_date').notNull(),
    active: boolean('active').default(true),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const players = pgTable('players', {
    id: serial('id').primaryKey(),
    teamId: integer('team_id').references(() => teams.id).notNull(),
    seasonId: integer('season_id').references(() => seasons.id),
    firstName: text('first_name').notNull(),
    lastName: text('last_name').notNull(),
    position: text('position'), // GK, DEF, MID, FWD
    height: integer('height'), // cm
    weight: real('weight'), // kg
    avatarUrl: text('avatar_url'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

// Catalog of available tests
export const tests = pgTable('tests', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(), // "Sprint 10m"
    unit: text('unit').notNull(), // "s", "cm", "count"
    lowerIsBetter: boolean('lower_is_better').default(false).notNull(),
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const testSessions = pgTable('test_sessions', {
    id: serial('id').primaryKey(),
    teamId: integer('team_id').references(() => teams.id).notNull(),
    seasonId: integer('season_id').references(() => seasons.id).notNull(),
    date: date('date').notNull(),
    name: text('name').notNull(), // "Rentrée Septembre"
    description: text('description'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const testResults = pgTable('test_results', {
    id: serial('id').primaryKey(),
    sessionId: integer('session_id').references(() => testSessions.id).notNull(),
    playerId: integer('player_id').references(() => players.id).notNull(),
    testId: integer('test_id').references(() => tests.id).notNull(),
    value: real('value').notNull(),
    createdVal: timestamp('created_val'), // Optional override for import dates
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const plans = pgTable('plans', {
    id: serial('id').primaryKey(),
    teamId: integer('team_id').references(() => teams.id).notNull(),
    name: text('name').notNull(), // "Plan A Pressing"
    formation: text('formation').notNull(), // "4-3-3"
    instructions: json('instructions'), // Structured instructions
    lineupTemplate: json('lineup_template'), // Preferred profiles per position
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const matches = pgTable('matches', {
    id: serial('id').primaryKey(),
    homeTeamId: integer('home_team_id').references(() => teams.id).notNull(),
    awayTeamId: integer('away_team_id').references(() => teams.id).notNull(),
    seasonId: integer('season_id').references(() => seasons.id),
    date: timestamp('date').notNull(),
    scoreHome: integer('score_home'),
    scoreAway: integer('score_away'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const matchPlans = pgTable('match_plans', {
    id: serial('id').primaryKey(),
    matchId: integer('match_id').references(() => matches.id).notNull(),
    planId: integer('plan_id').references(() => plans.id),
    notes: text('notes'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})

export const notes = pgTable('notes', {
    id: serial('id').primaryKey(),
    authorId: integer('author_id').references(() => users.id).notNull(),
    targetType: text('target_type').notNull(), // 'PLAYER', 'MATCH', 'SESSION'
    targetId: integer('target_id').notNull(),
    content: text('content').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
})
