import fs from "fs"
import { NextResponse } from "next/server"
import path from "path"

// Function to get all routes recursively from app directory
function getRoutes(dir: string, basePath: string = ""): string[] {
  const routes: string[] = []
  const items = fs.readdirSync(dir)

  for (const item of items) {
    const fullPath = path.join(dir, item)
    const stat = fs.statSync(fullPath)

    // Skip api, private folders (starting with _), and non-route files
    if (
      item.startsWith("api") ||
      item.startsWith("_") ||
      item === "not-found.tsx" ||
      item === "error.tsx" ||
      item === "loading.tsx" ||
      item === "layout.tsx"
    ) {
      continue
    }

    if (stat.isDirectory()) {
      // Handle directory
      const dirName = item
      let newBasePath = basePath

      // Handle dynamic routes [param]
      if (dirName.startsWith("[") && dirName.endsWith("]")) {
        newBasePath = path.join(basePath, ":" + dirName.slice(1, -1))
      } else if (dirName === "(main-layout)" || dirName === "(routes)") {
        // Skip adding these group folders to path
        newBasePath = basePath
      } else {
        newBasePath = path.join(basePath, dirName)
      }

      routes.push(...getRoutes(fullPath, newBasePath))
    } else if (item === "page.tsx" || item === "page.ts") {
      // Add route for page files
      routes.push(basePath === "" ? "/" : basePath)
    }
  }

  return routes
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const authToken = searchParams.get("token")
  const routeToken = process.env.ROUTE_TOKEN || "123456"

  if (authToken !== routeToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    // Get app directory path
    const appDir = path.join(process.cwd(), "src/app")

    // Get all routes
    const routes = getRoutes(appDir)
      .map((route) => route.replace(/\\/g, "/")) // Convert Windows paths to URL format
      .sort()

    return NextResponse.json({
      routes,
      count: routes.length,
    })
  } catch (error) {
    console.error("Error getting routes:", error)
    return NextResponse.json({ error: "Failed to get routes" }, { status: 500 })
  }
}
