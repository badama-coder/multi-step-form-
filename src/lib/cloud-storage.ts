"use server";
import { put } from "@vercel/blob";
import { randomUUID } from "node:crypto";
import { RegistrationPayload } from "../schema/register.schema";

export const uploadImage = async (file: File)=>{
    const fileName = randomUUID()
    const result = await put(`upload-images/${fileName}`, file, {access: "private", contentType: file.type} )
    return result.pathname;
};

export const saveValues = async (values: RegistrationPayload) => {
    const newData = {
        id: randomUUID(),
        ...values,
        createAt: new Date().toISOString(),
    };
    await put(`users/${newData.id}.json`, JSON.stringify(newData), {access: "private", contentType: "application/json"} )
}