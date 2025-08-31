"use client";

import { ReactNode, useEffect, useState } from "react";
import {
  LiveblocksProvider,
  RoomProvider,
  ClientSideSuspense,
} from "@liveblocks/react/suspense";
import { useParams } from "next/navigation";
import { FullscreenLoader } from "@/components/fullscreen-loader";
import { getDocuments, getUsers } from "./actions";
import { toast } from "sonner";
import { Id } from "../../../../convex/_generated/dataModel";

type User={id:string;name:string;avatar:string};

export function Room({ children }: { children: ReactNode }) {

    const params = useParams()
    const [users,setUsers]=useState<User[]>([]);

    // const fetchUsers = useMemo(()=>async()=>{
    //     try {
    //         const list = await getUsers();
    //         setUsers(list);
    //     } catch {
    //         toast.error("Failed to Fetch users")
    //     }
    // },[])
    // useEffect(()=>{fetchUsers()},[fetchUsers])
    useEffect(() => {
        const fetchUsers = async () => {
        try {
            const list = await getUsers();
            setUsers(list);
        } catch {
            toast.error("Failed to Fetch users");
        }};
        fetchUsers();
    }, []);

    return (
        <LiveblocksProvider throttle={16} authEndpoint={async () => {
            const endpoint ="/api/liveblocks-auth";
            const room = params.documentId as string
            const response =  await fetch(endpoint,{method:"POST",body:JSON.stringify({room})}); return await response.json()
        }}
        resolveUsers={({ userIds }) => {return userIds.map((userId) => {const user = users.find((u) => u.id === userId);if (!user) return undefined;return {name: user.name,avatar: user.avatar,color: `#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`}})}}
        resolveMentionSuggestions={({text})=>{const filteredUsers=users; if(text){filteredUsers.filter((user)=>user.name.toLowerCase().includes(text.toLowerCase()))} return filteredUsers.map((user)=>user.id)}} 
        resolveRoomsInfo={async({roomIds})=>{
            const documents = await getDocuments(roomIds as Id<"documents">[]);
            return documents?.map((document)=>({
                id:document.id,
                name:document.name,
                color:`#${Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0")}`,
            }))
        }}>
            <RoomProvider initialStorage={{leftMargin:56,rightMargin:56}} id={params.documentId as string}>
                <ClientSideSuspense fallback={<FullscreenLoader label=" Room Loading..."/>}>
                {children}
                </ClientSideSuspense>
            </RoomProvider>
        </LiveblocksProvider>
    );
} 