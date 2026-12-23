import { NextResponse } from "next/server";
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { S3 } from "@/lib/object-storage/S3Client";
import { z } from "zod";
import { getValidUser } from "@/utils/helpers";
import { auth } from "@/auth";

const MAX_UPLOAD_SIZE = 24 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = [
    "image/avif",
    "image/gif",
    "image/jpeg",
    "image/png",
    "image/webp",
] as const;
const MIME_EXTENSION = {
    "image/avif": "avif",
    "image/gif": "gif",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
} as const;

const uploadRequestSchema = z.object({
    uploadType: z.enum(["item", "profPic"]),
    contentType: z.enum(ALLOWED_IMAGE_TYPES),
    size: z.number().int().positive().max(MAX_UPLOAD_SIZE),
});

export async function POST(request: Request) {
    const user = await getValidUser(await auth());
    if (!user) return new NextResponse(null, { status: 403 });

    try {
        const body = await request.json();
        const validation = uploadRequestSchema.safeParse(body);
        if (!validation.success)
            return new NextResponse(null, { status: 400 });

        const { uploadType, contentType, size } = validation.data, extension = MIME_EXTENSION[contentType]
        const uniqueKey = `${uploadType}/${crypto.randomUUID()}.${extension}`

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
