export default `CREATE TABLE events 
    (id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    start TEXT NOT NULL,
    "end" TEXT NOT NULL,
    category TEXT NOT NULL,
    location TEXT DEFAULT '',
    notes TEXT DEFAULT '');`;
