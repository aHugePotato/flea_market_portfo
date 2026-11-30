import Form from "./Form"

export const instant = false

export default async function ({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
    const awaitedSearchParams = await searchParams
    return <Form awaitedSearchParams={awaitedSearchParams}/>
}