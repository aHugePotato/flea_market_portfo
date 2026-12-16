import { NextResponse } from "next/server";
import { DeleteObjectCommand } from "@aws-sdk/client-s3";
import { S3 } from "@/lib/object-storage/S3Client";

export async function DELETE(request: Request) {
    try {
        const body = await request.json();
        const key = body.key;

        if (!key || typeof key !== "string")
            return new NextResponse(null, { status: 400 })

        //delete機能は状態を区別する必要があるため、今はまだ実装しません。
        // await S3.send(new DeleteObjectCommand({
        //     Bucket: process.env.R2_BUCKET_NAME,
        //     Key: key,
        // }))

        return new NextResponse(null, { status: 200 })
    } catch {
        return new NextResponse(null, { status: 500 });
    }
}
