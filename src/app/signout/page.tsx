"use client";

import { Button } from "@heroui/react"

import { authClient } from "@/src/lib/auth-client";

export default function Page() {
    async function handleSignOut() {
        authClient.signOut();
    };

    return (
        <>
            <Button onPress={(handleSignOut)}>Sign Out</Button>
        </>
    );
};