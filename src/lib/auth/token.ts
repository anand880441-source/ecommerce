import { JWTPayload, jwtVerify, SignJWT } from "jose"


const secret = new TextEncoder().encode(
    process.env.JWT_SECRET
)

export interface TokenPayload extends JWTPayload {
    userId: string,
    role: "user" | "admin"
}

export async function generateToken(userId: string, role: "user" | "admin" = "user"){
    const token = await new SignJWT({userId})
    .setProtectedHeader({alg: "HS256"})
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret);

    return token;
}

export async function verifyToken(token: string){
    try{
        const {payload} = await jwtVerify(token, secret);
        
        return payload as TokenPayload;
    }catch(error){
        return null;
    }
}