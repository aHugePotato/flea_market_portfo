"use client"

import { useState, type FormEvent } from "react"
import Box from "@mui/material/Box"
import Button from "@mui/material/Button"
import Checkbox from "@mui/material/Checkbox"
import FormControlLabel from "@mui/material/FormControlLabel"
import MenuItem from "@mui/material/MenuItem"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import ItemCardWithFav from "@/components/ItemCardWithFav"
import Pagination from "@/components/Pagination"
import SortSelect from "@/components/SortSelect"
import { FocusGreyFormControl, GreySelect } from "@/components/CustomMuiComponents"

type FilterOption = {
    id: number
    name: string
}

type SearchItem = {
    id: string
    name: string
    imgUrl: string
    userLikeId: string
}

type SearchParams = Record<string, string | string[] | undefined>

export default function SearchClient({
    items,
    categories,
    itemConditions,
    category,
    minPrice,
    maxPrice,
    conditions,
    sort,
    pageCount,
    currentPage,
    query,
}: {
    items: SearchItem[]
    categories: FilterOption[]
    itemConditions: FilterOption[]
    category?: number
    minPrice?: number
    maxPrice?: number
    conditions: number[]
    sort: string
    pageCount: number
    currentPage: number
    query: SearchParams
}) {
    const [showMobileFilters, setShowMobileFilters] = useState(false)
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const handleFilterSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const formData = new FormData(event.currentTarget)
        const params = new URLSearchParams(searchParams.toString())
        for (const key of ["category", "min_price", "max_price", "conditon", "page"]) {
            params.delete(key)
        }

        const selectedCategory = formData.get("category")?.toString()
        const selectedMinPrice = formData.get("min_price")?.toString()
        const selectedMaxPrice = formData.get("max_price")?.toString()
        if (selectedCategory) params.set("category", selectedCategory)
        if (selectedMinPrice) params.set("min_price", selectedMinPrice)
        if (selectedMaxPrice) params.set("max_price", selectedMaxPrice)
        for (const condition of formData.getAll("conditon")) {
            params.append("conditon", condition.toString())
        }

        const queryString = params.toString()
        router.push(queryString ? `${pathname}?${queryString}` : pathname)
        setShowMobileFilters(false)
    }

    return (
        <Box sx={{
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "200px minmax(0, 1fr)" },
            columnGap: { md: "40px" },
            rowGap: "20px",
            width: "100%",
            maxWidth: "1080px",
            mx: "auto",
            py: "50px",
            px: { xs: "10px", md: "15px" },
        }}>
            <Box id="search-filter-panel" sx={{ display: { xs: showMobileFilters ? "block" : "none", md: "block" } }}>
                <Typography component="h2" sx={{ mb: "20px", fontWeight: 500 }}>
                    絞り込み
                </Typography>
                <Box component="form" key={searchParams.toString()} onSubmit={handleFilterSubmit}
                    sx={{
                        display: "grid",
                        gap: "10px",
                        "&>div": {
                            borderTop: "1px solid",
                            borderColor: "borderGray.main",
                            p: "10px",
                            py: "15px",
                        },
                    }}>
                    <Box>
                        <Typography component="h3" sx={{ mb: "8px", fontWeight: 500 }}>
                            カテゴリー
                        </Typography>
                        <FocusGreyFormControl fullWidth size="small">
                            <GreySelect
                                name="category"
                                defaultValue={category?.toString() ?? ""}
                                displayEmpty
                                inputProps={{ "aria-label": "カテゴリー" }}
                            >
                                <MenuItem value="">すべて</MenuItem>
                                {categories.map((option) => (
                                    <MenuItem value={option.id} key={option.id}>
                                        {option.name}
                                    </MenuItem>
                                ))}
                            </GreySelect>
                        </FocusGreyFormControl>
                    </Box>

                    <Box>
                        <Typography component="h3" sx={{ mb: "8px", fontWeight: 500 }}>
                            価格
                        </Typography>
                        <Box sx={{ display: "flex", alignItems: "center", gap: "6px" }}>
                            <TextField
                                name="min_price"
                                type="number"
                                size="small"
                                defaultValue={minPrice ?? ""}
                                slotProps={{ htmlInput: { min: 0, "aria-label": "最低価格" } }}
                                sx={{ minWidth: 0, flex: 1 }}
                            />
                            <Typography component="span">-</Typography>
                            <TextField
                                name="max_price"
                                type="number"
                                size="small"
                                defaultValue={maxPrice ?? ""}
                                slotProps={{ htmlInput: { min: 0, "aria-label": "最高価格" } }}
                                sx={{ minWidth: 0, flex: 1 }}
                            />
                        </Box>
                    </Box>

                    <Box>
                        <Typography component="h3" sx={{ mb: "8px", fontWeight: 500 }}>
                            商品の状態
                        </Typography>
                        <Box sx={{ display: "grid" }}>
                            {itemConditions.map((option) => (
                                <FormControlLabel
                                    key={option.id}
                                    control={
                                        <Checkbox
                                            name="conditon"
                                            value={option.id}
                                            defaultChecked={conditions.includes(option.id)}
                                            size="small"
                                        />
                                    }
                                    label={option.name}
                                    sx={{ mx: 0 }}
                                />
                            ))}
                        </Box>
                    </Box>

                    <Button type="submit" variant="contained" disableElevation fullWidth sx={{ mt: "20px" }}>
                        絞り込む
                    </Button>
                </Box>
            </Box>

            <Box sx={{ minWidth: 0 }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography component="h1" variant="h6" sx={{ mt: 0, fontSize: "1.4em" }}>
                        検索結果
                    </Typography>
                    <Button
                        type="button"
                        variant="outlined"
                        onClick={() => setShowMobileFilters((isOpen) => !isOpen)}
                        aria-expanded={showMobileFilters}
                        aria-controls="search-filter-panel"
                        sx={{ display: { xs: "inline-flex", md: "none" } }}
                    >
                        絞り込み
                    </Button>
                </Box>
                <SortSelect
                    value={sort}
                    options={[
                        { value: "latest", text: "新しい順" },
                        { value: "price_asc", text: "安い順" },
                        { value: "price_desc", text: "高い順" },
                        { value: "likes", text: "いいね順" },
                    ]}
                    sx={{ mt: "1em", width: "fit-content", px: "0.5em", height: "2em" }}
                />

                <Box sx={{
                    display: "grid",
                    height: "fit-content",
                    mt: "1em",
                    gridTemplateColumns: !items.length ? null : {
                        xs: "repeat(2, minmax(0, 1fr))",
                        sm: "repeat(3, minmax(0, 1fr))",
                        md: "repeat(4, minmax(0, 1fr))",
                    },
                    gap: "10px",
                }}>
                    {items.length ? (
                        items.map((item) => (
                            <ItemCardWithFav
                                title={item.name}
                                imgUrl={item.imgUrl}
                                linkUrlPath={`/item/${item.id}`}
                                imageSizes="(min-width: 600px) 225px, 50vw"
                                itemId={item.id}
                                userLikeId={item.userLikeId}
                                sx={{ width: "100%" }}
                                key={item.id}
                            />
                        ))
                    ) : (
                        <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", gridArea: "2/1/3/-1" }}>
                            <Typography sx={{ color: "grey", py: "100px" }}>商品がありません。</Typography>
                        </Box>
                    )}
                </Box>
                <Box sx={{ pt: "30px", pb: "50px", display: "flex", justifyContent: "center" }}>
                    <Pagination
                        sx={{ display: items.length ? null : "none" }}
                        color="primary"
                        count={pageCount}
                        page={currentPage}
                        basePath="/search"
                        query={query}
                    />
                </Box>
            </Box>
        </Box>
    )
}
