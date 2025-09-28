#4.

# import hashlib

# def hash_password(password):
#    return hashlib.sha1(password.encode()).hexdigest()

# The security flaw is from line 6 as it uses SHA1 without salt to hash which is extremely insecure for password storage.

import hashlib
import secrets

def hash_password(password):
    salt = secrets.token_bytes(32)
    pwdhash = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, 100000)
    return salt + pwdhash