import { requireAdmin } from "@/lib/admin"
import { TesterRequestsAdmin } from "@/components/admin/tester-requests"

export const dynamic = "force-dynamic"

export default async function AdminTesterRequestsPage() {
    // the layout alone does not protect a page: its content would be sent along with the redirect
    await requireAdmin()
  return <TesterRequestsAdmin />
}
