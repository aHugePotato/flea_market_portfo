export function dateToDateString(dateObj: Date) {
    dateObj = new Date(dateObj)
    dateObj.setHours(dateObj.getHours() + 9)
    return `${dateObj.getFullYear()}/${dateObj.getMonth() + 1}/${dateObj.getDate()}`
}