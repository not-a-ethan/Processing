"use client";

import { useRouter } from 'next/navigation'

import { Button } from "@heroui/react"

import { authClient } from "@/src/lib/auth-client";

export default function Page() {
    const router = useRouter();

    async function handleSignOut() {
        authClient.signOut();
    };

    const { 
        data: session, 
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession();
    
    if (!session && !isPending) {
        router.replace("/dashboard");
    };
    
    return (
        <>
            <Button onPress={(handleSignOut)}>Sign Out</Button>
        </>
    );
};