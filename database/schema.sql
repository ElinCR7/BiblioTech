SET NAMES utf8mb4; -- Asigură salvarea corectă a diacriticelor românești

-- Tabela 1: utilizatorii aplicației (cu nume și parola salvată exclusiv ca hash bcrypt)
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY, -- Cheie primară auto-incrementată
  nume VARCHAR(100) NOT NULL, -- Numele afișat al utilizatorului
  email VARCHAR(255) NOT NULL UNIQUE, -- Email unic pentru fiecare utilizator
  parola_hash VARCHAR(255) NOT NULL, -- Hash-ul bcrypt al parolei (niciodată în clar)
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP -- Data creării contului
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tabela 2: genurile / colecțiile de cărți
CREATE TABLE genuri (
  id INT AUTO_INCREMENT PRIMARY KEY, -- Cheie primară
  nume VARCHAR(80) NOT NULL UNIQUE -- Numele genului (unic)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tabela 3: cărțile din bibliotecă, legate prin chei străine de users și genuri
CREATE TABLE carti (
  id INT AUTO_INCREMENT PRIMARY KEY, -- Cheie primară
  user_id INT NOT NULL, -- Cheie străină către users (proprietarul cărții)
  gen_id INT NULL, -- Cheie străină către genuri (poate fi NULL)
  titluAutor VARCHAR(150) NOT NULL, -- Titlul și autorul cărții
  citita BOOLEAN NOT NULL DEFAULT FALSE, -- Status: TRUE = citită/împrumutată, FALSE = disponibilă
  format ENUM('Broșată', 'Cartonată', 'Digitală') NOT NULL DEFAULT 'Broșată', -- Formatul cărții
  rating TINYINT UNSIGNED NOT NULL DEFAULT 5, -- Evaluare între 1 și 5 stele
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, -- Data adăugării
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, -- Șterge cărțile dacă se șterge userul
  FOREIGN KEY (gen_id) REFERENCES genuri(id) ON DELETE SET NULL -- Păstrează cartea fără gen dacă se șterge genul
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Utilizatori demo, parola pentru amândoi: parola123 (hash bcrypt, cost 10)
INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'CristianoRonaldo', 'cristiano@bibliotech.ro', '$2b$10$cyvu.WYviUWQiJh5HiA/De3J6enxcg4gcacc7Zah2YXoSfsrQlec6'),
  (2, 'DogaruElin', 'elin@bibliotech.ro', '$2b$10$cyvu.WYviUWQiJh5HiA/De3J6enxcg4gcacc7Zah2YXoSfsrQlec6');

-- Genurile bibliotecii (id 1..5 sunt cele folosite de cărțile demo, plus genuri extra pentru formular)
INSERT INTO genuri (id, nume) VALUES
  (1, 'Sport'),
  (2, 'Romantism'),
  (3, 'Clasice'),
  (4, 'Ficțiune'),
  (5, 'Dezvoltare'),
  (6, 'Literatură'),
  (7, 'SF'),
  (8, 'Fantezie'),
  (9, 'Istorie'),
  (10, 'Biografie');

-- Toate cele 65 de cărți din BiblioTech, împărțite între CristianoRonaldo (primele 39, user_id = 1) și DogaruElin (ultimele 26, user_id = 2)
INSERT INTO carti (user_id, gen_id, titluAutor, citita, format, rating) VALUES
  -- Sport (gen_id = 1) — CristianoRonaldo (user_id = 1)
  (1, 1, 'Mentalitatea CR7 - Elin Dogaru', TRUE, 'Cartonată', 5),
  (1, 1, 'CR7 - Elin Dogaru', TRUE, 'Digitală', 5),
  (1, 1, 'Secrete CR7 - Elin Dogaru', TRUE, 'Broșată', 4),
  (1, 1, 'Magia CR7 - Elin Dogaru', FALSE, 'Cartonată', 4),
  (1, 1, 'Stil CR7 - Elin Dogaru', TRUE, 'Broșată', 4),
  (1, 1, 'Gol de aur - Elin Dogaru', TRUE, 'Cartonată', 3),
  (1, 1, 'Tactică - Elin Dogaru', FALSE, 'Broșată', 3),
  (1, 1, 'Gloria - Elin Dogaru', TRUE, 'Digitală', 3),
  (1, 1, 'Fotbal - Elin Dogaru', TRUE, 'Digitală', 2),
  (1, 1, 'Meciul - Elin Dogaru', FALSE, 'Cartonată', 2),
  (1, 1, 'Noapte - Elin Dogaru', FALSE, 'Broșată', 2),
  (1, 1, 'Golgheter - Elin Dogaru', TRUE, 'Broșată', 1),
  (1, 1, 'Campion - Elin Dogaru', FALSE, 'Digitală', 1),

  -- Romantism (gen_id = 2) — CristianoRonaldo (user_id = 1)
  (1, 2, 'Răscumpărată - Melissa Tiroiu', FALSE, 'Broșată', 5),
  (1, 2, 'Heart Bones - Melissa Tiroiu', FALSE, 'Digitală', 5),
  (1, 2, 'Iubire eternă - Melissa Tiroiu', TRUE, 'Cartonată', 5),
  (1, 2, 'Elevul Dima - Melissa Tiroiu', TRUE, 'Broșată', 4),
  (1, 2, 'Invitație la vals - Melissa Tiroiu', FALSE, 'Digitală', 4),
  (1, 2, 'Pași în doi - Melissa Tiroiu', TRUE, 'Cartonată', 4),
  (1, 2, 'Profesorul - Melissa Tiroiu', FALSE, 'Broșată', 3),
  (1, 2, 'Dragoste în timp - Melissa Tiroiu', TRUE, 'Digitală', 3),
  (1, 2, 'Vara trecută - Melissa Tiroiu', FALSE, 'Broșată', 3),
  (1, 2, 'Jurnalul - Melissa Tiroiu', FALSE, 'Broșată', 2),
  (1, 2, 'Sub aceeași stea - Melissa Tiroiu', TRUE, 'Digitală', 2),
  (1, 2, 'Promisiunea - Melissa Tiroiu', FALSE, 'Cartonată', 2),
  (1, 2, 'Me Before You - Melissa Tiroiu', FALSE, 'Broșată', 1),

  -- Clasice (gen_id = 3) — CristianoRonaldo (user_id = 1)
  (1, 3, 'Mândrie și prejudecată - Melissa', FALSE, 'Cartonată', 5),
  (1, 3, 'Enigma Otiliei - Melissa', FALSE, 'Broșată', 5),
  (1, 3, 'Micul Prinț - Exupéry', FALSE, 'Cartonată', 5),
  (1, 3, 'Moara cu noroc - Melissa', TRUE, 'Cartonată', 4),
  (1, 3, 'Ultima noapte - Petrescu', FALSE, 'Broșată', 4),
  (1, 3, 'Ion - Rebreanu', TRUE, 'Digitală', 4),
  (1, 3, 'Rusoaica - Mihăescu', TRUE, 'Digitală', 3),
  (1, 3, 'Părintele Goriot - Balzac', FALSE, 'Cartonată', 3),
  (1, 3, 'Pădurea spânzuraților - Rebreanu', FALSE, 'Cartonată', 2),
  (1, 3, 'The Great Gatsby - Fitzgerald', FALSE, 'Broșată', 2),
  (1, 3, 'Ghepardinul - Lampedusa', TRUE, 'Digitală', 2),
  (1, 3, 'Crimă și pedeapsă - Dostoievski', FALSE, 'Broșată', 1),
  (1, 3, 'Oameni de piatră - Rebreanu', FALSE, 'Broșată', 1),

  -- Ficțiune (gen_id = 4) — DogaruElin (user_id = 2)
  (2, 4, 'Alchimistul - Coelho', FALSE, 'Broșată', 5),
  (2, 4, 'Fizica tristeții - Gospodinov', FALSE, 'Cartonată', 5),
  (2, 4, 'Hobbitul - Tolkien', TRUE, 'Cartonată', 5),
  (2, 4, '1984 - George Orwell', FALSE, 'Broșată', 4),
  (2, 4, 'Ferma animalelor - Orwell', TRUE, 'Broșată', 4),
  (2, 4, 'De veghe în lan - Salinger', FALSE, 'Cartonată', 4),
  (2, 4, 'Harry Potter 1 - Rowling', TRUE, 'Cartonată', 3),
  (2, 4, 'Urzeala tronurilor - Martin', TRUE, 'Cartonată', 3),
  (2, 4, 'Fundația - Isaac Asimov', FALSE, 'Digitală', 3),
  (2, 4, 'Iluzii - Richard Bach', FALSE, 'Broșată', 2),
  (2, 4, 'Eseu despre orbire - Saramago', FALSE, 'Broșată', 2),
  (2, 4, 'Dune - Frank Herbert', TRUE, 'Cartonată', 2),
  (2, 4, 'Lumea Nouă - Huxley', FALSE, 'Broșată', 1),

  -- Dezvoltare (gen_id = 5) — DogaruElin (user_id = 2)
  (2, 5, 'Atomic Habits - Clear', TRUE, 'Digitală', 5),
  (2, 5, 'Puterea obișnuinței - Duhigg', FALSE, 'Digitală', 5),
  (2, 5, 'Inteligența emoțională - Goleman', TRUE, 'Cartonată', 5),
  (2, 5, 'Gândire rapidă - Kahneman', FALSE, 'Cartonată', 4),
  (2, 5, 'Arta subtilă - Manson', TRUE, 'Broșată', 4),
  (2, 5, 'Puterea prezentului - Tolle', FALSE, 'Digitală', 4),
  (2, 5, 'Psihologia maselor - Freud', TRUE, 'Broșată', 3),
  (2, 5, 'Managementul timpului - Tracy', FALSE, 'Cartonată', 3),
  (2, 5, 'Arta comunicării - Carnegie', TRUE, 'Digitală', 3),
  (2, 5, 'Cursa de șobolani - Kiyosaki', TRUE, 'Digitală', 2),
  (2, 5, 'Tată sărac - Kiyosaki', FALSE, 'Broșată', 2),
  (2, 5, 'Ghidul investitorului - Kiyosaki', TRUE, 'Cartonată', 2),
  (2, 5, 'Fii lider - Maxwell', FALSE, 'Cartonată', 1);
