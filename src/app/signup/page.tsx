"use client";

import { useRouter } from 'next/navigation'

import React, { FormEvent } from "react";

import { Button, TextField, Form, Label, Input } from "@heroui/react"

import { authClient } from "@/src/lib/auth-client";

export default function Page() {
    const router = useRouter();
        
    const { 
        data: session, 
        isPending, //loading state
        error, //error object
        refetch //refetch the session
    } = authClient.useSession();
    
    if (session && !isPending) {
        router.replace("/dashboard");
    };

    async function handleSignUp(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const formData = Object.fromEntries(new FormData(e.currentTarget));

        const name: string = formData["name"].toString();
        const email: string = formData["email"].toString();
        const password: string = formData["password"].toString();

        const { data, error } = await authClient.signUp.email({
            email, // user email address
            password, // user password -> min 8 characters by default
            name, // user display name
        });
    };

    return (
        <>
            <Form onSubmit={handleSignUp}>    
                <TextField
                    isRequired
                    name="name"
                    type="text"
                    validate={(value) => {
                        if (value.length === 0) {
                            return "Please enter a name";
                        }

                        return null;
                    }}
                >
                    <Label>Name</Label>
                    
                    <Input placeholder="John Doe" />
                </TextField>

                <TextField
                    isRequired
                    name="email"
                    type="email"
                    validate={(value) => {
                        if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
                            return "Please enter a valid email address";
                        }

                        return null;
                    }}
                >
                    <Label htmlFor="email">Email</Label>
                    
                    <Input placeholder="john@doe.com" />
                </TextField>

                <br />

                <TextField
                    isRequired
                    minLength={8}
                    name="password"
                    type="password"
                    validate={(value) => {
                        if (value.length < 8) {
                            return "Password must be at least 8 characters";
                        }

                        if (!/[A-Z]/.test(value)) {
                            return "Password must contain at least one uppercase letter";
                        }

                        if (!/[0-9]/.test(value)) {
                            return "Password must contain at least one number";
                        }

                        return null;
                    }}
                >
                    <Label htmlFor="password">Password</Label>

                    <Input placeholder="********" />
                </TextField>

                <Button type="submit">Sign Up!</Button>
            </Form>
        </>
    );
};