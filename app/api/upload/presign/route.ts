import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { S3 } from "@/lib/object-storage/S3Client";
import { z } from "zod";
import { getValidUser } from "@/utils/helpers";
import { auth } from "@/auth";

const uploeadRequestSchema = z.object({
    uploadType: z.enum(["item", "profPic"]),
    extension: z.string(),
    contentType: z.string(),
    size: z.number(),
});

export async function POST(request: Request) {
    if (!getValidUser(await auth())) return new NextResponse(null, { status: 403 });
    try {
        const body = await request.json();
        const validation = uploeadRequestSchema.safeParse(body);
        if (!validation.success)
            return new NextResponse(null, { status: 400 });

        const { uploadType, extension, contentType, size } = validation.data;
        const uniqueKey = `${uploadType}/${crypto.randomUUID()}.${extension}`;

        const command = new PutObjectCommand({
            Bucket: process.env.R2_BUCKET_NAME,
            Key: uniqueKey,
            ContentType: contentType,
            ContentLength: size,
        });

        const presignedUrl = await getSignedUrl(S3, command, {
            expiresIn: 60,
        });

        const response = {
            presignedUrl,
            key: uniqueKey,
        };

        return NextResponse.json(response);
    } catch (error) {
        return new NextResponse(null, { status: 500 });
    }
}
