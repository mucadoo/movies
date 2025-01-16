DELETE
FROM "movie_genres";
DELETE
FROM filmographies;
DELETE
FROM votes;
DELETE
FROM genres;
DELETE
FROM "filmography_types";
DELETE
FROM people;
DELETE
FROM movies;

INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Action', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Adventure', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Crime', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Drama', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Fantasy', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Historical', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Historical fiction', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Horror', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Magical realism', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Mystery', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Paranoid', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Philosophical', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Political', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Romance', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Saga', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Satire', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Science fiction', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Slice of Life', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Speculative', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Thriller', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Urban', current_timestamp, current_timestamp);
INSERT INTO "genres"("name", "updated_at", "created_at")
VALUES ('Western', current_timestamp, current_timestamp);

INSERT INTO "filmography_types"("name", "updated_at", "created_at")
VALUES ('Actor', current_timestamp, current_timestamp);
INSERT INTO "filmography_types"("name", "updated_at", "created_at")
VALUES ('Director', current_timestamp, current_timestamp);
INSERT INTO "filmography_types"("name", "updated_at", "created_at")
VALUES ('Writer', current_timestamp, current_timestamp);
INSERT INTO "filmography_types"("name", "updated_at", "created_at")
VALUES ('Producer', current_timestamp, current_timestamp);
INSERT INTO "filmography_types"("name", "updated_at", "created_at")
VALUES ('Art director', current_timestamp, current_timestamp);

