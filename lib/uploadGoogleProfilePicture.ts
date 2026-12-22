import { PutObjectCommand } from "@aws-sdk/client-s3"
import { S3 } from "@/lib/object-storage/S3Client"

const MAX_PROFILE_PICTURE_BYTES = 5 * 1024 * 1024
const PROFILE_PICTURE_TYPES: Record<string, string> = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
    "image/gif": "gif",
}

export default async function uploadGoogleProfilePicture(pictureUrl: string): Promise<string> {
    const url = new URL(pictureUrl)
    if (
        url.protocol !== "https:" ||
        (url.hostname !== "googleusercontent.com" &&
            !url.hostname.endsWith(".googleusercontent.com"))
    ) { throw new Error("URL is not allowed.") }

    const response = await fetch(url, {
        cache: "no-store",
        redirect: "error",
        signal: AbortSignal.timeout(10_000),
    })
    if (!response.ok)
        throw new Error(`Failed to fetch profile picture (${response.status}).`)

    const contentType = response.headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase()
    const extension = contentType ? PROFILE_PICTURE_TYPES[contentType] : undefined
    if (!contentType || !extension)
        throw new Error("Google profile picture has an unsupported content type.")

    const contentLength = Number(response.headers.get("content-length"))
    if (Number.isFinite(contentLength) && contentLength > MAX_PROFILE_PICTURE_BYTES)
        throw new Error("picture exceeds the size limit.")
    if (!response.body)
        throw new Error("picture response has no body.")

    const reader = response.body.getReader()
    const chunks: Uint8Array[] = []
    let totalBytes = 0
    while (true) {
        const { done, value } = await reader.read()
        if (done)
            break
        totalBytes += value.byteLength
        if (totalBytes > MAX_PROFILE_PICTURE_BYTES) {
            await reader.cancel()
            throw new Error("Google profile picture exceeds the size limit.")
        }
        chunks.push(value)
    }

    const body = new Uint8Array(totalBytes)
    let offset = 0
    for (const chunk of chunks) {
        body.set(chunk, offset)
        offset += chunk.byteLength
    }

    const objectId = `profPic/${crypto.randomUUID()}.${extension}`
    await S3.send(new PutObjectCommand({
        Bucket: process.env.R2_BUCKET_NAME,
        Key: objectId,
        Body: body,
        ContentType: contentType,
        ContentLength: body.byteLength,
    }))

    return objectId
}