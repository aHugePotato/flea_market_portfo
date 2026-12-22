"use client";

import { useActionState, useState } from "react";
import Image from "next/image";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { ErrorMsgPaper, FormTextField, ContainedGreyButton, OutlinedGrayButton, NothingButtonBase } from "@/components/CustomMuiComponents";
import updateAccountAction from "./action";

const profilePictureExtensions: Record<string, string> = {
    "image/avif": "avif",
    "image/gif": "gif",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
};

export default function AccountEditForm({
    name,
    description,
    profilePictureObjectId,
    objectBaseUrl,
}: {
    name: string;
    description: string | null;
    profilePictureObjectId: string | null;
    objectBaseUrl: string;
}) {
    const [currentName, setCurrentName] = useState(name);
    const [currentDescription, setCurrentDescription] = useState(description ?? "");
    const [currentProfilePictureObjectId, setCurrentProfilePictureObjectId] = useState(profilePictureObjectId ?? "");
    const [uploading, setUploading] = useState(false);
    const [uploadError, setUploadError] = useState("");
    const [actionState, formAction, pending] = useActionState(updateAccountAction, null);

    async function uploadProfilePicture(file: File) {
        const extension = profilePictureExtensions[file.type];
        setUploading(true);
        setUploadError("");

        try {
            const presignedResponse = await fetch("/api/upload/presign", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    uploadType: "profPic",
                    extension,
                    contentType: file.type,
                    size: file.size,
                }),
            });
            if (!presignedResponse.ok) throw new Error("Failed to get upload URL.");

            const payload = await presignedResponse.json();

            const uploadResponse = await fetch(payload.presignedUrl, {
                method: "PUT",
                headers: { "Content-Type": file.type },
                body: file,
            });
            if (!uploadResponse.ok) throw new Error("Failed to upload profile picture.");

            setCurrentProfilePictureObjectId(payload.key);
        } catch {
            setUploadError("写真のアップロードが失敗しました。");
        } finally {
            setUploading(false);
        }
    }

    return (
        <Box component="form" action={formAction} onReset={() => {
            setCurrentName(name);
            setCurrentDescription(description ?? "");
            setCurrentProfilePictureObjectId(profilePictureObjectId ?? "");
            setUploadError("");
        }} sx={{
            mt: "50px", px: { xs: "10px", md: "20px" },
            "&>*:not(:first-child)": { mt: "30px" },
        }}>
            {(actionState?.error || uploadError) && (
                <ErrorMsgPaper severity="error">
                    {actionState?.error ?? "" + uploadError}
                </ErrorMsgPaper>
            )}

            <Box>
                <Box sx={{ mt: "15px", display: "flex", alignItems: "end", gap: "15px" }}>
                    <Box sx={{
                        position: "relative",
                        flexShrink: 0,
                        width: "100px",
                        height: "100px",
                        borderRadius: "50%",
                        overflow: "hidden",
                        border: "1px solid",
                        borderColor: "borderGray.main",
                    }}>
                        <Image
                            src={currentProfilePictureObjectId ? `${objectBaseUrl}${currentProfilePictureObjectId}` : "/img/no_profile_pic.jpg"}
                            alt="プロフィール写真"
                            fill
                            sizes="100px"
                            style={{ objectFit: "cover" }}
                        />
                    </Box>
                    <ContainedGreyButton
                        type="button" component="label"
                        variant="contained" disableElevation
                        disabled={uploading}
                        htmlFor="/mypage/account/edit-prof_pic"
                    >
                        {uploading ? "..." : "変更"}
                    </ContainedGreyButton>
                    <input
                        id="/mypage/account/edit-prof_pic"
                        type="file" accept="image/avif,image/gif,image/jpeg,image/png,image/webp"
                        hidden disabled={uploading}
                        onChange={(event) => {
                            const file = event.currentTarget.files?.[0];
                            event.currentTarget.value = "";
                            if (file) void uploadProfilePicture(file);
                        }}
                    />
                </Box>
                <input type="hidden" name="profilePictureObjectId" value={currentProfilePictureObjectId} />
            </Box>

            <Box>
                <Typography component="label" htmlFor="/mypage/account/edit-name">ユーザー名</Typography>
                <FormTextField
                    name="name"
                    variant="standard"
                    required
                    value={currentName}
                    onChange={(event) => setCurrentName(event.target.value)}
                    slotProps={{ htmlInput: { minLength: 1, maxLength: 64 } }}
                    id="mypage/account/edit-name"
                    sx={{ mt: "10px" }}
                />
            </Box>

            <Box>
                <Typography component="label" htmlFor="mypage/account/edit-description">自己紹介</Typography>
                <FormTextField
                    name="description"
                    variant="outlined"
                    multiline
                    minRows={4}
                    value={currentDescription}
                    onChange={(event) => setCurrentDescription(event.target.value)}
                    slotProps={{ htmlInput: { maxLength: 256 } }}
                    id="mypage/account/edit-description"
                    sx={{ mt: "10px" }}
                />
            </Box>
            <Button
                type="submit"
                variant="contained"
                disableElevation
                disabled={pending || uploading}
                sx={{ "&:not(.specificityup)": { mt: "50px" }, display: "flex", width: "100%", }}
            >
                {pending ? "保存中..." : "保存する"}
            </Button>
            <NothingButtonBase
                type="reset" disabled={pending || uploading} disableRipple
                sx={{ "&:not(.specificityup)": { mt: "20px", mb: "80px" }, mx: "auto", width: "fit-content", color: "linkBlue.main" }}
            >
                入力内容をリセットする
            </NothingButtonBase>
        </Box>
    );
}
