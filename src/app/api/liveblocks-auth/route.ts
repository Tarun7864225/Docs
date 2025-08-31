import { Liveblocks } from "@liveblocks/node";
import { ConvexHttpClient } from "convex/browser";
import { auth, currentUser } from "@clerk/nextjs/server";
import { api } from "../../../../convex/_generated/api";

const convex = new ConvexHttpClient(process.env.NEXT_PUBLIC_CONVEX_URL!)
const liveblocks = new Liveblocks({secret:process.env.LIVEBLOCKS_SECRET_KEY!})

export async function POST(req:Request) {

    const {sessionClaims} = await auth();
    if(!sessionClaims) return new Response("Unauthrized",{status:401})

    const user = await currentUser();
    if(!user) return new Response("Unauthrized",{status:401})

    const {room} = await req.json();
    const document = await convex.query(api.documents.getById,{id:room});
    if(!document) return new Response("Unauthrized",{status:401})

    //BUILD
    type OrgClaim = { o?: { id: string } };
    const claims = sessionClaims as unknown as OrgClaim;
    const isOrganizationMember = document.organizationId === claims.o?.id;
    const isOwner = document.ownerId===user.id;
    //const isOrganizationMember = document.organizationId===(sessionClaims as any).o?.id;
    if(!isOwner && !isOrganizationMember) return new Response("Unauthrized",{status:401})
    const session = liveblocks.prepareSession(user.id,{
        userInfo:{ 
            name:user.fullName ?? user.primaryEmailAddress?.emailAddress ?? "Anonymous",
            avatar:user.imageUrl ?? "",
            color: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`
        }})
    
    session.allow(room,session.FULL_ACCESS);
    const {body,status} = await session.authorize();
    return new Response(body,{status})
}