import { Link } from "react-router-dom"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  return (
    <div className="py-16 text-center">
      <h1 className="font-heading text-2xl font-bold">404</h1>
      <p className="mt-2 text-muted-foreground">
        No page at this path. Try the sidebar, or head back home.
      </p>
      <Button asChild variant="outline" className="mt-6">
        <Link to="/" className="no-underline">
          Return home
        </Link>
      </Button>
    </div>
  )
}
