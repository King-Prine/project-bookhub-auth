import { JwtPayload } from "jsonwebtoken";

export interface DecodedUserPayload extends JwtPayload{
     userId: number;
     email: string;
}