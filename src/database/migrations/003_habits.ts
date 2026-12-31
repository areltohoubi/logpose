export default `CREATE TABLE habits 
(
id INTEGER PRIMARY KEY, name TEXT NOT NULL, duration INTEGER NOT NULL);
CREATE TABLE habit_logs
(habit_id INTEGER REFERENCES habits(id)
ON DELETE CASCADE, date TEXT,
PRIMARY KEY (habit_id, date)
);`;
