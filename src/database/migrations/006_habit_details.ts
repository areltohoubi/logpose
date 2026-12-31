export default `ALTER TABLE habits ADD COLUMN moment TEXT NOT NULL DEFAULT 'Peu importe';
ALTER TABLE habits ADD COLUMN start_date TEXT NOT NULL DEFAULT '';
ALTER TABLE habits ADD COLUMN reminder TEXT NOT NULL DEFAULT '';`;
