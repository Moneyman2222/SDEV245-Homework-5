//3.

// public String hashPassword(String password) throws NoSuchAlgorithmException {
//     MessageDigest md = MessageDigest.getInstance("MD5");
//     md.update(password.getBytes());
//     byte[] digest = md.digest();
//     return DatatypeConverter.printHexBinary(digest);
// }

// The problem is that in line 4 it uses MD5 to hash passwords which is very insecure for password hashing

import javax.crypto.SecretKeyFactory;
import javax.crypto.spec.PBEKeySpec;
import java.security.NoSuchAlgorithmException;
import java.security.SecureRandom;
import java.security.spec.InvalidKeySpecException;
import java.util.Base64;

public String hashPassword(String password) throws NoSuchAlgorithmException,InvalidKeySpecException {
    SecureRandom random = new SecureRandom();
    byte[] salt = new byte[16];
    random.nextBytes(salt);
    PBEKeySpec spec = new PBEKeySpec(password.toCharArray(), salt, 100000,256);
    SecretKeyFactory factory = SecretKeyFactory.getInstance("PBKD-F2WithHmacSHA256");
    byte[] hash= factory.generateSecret(spec).getEncoded();
    return
    Base64.getEncoder().encodeToString(salt) + ":" + Base64.getEncoder().encodeToString(hash);
}
