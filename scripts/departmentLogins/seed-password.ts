const value = process.env.SEED_PASSWORD;

if (!value) {
  throw new Error("Set SEED_PASSWORD in .env before running the department login scripts.");
}

/** First password for every seeded department account. */
export const seedPassword: string = value;
