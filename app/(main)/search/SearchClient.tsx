"use client"

import { useState, type SubmitEvent } from "react"
import Box from "@mui/material/Box"
import Badge from "@mui/material/Badge"
import Button from "@mui/material/Button"
import Checkbox from "@mui/material/Checkbox"
import Drawer from "@mui/material/Drawer"
import FormControlLabel from "@mui/material/FormControlLabel"
import MenuItem from "@mui/material/MenuItem"
import TextField from "@mui/material/TextField"
import Typography from "@mui/material/Typography"
import useMediaQuery from "@mui/material/useMediaQuery"
import { useTheme } from "@mui/material/styles"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import ItemCardWithFav from "@/components/ItemCardWithFav"
import Pagination from "@/components/Pagination"
import SortSelect from "@/components/SortSelect"
import { CustomIconButton, FocusGreyFormControl, GreySelect, OutlinedGrayButton } from "@/components/CustomMuiComponents"
import TuneIcon from '@mui/icons-material/Tune';
import InputAdornment from "@mui/material/InputAdornment"
import CloseIcon from '@mui/icons-material/Close';
import SwipeableDrawer from "@mui/material/SwipeableDrawer"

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

function SearchFilterPanel({
    categories,
    itemConditions,
    category,
    minPrice,
    maxPrice,
    conditions,
    onSubmit,
    onClear,
}: {
    categories: FilterOption[]
    itemConditions: FilterOption[]
    category?: number
    minPrice?: number
    maxPrice?: number
    conditions: number[]
    onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
    onClear: () => void
}) {
    const searchParams = useSearchParams()

    return (
        <Box sx={{ maxWidth: "225px", }}>
            <Box sx={{ px: "10px", mb: "20px", display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <Typography component="h2" sx={{ fontWeight: 500 }}>
                    絞り込み
                </Typography>
                <OutlinedGrayButton
                    type="button"
                    onClick={onClear}
                    sx={{ fontSize: "0.9em", fontWeight: "normal", height: "2em" }}
                >
                    クリア
                </OutlinedGrayButton>
            </Box>
            <Box component="form" key={searchParams.toString()} onSubmit={onSubmit}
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
                            name="min_price" type="number" size="small"
                            defaultValue={minPrice ?? ""} placeholder="0"
                            slotProps={{
                                htmlInput: { min: 0, "aria-label": "最低価格" },
                                input: {
                                    startAdornment: <InputAdornment position="start" sx={{ mx: 0 }}>￥</InputAdornment>,
                                },
                            }}
                            sx={{ minWidth: 0, flex: 1, "&>.MuiInputBase-root": { pl: "5px" } }}
                        />
                        <Typography component="span">-</Typography>
                        <TextField
                            name="max_price"
                            type="number" size="small"
                            defaultValue={maxPrice ?? ""}
                            slotProps={{
                                htmlInput: { min: 0, "aria-label": "最低価格" },
                                input: {
                                    startAdornment: <InputAdornment position="start" sx={{ mx: 0 }}>￥</InputAdornment>,
                                },
                            }}
                            sx={{ minWidth: 0, flex: 1, "&>.MuiInputBase-root": { pl: "5px" } }}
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
                                sx={{}}
                            />
                        ))}
                    </Box>
                </Box>

                <Button type="submit" variant="contained" disableElevation fullWidth sx={{ mt: "20px" }}>
                    絞り込む
                </Button>
            </Box>
        </Box>
    )
}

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
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()
    const theme = useTheme()
    const isDesktop = useMediaQuery(theme.breakpoints.up("md"))
    const activeFilterCount =
        Number(category !== undefined) +
        Number(minPrice !== undefined || maxPrice !== undefined) +
        Number(conditions.length > 0)

    const handleFilterSubmit = (event: SubmitEvent<HTMLFormElement>) => {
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
        setMobileFiltersOpen(false)
    }

    const handleClearFilters = () => {
        const params = new URLSearchParams()
        const keyword = searchParams.get("keyword")
        if (keyword !== null) params.set("keyword", keyword)

        const queryString = params.toString()
        router.push(queryString ? `${pathname}?${queryString}` : pathname)
    }

    return (
        <Box sx={{
            display: "grid",
            gridTemplateColumns: isDesktop ? "200px 1fr" : "1fr",
            columnGap: "50px",
            rowGap: "20px",
            width: "100%",
            maxWidth: "1080px",
            mx: "auto",
            py: "25px",
            px: { xs: "10px", md: "15px" },
        }}>
            {isDesktop ? (
                <SearchFilterPanel
                    categories={categories}
                    itemConditions={itemConditions}
                    category={category}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    conditions={conditions}
                    onSubmit={handleFilterSubmit}
                    onClear={handleClearFilters}
                />
            ) : (
                <SwipeableDrawer
                    anchor="left"
                    open={mobileFiltersOpen}
                    disableSwipeToOpen
                    onClose={() => setMobileFiltersOpen(false)}
                    onOpen={() => setMobileFiltersOpen(true)}
                    slotProps={{ paper: { sx: { width: "min(calc(100vw - 40px), 245px)", p: "20px", px: "10px", overflowY: "auto" } } }}
                >
                    <SearchFilterPanel
                        categories={categories}
                        itemConditions={itemConditions}
                        category={category}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                        conditions={conditions}
                        onSubmit={handleFilterSubmit}
                        onClear={handleClearFilters}
                    />
                </SwipeableDrawer>
            )}

            <Box sx={{ minWidth: 0, display: "grid", gridTemplateRows: "auto auto 1fr auto" }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Typography component="h1" variant="h6" sx={{ mt: 0, fontSize: "1.4em" }}>
                        検索結果
                    </Typography>
                </Box>
                <Box sx={{
                    mt: "10px", display: "flex", justifyContent: "end", gap: "12px",
                    alignItems: "center"
                }}>
                    <Badge badgeContent={activeFilterCount} color="primary" overlap="rectangular" sx={{ display: isDesktop ? "none" : "flex", }}>
                        <OutlinedGrayButton
                            type="button"
                            variant="outlined"
                            onClick={() => setMobileFiltersOpen(true)}
                            startIcon={<TuneIcon sx={{ color: "grey" }} />}
                            sx={{
                                display: "flex", height: "2em", px: "0.5em",
                                borderColor: "borderGray.main", fontSize: "inherit", fontWeight: "normal"
                            }}
                        >
                            絞り込み
                        </OutlinedGrayButton>
                    </Badge>
                    <SortSelect
                        value={sort}
                        options={[
                            { value: "latest", text: "新しい順" },
                            { value: "price_asc", text: "安い順" },
                            { value: "price_desc", text: "高い順" },
                            { value: "likes", text: "いいね順" },
                        ]}
                        sx={{
                        }}
                    />
                </Box>
                <Box sx={{
                    display: "grid",
                    height: "fit-content",
                    mt: "15px",
                    gridTemplateColumns: !items.length ? null : {
                        xs: "repeat(2, 1fr)",
                        sm: "repeat(3, 1fr)",
                        md: "repeat(4, 1fr)",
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
                <Box sx={{ pt: "30px", pb: "75px", display: "flex", justifyContent: "center" }}>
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
