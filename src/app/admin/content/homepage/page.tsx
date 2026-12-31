import { requireAdmin } from "@/lib/admin"
import { redirect } from "next/navigation"

export default async function HomepageContentRedirect() {
    // the layout alone does not protect a page: its content would be sent along with the redirect
    await requireAdmin()
    redirect("/admin/content")
}
