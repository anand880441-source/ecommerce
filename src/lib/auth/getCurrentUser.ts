import { cookies } from "next/headers";
import { verifyToken } from "./token";


export async function getCurrentUser() {
    const cookieStore = cookies();

    const token = (await cookieStore).get("auth-token")?.value;

    if(!token){
        return null;
    }

    const payload = await verifyToken(token);

    if(!payload || typeof payload.userId !== "string"){
        return null;
    }

    return payload.userId
}