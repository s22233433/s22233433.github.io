-- One aggregate counter per UTC day. No user text, contact or network identifiers.
CREATE TABLE IF NOT EXISTS tw_idea_allowance (
  day TEXT PRIMARY KEY,
  calls INTEGER NOT NULL CHECK(calls BETWEEN 1 AND 32)
);