INSERT INTO movies (name, year, running_time, poster_link, release_date, summary_text, storyline, country, language, created_at, updated_at) VALUES
('The Shawshank Redemption', 1994, 142, 'https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_.jpg', '1994-10-14', 'Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.', 'Andy Dufresne, a successful banker wrongly imprisoned for the murder of his wife and her lover, forms a friendship with fellow inmate Ellis "Red" Redding. Over the years, they experience the brutality of prison life, the corruption of the warden, and find redemption in their unwavering hope and resilience.', 'USA', 'English', current_timestamp, current_timestamp),
('The Godfather', 1972, 175, 'https://m.media-amazon.com/images/M/MV5BYTJkNGQyZDgtZDQ0NC00MDM0LWEzZWQtYzUzZDEwMDljZWNjXkEyXkFqcGc@._V1_.jpg', '1972-03-24', 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', 'Don Vito Corleone, head of the powerful Corleone crime family, oversees a vast network of organized crime. As he ages, his youngest son Michael reluctantly steps into the role of leadership, navigating treachery, betrayal, and the harsh realities of the family business.', 'USA', 'English', current_timestamp, current_timestamp),
('Inception', 2010, 148, 'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_.jpg', '2010-07-16', 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.', 'Dom Cobb, a skilled thief who specializes in extraction—the art of stealing secrets from within the subconscious during the dream state—is offered a chance to have his past crimes forgiven. To do so, he must perform inception: planting an idea in the mind of a target without them realizing it.', 'USA', 'English', current_timestamp, current_timestamp),
('The Dark Knight', 2008, 152, 'https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg', '2008-07-18', 'When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.', 'Batman, with the help of allies like Lieutenant Gordon and District Attorney Harvey Dent, must confront the Joker, a psychopathic criminal mastermind who aims to plunge Gotham City into anarchy.', 'USA', 'English', current_timestamp, current_timestamp),
('Pulp Fiction', 1994, 154, 'https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_.jpg', '1994-10-14', 'The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.', 'Jules Winnfield and Vincent Vega, two hitmen working for mob boss Marsellus Wallace, encounter a series of interconnected adventures involving a boxer on the run, a gangster''s wife, and a pair of small-time thieves.', 'USA', 'English', current_timestamp, current_timestamp),
('Forrest Gump', 1994, 142, 'https://m.media-amazon.com/images/M/MV5BZGY1NDllYjgtMzg1NS00YWMwLTkxYzgtM2I1MjU0MmMyNzA2XkEyXkFqcGc@._V1_.jpg', '1994-06-23', 'The presidencies of the last 30 years are presented through the eyes of an Alabama man with a low IQ, whose only desire is to be reunited with his childhood sweetheart.', 'Forrest Gump, an Alabama man with a low IQ, unexpectedly influences the course of historical events over several decades, all while yearning to be reunited with his childhood sweetheart, Jenny.', 'USA', 'English', current_timestamp, current_timestamp),
('The Matrix', 1999, 136, 'https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_.jpg', '1999-03-31', 'A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.', 'Neo, a computer hacker, discovers that reality as he knows it is a simulated construct created by sentient machines, and joins a group of rebels to fight against the machines and liberate humanity.', 'USA', 'English', current_timestamp, current_timestamp),
('Fight Club', 1999, 139, 'https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_.jpg', '1999-10-15', 'An insomniac office worker and a soap salesman form an underground fight club as a way to vent their frustrations.', 'An unnamed narrator, struggling with insomnia and disillusioned by consumer culture, forms an underground fight club with the enigmatic Tyler Durden, which spirals out of control and leads to unexpected consequences.', 'USA', 'English', current_timestamp, current_timestamp),
('Gladiator', 2000, 155, 'https://m.media-amazon.com/images/M/MV5BYWQ4YmNjYjEtOWE1Zi00Y2U4LWI4NTAtMTU0MjkxNWQ1ZmJiXkEyXkFqcGc@._V1_.jpg', '2000-05-05', 'A betrayed Roman general seeks revenge against the emperor who murdered his family and sent him into slavery.', 'Maximus Decimus Meridius, a once-powerful Roman general, is betrayed by the new emperor Commodus. Seeking revenge for the murder of his family and his fall into slavery, Maximus becomes a gladiator to fight his way back to Rome.', 'USA', 'English', current_timestamp, current_timestamp),
('Avatar', 2009, 162, 'https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_.jpg', '2009-12-18', 'A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following orders and protecting the world he feels is now his home.', 'Jake Sully, a paraplegic Marine, is sent to the moon Pandora on a mission, where he finds himself torn between following orders and protecting the indigenous Na''vi people and their world.', 'USA', 'English', current_timestamp, current_timestamp);

INSERT INTO "movie_genres" ("movie_id", "genre_id", "created_at", "updated_at")
VALUES
    ((SELECT id FROM movies WHERE name = 'The Shawshank Redemption'), (SELECT id FROM genres WHERE name = 'Drama'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'The Godfather'), (SELECT id FROM genres WHERE name = 'Crime'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM genres WHERE name = 'Action'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM genres WHERE name = 'Adventure'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM genres WHERE name = 'Science fiction'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'The Dark Knight'), (SELECT id FROM genres WHERE name = 'Action'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM genres WHERE name = 'Crime'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM genres WHERE name = 'Drama'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Forrest Gump'), (SELECT id FROM genres WHERE name = 'Drama'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'The Matrix'), (SELECT id FROM genres WHERE name = 'Science fiction'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Fight Club'), (SELECT id FROM genres WHERE name = 'Drama'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Gladiator'), (SELECT id FROM genres WHERE name = 'Action'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Gladiator'), (SELECT id FROM genres WHERE name = 'Historical'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Avatar'), (SELECT id FROM genres WHERE name = 'Adventure'), current_timestamp, current_timestamp),
    ((SELECT id FROM movies WHERE name = 'Avatar'), (SELECT id FROM genres WHERE name = 'Science fiction'), current_timestamp, current_timestamp);

INSERT INTO people (name, poster_link, resume, born, created_at, updated_at) VALUES
('Morgan Freeman', 'https://m.media-amazon.com/images/M/MV5BMTc0MDMyMzI2OF5BMl5BanBnXkFtZTcwMzM2OTk1MQ@@._V1_.jpg', 'Morgan Freeman is an American actor, director, and narrator. He has received various accolades including an Academy Award, a Golden Globe Award, and a Screen Actors Guild Award.', '1937-06-01', current_timestamp, current_timestamp),
('Marlon Brando', 'https://m.media-amazon.com/images/M/MV5BMTg3MDYyMDE5OF5BMl5BanBnXkFtZTcwNjgyNTEzNA@@._V1_.jpg', 'Marlon Brando was an American actor and film director. He is regarded as one of the most influential actors of the 20th century.', '1924-04-03', current_timestamp, current_timestamp),
('Leonardo DiCaprio', 'https://m.media-amazon.com/images/M/MV5BMjI0MTg3MzI0M15BMl5BanBnXkFtZTcwMzQyODU2Mw@@._V1_.jpg', 'Leonardo DiCaprio is an American actor, film producer, and environmentalist. Known for his work in biographical and period films, he is the recipient of numerous accolades.', '1974-11-11', current_timestamp, current_timestamp),
('Christian Bale', 'https://m.media-amazon.com/images/M/MV5BMTkxMzk4MjQ4MF5BMl5BanBnXkFtZTcwMzExODQxOA@@._V1_.jpg', 'Christian Bale is an English actor known for his versatility and intensive method acting. He has starred in a wide range of genres and has received numerous awards, including an Academy Award and two Golden Globe Awards.', '1974-01-30', current_timestamp, current_timestamp),
('John Travolta', 'https://m.media-amazon.com/images/M/MV5BNWUyNDZiMjItMjQzMy00YmQyLTliOTYtOGRkYzNhZTk5NDBiXkEyXkFqcGc@._V1_.jpg', 'John Travolta is an American actor and singer. He rose to fame during the 1970s, appearing in television series and hit films.', '1954-02-18', current_timestamp, current_timestamp),
('Tom Hanks', 'https://m.media-amazon.com/images/M/MV5BNWUyNDZiMjItMjQzMy00YmQyLTliOTYtOGRkYzNhZTk5NDBiXkEyXkFqcGc@._V1_.jpg', 'Tom Hanks is an American actor and filmmaker. He is known for his comedic and dramatic roles and is one of the most popular and recognizable film stars worldwide.', '1956-07-09', current_timestamp, current_timestamp),
('Keanu Reeves', 'https://m.media-amazon.com/images/M/MV5BNDEzOTdhNDUtY2EyMy00YTNmLWE5MjItZmRjMmQzYTRlMGRkXkEyXkFqcGc@._V1_.jpg', 'Keanu Reeves is a Canadian actor, producer, and musician. He gained fame for his roles in blockbusters and action films.', '1964-09-02', current_timestamp, current_timestamp),
('Brad Pitt', 'https://m.media-amazon.com/images/M/MV5BMjA1MjE2MTQ2MV5BMl5BanBnXkFtZTcwMjE5MDY0Nw@@._V1_.jpg', 'Brad Pitt is an American actor and film producer. He is known for his leading roles in films across various genres and has received numerous awards.', '1963-12-18', current_timestamp, current_timestamp),
('Russell Crowe', 'https://m.media-amazon.com/images/M/MV5BMTQyMTExNTMxOF5BMl5BanBnXkFtZTcwNDg1NzkzNw@@._V1_.jpg', 'Russell Crowe is an actor, producer, and musician. He is known for his powerful performances and has received several awards, including an Academy Award.', '1964-04-07', current_timestamp, current_timestamp),
('Sam Worthington', 'https://m.media-amazon.com/images/M/MV5BODAwMTQ0Y2UtYmE0ZS00Mjc4LWExZTMtNTIzMjdmYTZlMTJkXkEyXkFqcGc@._V1_.jpg', 'Sam Worthington is an Australian actor. He is best known for his roles in high-profile action and science fiction films.', '1976-08-02', current_timestamp, current_timestamp),
('Joseph Gordon-Levitt', 'https://m.media-amazon.com/images/M/MV5BMTY3NTk0NDI3Ml5BMl5BanBnXkFtZTgwNDA3NjY0MjE@._V1_.jpg', 'Joseph Gordon-Levitt is an American actor and filmmaker. He has received several awards and nominations for his performances in both independent films and blockbusters.', '1981-02-17', current_timestamp, current_timestamp),
('Heath Ledger', 'https://m.media-amazon.com/images/M/MV5BMTI2NTY0NzA4MF5BMl5BanBnXkFtZTYwMjE1MDE0._V1_.jpg', 'Heath Ledger was an Australian actor and music video director. He received critical acclaim and won numerous awards for his performances, including a posthumous Academy Award.', '1979-04-04', current_timestamp, current_timestamp),
('Uma Thurman', 'https://m.media-amazon.com/images/M/MV5BMjMxNzk1MTQyMl5BMl5BanBnXkFtZTgwMDIzMDEyMTE@._V1_.jpg', 'Uma Thurman is an American actress and model. She has received critical acclaim and numerous awards for her roles in various genres.', '1970-04-29', current_timestamp, current_timestamp),
('Tim Robbins', 'https://m.media-amazon.com/images/M/MV5BMTI1OTYxNzAxOF5BMl5BanBnXkFtZTYwNTE5ODI4._V1_.jpg', 'Tim Robbins is an American actor, screenwriter, director, producer, and musician. He has won several awards for his diverse roles in film and theater.', '1958-10-16', current_timestamp, current_timestamp),
('Al Pacino', 'https://m.media-amazon.com/images/M/MV5BMTQzMzg1ODAyNl5BMl5BanBnXkFtZTYwMjAxODQ1._V1_.jpg', 'Al Pacino is an American actor and filmmaker. He is regarded as one of the greatest actors of all time and has received numerous awards for his performances.', '1940-04-25', current_timestamp, current_timestamp),
('Elliot Page', 'https://m.media-amazon.com/images/M/MV5BZmM3ZjE2M2QtYzljOC00ZTI4LWFhNTItOWVhNTkzM2JhOTE3XkEyXkFqcGc@._V1_.jpg', 'Elliot Page is a Canadian actor and producer. He is known for his roles in both independent films and major blockbusters.', '1987-02-21', current_timestamp, current_timestamp),
('Natalie Portman', 'https://m.media-amazon.com/images/M/MV5BNjk1M2RmODAtMjE0Ny00N2U0LWIwNWYtZTAxMDFiMzk1MjU5XkEyXkFqcGc@._V1_.jpg', 'Natalie Portman is an Israeli-born American actress, director, and producer. She is known for her roles in both blockbusters and independent films and has received numerous accolades.', '1981-06-09', current_timestamp, current_timestamp),
('Carrie-Anne Moss', 'https://m.media-amazon.com/images/M/MV5BMTYxMjgwNzEwOF5BMl5BanBnXkFtZTcwNTQ0NzI5Ng@@._V1_.jpg', 'Carrie-Anne Moss is a Canadian actress. She is best known for her roles in science fiction films and has received critical acclaim for her performances.', '1967-08-21', current_timestamp, current_timestamp),
('Edward Norton', 'https://m.media-amazon.com/images/M/MV5BMTYwNjQ5MTI1NF5BMl5BanBnXkFtZTcwMzU5MTI2Mw@@._V1_.jpg', 'Edward Norton is an American actor and filmmaker. He has received critical acclaim and numerous awards for his versatile performances.', '1969-08-18', current_timestamp, current_timestamp),
('David Fincher', 'https://m.media-amazon.com/images/M/MV5BMTg1MDk3NjU5NV5BMl5BanBnXkFtZTcwNjg2MTI5MQ@@._V1_.jpg', 'David Fincher is an American director and producer. He is known for his work in the thriller genre and has received numerous accolades for his films.', '1962-08-28', current_timestamp, current_timestamp),
('Ridley Scott', 'https://m.media-amazon.com/images/M/MV5BNDM1OWUyZDktZGJmYS00MjQxLWI1OTItY2M4MWViM2NmOWM0XkEyXkFqcGc@._V1_.jpg', 'Ridley Scott is an English director and producer. He is known for his influential work in science fiction and epic films.', '1937-11-30', current_timestamp, current_timestamp),
('James Cameron', 'https://m.media-amazon.com/images/M/MV5BMjI0MjMzOTg2MF5BMl5BanBnXkFtZTcwMTM3NjQxMw@@._V1_.jpg', 'James Cameron is a Canadian filmmaker and environmentalist. He is known for directing some of the highest-grossing films of all time.', '1954-08-16', current_timestamp, current_timestamp),
('Christopher Nolan', 'https://m.media-amazon.com/images/M/MV5BNjE3NDQyOTYyMV5BMl5BanBnXkFtZTcwODcyODU2Mw@@._V1_.jpg', 'Christopher Nolan is a British-American film director, producer, and screenwriter. He is known for his innovative storytelling and complex narrative structures.', '1970-07-30', current_timestamp, current_timestamp),
('Quentin Tarantino', 'https://m.media-amazon.com/images/M/MV5BMTk3NTU3NzM5OV5BMl5BanBnXkFtZTcwODAxMjQ3OA@@._V1_.jpg', 'Quentin Tarantino is an American film director, screenwriter, producer, and actor. He is known for his distinct style and has received numerous awards for his work.', '1963-03-27', current_timestamp, current_timestamp),
('Robert De Niro', 'https://m.media-amazon.com/images/M/MV5BMjAwNDU3MzcyOV5BMl5BanBnXkFtZTcwMjc0MTIxMw@@._V1_.jpg', 'Robert De Niro is an American actor, producer, and director. He is one of the most respected actors in the industry and has received multiple awards for his performances.', '1943-08-17', current_timestamp, current_timestamp);

INSERT INTO filmographies ("movie_id", "person_id", "filmography_type_id", "created_at", "updated_at")
VALUES ((SELECT id FROM movies WHERE name = 'The Shawshank Redemption'),
        (SELECT id FROM people WHERE name = 'Morgan Freeman'), (SELECT id FROM "filmography_types" WHERE name = 'Actor'),
        current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Shawshank Redemption'),
        (SELECT id FROM people WHERE name = 'Tim Robbins'), (SELECT id FROM "filmography_types" WHERE name = 'Actor'),
        current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Godfather'), (SELECT id FROM people WHERE name = 'Marlon Brando'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Godfather'), (SELECT id FROM people WHERE name = 'Al Pacino'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM people WHERE name = 'Leonardo DiCaprio'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM people WHERE name = 'Joseph Gordon-Levitt'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Dark Knight'), (SELECT id FROM people WHERE name = 'Christian Bale'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Dark Knight'), (SELECT id FROM people WHERE name = 'Heath Ledger'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM people WHERE name = 'John Travolta'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM people WHERE name = 'Uma Thurman'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Forrest Gump'), (SELECT id FROM people WHERE name = 'Tom Hanks'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Matrix'), (SELECT id FROM people WHERE name = 'Keanu Reeves'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Fight Club'), (SELECT id FROM people WHERE name = 'Brad Pitt'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Gladiator'), (SELECT id FROM people WHERE name = 'Russell Crowe'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Avatar'), (SELECT id FROM people WHERE name = 'Sam Worthington'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Inception'), (SELECT id FROM people WHERE name = 'Ellen Page'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Matrix'), (SELECT id FROM people WHERE name = 'Carrie-Anne Moss'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Fight Club'), (SELECT id FROM people WHERE name = 'Edward Norton'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'The Dark Knight'),
        (SELECT id FROM people WHERE name = 'Christopher Nolan'),
        (SELECT id FROM "filmography_types" WHERE name = 'Director'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM people WHERE name = 'Quentin Tarantino'),
        (SELECT id FROM "filmography_types" WHERE name = 'Director'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Pulp Fiction'), (SELECT id FROM people WHERE name = 'Quentin Tarantino'),
        (SELECT id FROM "filmography_types" WHERE name = 'Actor'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Gladiator'), (SELECT id FROM people WHERE name = 'Ridley Scott'),
        (SELECT id FROM "filmography_types" WHERE name = 'Director'), current_timestamp, current_timestamp),
       ((SELECT id FROM movies WHERE name = 'Avatar'), (SELECT id FROM people WHERE name = 'James Cameron'),
        (SELECT id FROM "filmography_types" WHERE name = 'Director'), current_timestamp, current_timestamp);

INSERT INTO votes (email, grade, "movie_id", "created_at", "updated_at")
VALUES ('user1@example.com', 9, (SELECT id FROM movies WHERE name = 'The Shawshank Redemption'), current_timestamp,
        current_timestamp),
       ('user2@example.com', 10, (SELECT id FROM movies WHERE name = 'The Godfather'), current_timestamp,
        current_timestamp),
       ('user3@example.com', 8, (SELECT id FROM movies WHERE name = 'Inception'), current_timestamp, current_timestamp),
       ('user4@example.com', 9, (SELECT id FROM movies WHERE name = 'The Dark Knight'), current_timestamp,
        current_timestamp),
       ('user5@example.com', 8, (SELECT id FROM movies WHERE name = 'Pulp Fiction'), current_timestamp,
        current_timestamp),
       ('user6@example.com', 9, (SELECT id FROM movies WHERE name = 'Forrest Gump'), current_timestamp,
        current_timestamp),
       ('user7@example.com', 10, (SELECT id FROM movies WHERE name = 'The Matrix'), current_timestamp,
        current_timestamp),
       ('user8@example.com', 9, (SELECT id FROM movies WHERE name = 'Fight Club'), current_timestamp,
        current_timestamp),
       ('user9@example.com', 8, (SELECT id FROM movies WHERE name = 'Gladiator'), current_timestamp, current_timestamp),
       ('user10@example.com', 8, (SELECT id FROM movies WHERE name = 'Avatar'), current_timestamp, current_timestamp);
