"use client";

import { useActionState, useCallback, useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import FormControl from "@mui/material/FormControl";
import InputAdornment from "@mui/material/InputAdornment";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import { ErrorMsgPaper, FormTextField, GreySelect, NothingButtonBase } from "@/components/CustomMuiComponents";
import { FileRejection, useDropzone, FileError, ErrorCode, FileWithPath } from "react-dropzone";
import CloseIcon from '@mui/icons-material/Close';
import { grey } from "@mui/material/colors";
import createItemAction from "./action";

type Option = {
    id: number;
    name: string;
};

export default function PublishedAddForm({
    categories,
    itemConditions,
}: {
    categories: Option[];
    itemConditions: Option[];
}) {
    const [files, setFiles] = useState<
        Array<{
            id: string;
            file: File;
            uploading: boolean;
            progress: number;
            key?: string;
            error: boolean;
            objectUrl?: string;
        }>
    >([]);
    const [imgErrorMsg, setImgErrorMsg] = useState("")
    const [actionState, formAction, pending] = useActionState(createItemAction, null)
    //    useEffect(() => { if (actionState || imgErrorMsg != "") window.scrollTo({ top: 0, behavior: "instant" }) }, [imgErrorMsg, actionState])

    function removeFile(fileId: string) {
        try {
            const fileToRemove = files.find((f) => f.id === fileId);
            if (fileToRemove) {
                if (fileToRemove.objectUrl)
                    URL.revokeObjectURL(fileToRemove.objectUrl);
            }
            setFiles((prevFiles) => prevFiles.filter((f) => f.id !== fileId));
            const response = fetch("/api/upload/delete", {
                method: "DELETE",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ key: fileToRemove?.key }),
            })

        } catch { }
    }

    const uploadFile = async (file: File) => {
        setFiles((prevFiles) =>
            prevFiles.map((f) => (f.file === file ? { ...f, uploading: true } : f))
        )

        try {
            // 1. presigned URL 取得
            const presignedResponse = await fetch("/api/upload/presign", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    uploadType: "item",
                    extension: file.name.split('.').pop()!.toLowerCase(),
                    contentType: file.type,
                    size: file.size,
                }),
            });

            if (!presignedResponse.ok) throw new Error
            const { presignedUrl, key } = await presignedResponse.json();
            // 2. Object storage にアップロード

            await new Promise<void>((resolve, reject) => {
                const xhr = new XMLHttpRequest();

                xhr.upload.onprogress = (event) => {
                    if (event.lengthComputable) {
                        const percentComplete = (event.loaded / event.total) * 100;
                        setFiles((prevFiles) =>
                            prevFiles.map((f) =>
                                f.file === file
                                    ? { ...f, progress: Math.round(percentComplete), key }
                                    : f
                            )
                        );
                    }
                };

                xhr.onload = () => {
                    if (xhr.status === 200 || xhr.status === 204) {
                        // 3. アップロード成功
                        setFiles((prevFiles) =>
                            prevFiles.map((f) =>
                                f.file === file
                                    ? { ...f, key, progress: 100, uploading: false, error: false }
                                    : f
                            )
                        );
                        resolve();
                    } else {
                        reject(new Error(`Upload failed with status: ${xhr.status}`));
                    }
                };

                xhr.onerror = () => { reject(new Error("Upload failed")) };

                xhr.open("PUT", presignedUrl);
                xhr.setRequestHeader("Content-Type", file.type);
                xhr.send(file);
            });
        } catch {
            setFiles((prevFiles) =>
                prevFiles.map((f) =>
                    f.file === file
                        ? { ...f, uploading: false, progress: 0, error: true }
                        : f
                )
            );
        }
    };

    const rejectedFiles = useCallback((fileRejection: FileRejection[]) => {
        if (fileRejection.length) {
            let message = ""
            for (let rejection of fileRejection) {
                if (rejection.errors[0].code === "too-many-files")
                    message += "枚数上限を超えました。"
                if (rejection.errors[0].code === "file-too-large")
                    message += "ファイルサイズが上限を超えました。"
                if (rejection.errors[0].code === "file-invalid-type")
                    message += "タイプが違うファイルが選択されました。"
            }
            setImgErrorMsg(message)
        }
    }, []);

    const onDrop = useCallback((acceptedFiles: File[], fileRejections: FileRejection[]) => {

        const remainingSlots = 10 - files.length
        const validFiles = acceptedFiles.slice(0, Math.max(0, remainingSlots))
        const overflowFiles: FileRejection[] = acceptedFiles
            .slice(Math.max(0, remainingSlots))
            .map((file) => ({
                file: file as FileWithPath,
                errors: [{ code: 'too-many-files', message: 'limit exceeded' }],
            }))
        const allRejections = [...fileRejections, ...overflowFiles];
        if (allRejections.length > 0) rejectedFiles(allRejections)
        else setImgErrorMsg("")

        if (validFiles.length) {
            setFiles((prevFiles) => [
                ...prevFiles,
                ...validFiles.map((file) => ({
                    id: crypto.randomUUID(),
                    file,
                    uploading: false,
                    progress: 0,
                    error: false,
                    objectUrl: URL.createObjectURL(file),
                })),
            ]);
            validFiles.forEach(uploadFile);
        }
    }, [files.length, rejectedFiles]);

    const { getRootProps, getInputProps, isDragActive } = useDropzone({
        onDrop,
        maxFiles: 10,
        maxSize: 1024 * 1024 * 24, // 24mb
        accept: {
            "image/*": [],
        },
    })

    return (
        <Box component="form" action={formAction} sx={{
            mt: "50px",
            "&>*:not(:first-child)": { mt: "30px" },
        }}>
            {actionState?.error && <ErrorMsgPaper severity="error">{actionState.error}</ErrorMsgPaper>}
            <Box>
                <Typography component="label" htmlFor="mypage/published/add-images" sx={{ display: "block", mb: "15px" }}>商品画像</Typography>
                {imgErrorMsg != "" && <ErrorMsgPaper severity="error" sx={{ mt: "5px", mb: "10px" }}>{imgErrorMsg}</ErrorMsgPaper>}
                <Box sx={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "10px",
                }}>
                    {files.map((file, index) => (
                        <Box sx={{ position: "relative", aspectRatio: "1 / 1", }} key={file.id}>
                            <Box component="img" src={file.objectUrl} alt={`商品画像${index + 1}`} sx={{
                                width: "100%", height: "100%",
                                display: "block", objectFit: "cover",
                                borderRadius: "8px", border: "1px solid", borderColor: "borderGray.main",
                            }} />
                            <Box sx={{
                                position: "absolute", top: 0, left: 0, width: "100%", height: "100%",
                                display: "flex", justifyContent: "center", alignItems: "center",
                                backgroundColor: file.uploading || file.error ? "rgb(0 0 0 / 0.3)" : "none", color: "white",
                                borderRadius: "8px",
                            }}>
                                {file.uploading && `${file.progress}%`}
                                {file.error && `エラー`}
                                <NothingButtonBase disableRipple
                                    sx={{
                                        position: "absolute", top: "0.1em", right: "0.1em", color: "white",
                                    }}
                                    onClick={() => removeFile(file.id)}
                                >
                                    <CloseIcon sx={{ filter: "drop-shadow(0 0 1px rgb(0 0 0 / 0.7))" }} />
                                </NothingButtonBase>
                            </Box>
                            {!file.uploading && file.progress == 100 && <input type="hidden" name="image" value={file.key} />}
                        </Box>
                    ))}
                    {files.length < 10 && (
                        <Box {...getRootProps()}>
                            <Button component="label" htmlFor="mypage/published/add-images"
                                variant="outlined" disableElevation sx={{
                                    aspectRatio: "1", width: "100%",
                                    borderRadius: "8px", borderColor: isDragActive ? grey[600] : "borderGray.main",
                                    color: "grey",
                                    "&:hover": { borderColor: "borderGray.main", backgroundColor: "#f7f7f7" },
                                }}>
                                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "5px" }}>
                                    <AddPhotoAlternateOutlinedIcon sx={{ fontSize: "2.5em" }} />
                                    <Box sx={{
                                        display: { xs: "none", md: "block" },
                                        color: grey[500], fontSize: "0.8em", textAlign: "center"
                                    }}>
                                        ドラッグまたは選択
                                    </Box>
                                </Box>
                            </Button>
                        </Box>
                    )}
                </Box>
                <input
                    id="mypage/published/add-images"
                    {...getInputProps()}
                />
            </Box>

            <Box>
                <Typography component="label" htmlFor="mypage/published/add-name">商品名</Typography>
                <FormTextField
                    name="name"
                    variant="standard"
                    required
                    placeholder="商品名"
                    slotProps={{ htmlInput: { minLength: 1, maxLength: 256 } }}
                    id="mypage/published/add-name"
                    sx={{ mt: "10px" }}
                />
            </Box>

            <Box>
                <Typography component="label" htmlFor="mypage/published/add-description">商品の説明</Typography>
                <FormTextField
                    name="description"
                    variant="outlined"
                    multiline
                    minRows={5}
                    placeholder="商品のサイズ、注意点など"
                    slotProps={{ htmlInput: { maxLength: 2048 } }}
                    id="mypage/published/add-description"
                    sx={{ mt: "10px" }}
                />
            </Box>

            <Box>
                <Typography component="label">カテゴリー</Typography>
                <FormControl fullWidth sx={{ mt: "5px" }}>
                    <GreySelect name="category" defaultValue="" required displayEmpty>
                        <MenuItem value="">選択してください</MenuItem>
                        {categories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>{category.name}</MenuItem>
                        ))}
                    </GreySelect>
                </FormControl>
            </Box>

            <Box>
                <Typography component="label">商品の状態</Typography>
                <FormControl fullWidth sx={{ mt: "5px" }}>
                    <GreySelect name="condition" defaultValue="" required displayEmpty>
                        <MenuItem value="" disabled>選択してください</MenuItem>
                        {itemConditions.map((condition) => (
                            <MenuItem key={condition.id} value={condition.id}>{condition.name}</MenuItem>
                        ))}
                    </GreySelect>
                </FormControl>
            </Box>

            <Box>
                <Typography component="label" htmlFor="mypage/published/add-price">販売価格</Typography>
                <FormTextField
                    name="price"
                    type="number"
                    variant="standard"
                    required
                    placeholder="300"
                    slotProps={{
                        htmlInput: { min: 0, max: 99999999, step: 1 },
                        input: {
                            startAdornment: <InputAdornment position="start">￥</InputAdornment>,
                        },
                    }}
                    id="mypage/published/add-price"
                    sx={{ mt: "10px" }}
                />
            </Box>

            <Box sx={{ mt: "20px" }}>
                <Typography component="label" htmlFor="mypage/published/add-shipping-fee">送料</Typography>
                <FormTextField
                    name="shipping_fee"
                    type="number"
                    variant="standard"
                    defaultValue={0}
                    required
                    placeholder="0"
                    slotProps={{
                        htmlInput: { min: 0, max: 1000000, step: 1 },
                        input: {
                            startAdornment: <InputAdornment position="start">￥</InputAdornment>,
                        },
                    }}
                    id="mypage/published/add-shipping-fee"
                    sx={{ mt: "10px" }}
                />
            </Box>

            <Button type="submit" variant="contained" disableElevation
                disabled={pending || files.some((file) => file.uploading || file.error)}
                sx={{
                    "&.MuiButtonBase-root": { display: "flex", width: "100%", mt: "50px", mb: "80px" },
                }}>
                {pending ? "送信中..." : "出品する"}
            </Button>
        </Box>
    );
}
