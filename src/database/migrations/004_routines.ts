export default `CREATE TABLE routines 
(id INTEGER PRIMARY KEY,
name TEXT NOT NULL,
start TEXT,
days TEXT);
CREATE TABLE routine_steps
(id INTEGER PRIMARY KEY,
routine_id INTEGER REFERENCES routines(id)
ON DELETE CASCADE,
name TEXT,
duration INTEGER,
position INTEGER);

CREATE TABLE routine_logs
(routine_id INTEGER REFERENCES routines(id)
ON DELETE CASCADE,
date TEXT);`;
