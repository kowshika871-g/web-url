-- Create links table
CREATE TABLE IF NOT EXISTS links (
  code VARCHAR(8) PRIMARY KEY,
  url VARCHAR(2048) NOT NULL,
  clicks INTEGER DEFAULT 0 NOT NULL,
  last_clicked TIMESTAMP,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

-- Create index for faster lookups
CREATE INDEX IF NOT EXISTS idx_links_created_at ON links(created_at DESC);
