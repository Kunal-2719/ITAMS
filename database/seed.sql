-- ITAMS seed data template
--
-- WARNING:
-- Do not run this seed file until all password placeholders have been replaced
-- with valid bcrypt hashes.
--
-- The placeholders below are NOT usable password hashes.
-- Generate real bcrypt hashes during the MySQL migration phase.

USE itams;

INSERT INTO users (
    name,
    email,
    password_hash,
    role
)
VALUES
(
    'Admin User',
    'admin@itams.com',
    'REPLACE_WITH_BCRYPT_HASH_FOR_admin123',
    'admin'
),
(
    'Asset Manager User',
    'manager@itams.com',
    'REPLACE_WITH_BCRYPT_HASH_FOR_manager123',
    'asset_manager'
),
(
    'Employee User',
    'employee@itams.com',
    'REPLACE_WITH_BCRYPT_HASH_FOR_employee123',
    'employee'
)
ON DUPLICATE KEY UPDATE
    name = VALUES(name),
    password_hash = VALUES(password_hash),
    role = VALUES(role);
