-- Optional screenshot per project. The frontend draws a generated cover when this is null.
alter table project add column image_url varchar(300);
