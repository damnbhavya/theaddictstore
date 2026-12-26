import { listCategories } from "@lib/data/categories"
import FilterPills from "./filter-pills"

export default async function StoreFilters() {
  const categories = await listCategories()

  return <FilterPills categories={categories} />
}
