import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
} from "@/components/ui/navigation-menu";
import type { SidebarTypes } from "@/types/sideTypes";
import { Checkbox } from "@/components/ui/checkbox";

const categories: string[] = ["Work", "Study", "Intertainment", "Family"];

export default function Navbar({
  selectedCategory,
  onSelectCategory, // ✅ Correct spelling
  hideDone,
  onToggleHideDone,
}: SidebarTypes) {
  return (
    <nav className="w-1/5 shadow-md py-3 mb-14 h-lvh relative">
      <NavigationMenu className="flex flex-col h-full justify-start">
        <NavigationMenuList className="flex flex-col space-y-2">
          {/* Show All Tasks */}
          <NavigationMenuItem>
            <NavigationMenuLink asChild>
              <button
                onClick={() => onSelectCategory(null)} // ✅ show all
                className={`font-semibold ${
                  selectedCategory === null ? "text-red-500" : "text-black"
                }`}
              >
                All
              </button>
            </NavigationMenuLink>
          </NavigationMenuItem>

          {/* Loop over categories */}
          {categories.map((cat: string) => (
            <NavigationMenuItem key={cat}>
              <NavigationMenuLink asChild>
                <button
                  onClick={() => onSelectCategory(cat)} // ✅ fixed
                  className={`font-semibold ${
                    selectedCategory === cat ? "text-red-500" : "text-black"
                  }`}
                >
                  {cat}
                </button>
              </NavigationMenuLink>
            </NavigationMenuItem>
          ))}

          {/* Hide Done Tasks Toggle */}
          <div className="flex items-center space-x-2 mt-4">
            <Checkbox
              id="hide-tasks"
              checked={hideDone}
              onCheckedChange={onToggleHideDone}
            />
            <label
              htmlFor="hide-tasks"
              className="text-sm font-medium leading-none cursor-pointer"
            >
              Hide Done Tasks
            </label>
          </div>
        </NavigationMenuList>
      </NavigationMenu>
    </nav>
  );
}
