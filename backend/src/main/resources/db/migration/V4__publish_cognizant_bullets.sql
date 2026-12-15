-- Wording confirmed by the owner.
update experience_bullet set published = true
where experience_id = (select id from experience where company = 'Cognizant');
